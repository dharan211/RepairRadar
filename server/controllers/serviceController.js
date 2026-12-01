
import Service from "../models/Service.js";

// The configured endpoint is tried first, followed by public fallbacks.
const OVERPASS_ENDPOINTS = [
  process.env.OVERPASS_URL || "https://ovp.dresel.systems/api-as/interpreter",
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter"
].filter((url, index, arr) => arr.indexOf(url) === index);

const NOMINATIM_URL =
  process.env.NOMINATIM_URL ||
  "https://nominatim.openstreetmap.org/search";

// Cache successful results for 10 minutes.
const CACHE_TTL = 10 * 60 * 1000;
const MAX_CACHE_ITEMS = 250;
const resultCache = new Map();
const pendingRequests = new Map();
const geocodeCache = new Map();

function distanceKm(aLat, aLon, bLat, bLon) {
  const rad = n => n * Math.PI / 180;
  const dLat = rad(bLat - aLat);
  const dLon = rad(bLon - aLon);

  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(aLat)) *
      Math.cos(rad(bLat)) *
      Math.sin(dLon / 2) ** 2;

  return 6371 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function getCache(key) {
  const entry = resultCache.get(key);

  if (!entry) return null;

  if (Date.now() > entry.expiresAt) {
    resultCache.delete(key);
    return null;
  }

  return entry.data;
}

function setCache(key, data) {
  if (resultCache.size >= MAX_CACHE_ITEMS) {
    const oldestKey = resultCache.keys().next().value;
    resultCache.delete(oldestKey);
  }

  resultCache.set(key, {
    data,
    expiresAt: Date.now() + CACHE_TTL
  });
}

async function geocodePlace(place) {
  const cacheKey = place.toLowerCase().trim();
  const cached = geocodeCache.get(cacheKey);

  if (cached && Date.now() < cached.expiresAt) {
    return cached.point;
  }

  const url = new URL(NOMINATIM_URL);
  url.searchParams.set("q", place);
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("limit", "1");

  const response = await fetch(url, {
    headers: {
      "User-Agent": "RepairRadar/1.0 (local repair directory)"
    },
    signal: AbortSignal.timeout(12000)
  });

  if (!response.ok) {
    throw new Error(
      `Location lookup returned ${response.status}. Please try again.`
    );
  }

  const results = await response.json();

  if (!results.length) return null;

  const point = {
    lat: Number(results[0].lat),
    lon: Number(results[0].lon),
    label: results[0].display_name
  };

  geocodeCache.set(cacheKey, {
    point,
    expiresAt: Date.now() + 24 * 60 * 60 * 1000
  });

  return point;
}

function categoryFilter(type) {
  if (type === "Repair") return `
    nwr(around:RADIUS,LAT,LON)["craft"~"electronics_repair|computer|phone_repair"];
    nwr(around:RADIUS,LAT,LON)["shop"~"computer|mobile_phone|electronics"];
    nwr(around:RADIUS,LAT,LON)["service:computer:repair"="yes"];
  `;

  if (type === "Sell") return `
    nwr(around:RADIUS,LAT,LON)["shop"~"second_hand|mobile_phone|computer"];
    nwr(around:RADIUS,LAT,LON)["shop"="electronics"];
  `;

  if (type === "Donate") return `
    nwr(around:RADIUS,LAT,LON)["amenity"~"charity|social_facility"];
    nwr(around:RADIUS,LAT,LON)["shop"="charity"];
  `;

  if (type === "Recycle") return `
    nwr(around:RADIUS,LAT,LON)["amenity"~"recycling|waste_disposal"];
    nwr(around:RADIUS,LAT,LON)["recycling_type"~"centre|container"];
  `;

  return `
    nwr(around:RADIUS,LAT,LON)["craft"~"electronics_repair|computer|phone_repair"];
    nwr(around:RADIUS,LAT,LON)["shop"~"computer|mobile_phone|electronics|second_hand"];
    nwr(around:RADIUS,LAT,LON)["amenity"~"recycling|charity|social_facility|waste_disposal"];
    nwr(around:RADIUS,LAT,LON)["shop"="charity"];
  `;
}

// Try multiple Overpass servers with short timeouts and backoff.
async function fetchOverpass(query) {
  let lastError;

  for (let i = 0; i < OVERPASS_ENDPOINTS.length; i++) {
    const endpoint = OVERPASS_ENDPOINTS[i];

    try {
      // Small exponential delay before trying fallback servers.
      if (i > 0) {
        await delay(500 * (2 ** (i - 1)));
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
          "User-Agent": "RepairRadar/1.0 (local repair directory)"
        },
        body: new URLSearchParams({ data: query }),
        signal: AbortSignal.timeout(9000)
      });

      if (!response.ok) {
        const error = new Error(
          `Overpass server returned ${response.status}`
        );

        // Do not retry invalid queries or other client errors.
        if (response.status >= 400 && response.status < 500 &&
            response.status !== 429) {
          throw error;
        }

        lastError = error;
        continue;
      }

      const payload = await response.json();

      if (!Array.isArray(payload.elements)) {
        throw new Error("Invalid response from the map service.");
      }

      return payload;
    } catch (error) {
      lastError = error;

      // A permanent query error should not be retried on other servers.
      if (
        error.message?.includes("Overpass server returned 400") ||
        error.message?.includes("Overpass server returned 401") ||
        error.message?.includes("Overpass server returned 403")
      ) {
        throw error;
      }
    }
  }

  const error = new Error(
    "Nearby map services are temporarily busy. Please try again in a minute."
  );

  error.cause = lastError;
  error.statusCode = 503;
  throw error;
}

export async function listServices(req, res, next) {
  try {
    const { city, type } = req.query;
    const filter = {};

    if (city) {
      filter.city = new RegExp(
        String(city).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i"
      );
    }

    if (type && ["Repair", "Recycle", "Donate", "Sell"].includes(type)) {
      filter.type = type;
    }

    const services = await Service.find(filter)
      .sort({ verified: -1, name: 1 })
      .limit(100);

    res.json(services);
  } catch (error) {
    next(error);
  }
}

export async function nearbyServices(req, res, next) {
  try {
    const {
      lat,
      lon,
      city,
      type = "Repair",
      radius = 8000
    } = req.query;

    const selectedType = [
      "Repair",
      "Recycle",
      "Donate",
      "Sell"
    ].includes(type) ? type : "Repair";

    const safeRadius = Math.min(
      25000,
      Math.max(1000, Number(radius) || 8000)
    );

    let point;

    if (
      lat !== undefined &&
      lon !== undefined &&
      Number.isFinite(Number(lat)) &&
      Number.isFinite(Number(lon))
    ) {
      const latitude = Number(lat);
      const longitude = Number(lon);

      if (
        Math.abs(latitude) > 90 ||
        Math.abs(longitude) > 180
      ) {
        return res.status(400).json({
          message: "Please provide valid map coordinates."
        });
      }

      point = {
        lat: latitude,
        lon: longitude,
        label: "Your selected location"
      };
    } else if (city && String(city).trim()) {
      point = await geocodePlace(String(city).trim());

      if (!point) {
        return res.status(404).json({
          message: "We couldn't find that area. Try a nearby city or PIN code."
        });
      }
    } else {
      return res.status(400).json({
        message: "Share your location or enter a city/area to find nearby services."
      });
    }

    // Round coordinates to reduce duplicate cache entries.
    const cacheKey = [
      point.lat.toFixed(3),
      point.lon.toFixed(3),
      selectedType,
      safeRadius
    ].join(":");

    const cached = getCache(cacheKey);

    if (cached) {
      return res.json({
        ...cached,
        cached: true
      });
    }

    // If an identical request is already running, reuse it.
    if (pendingRequests.has(cacheKey)) {
      const data = await pendingRequests.get(cacheKey);
      return res.json(data);
    }

    const query = `
      [out:json][timeout:20];
      (
        ${categoryFilter(selectedType)
          .replaceAll("RADIUS", String(safeRadius))
          .replaceAll("LAT", String(point.lat))
          .replaceAll("LON", String(point.lon))}
      );
      out center tags;
    `;

    const requestPromise = (async () => {
      const payload = await fetchOverpass(query);

      const items = (payload.elements || []).map(element => {
        const tags = element.tags || {};

        const latitude = element.lat ?? element.center?.lat;
        const longitude = element.lon ?? element.center?.lon;

        if (latitude == null || longitude == null) return null;

        const name = tags.name || tags.brand || tags.operator;
        if (!name) return null;

        const address = [
          tags["addr:housenumber"],
          tags["addr:street"],
          tags["addr:suburb"],
          tags["addr:city"] ||
            tags["addr:town"] ||
            tags["addr:village"]
        ].filter(Boolean).join(", ");

        const kind =
          tags.shop || tags.craft || tags.amenity || "local service";

        return {
          id: `osm-${element.type}-${element.id}`,
          name,
          type: selectedType,
          category: kind.replaceAll("_", " "),
          address: address || tags["addr:full"] || "Address not listed",
          city:
            tags["addr:city"] ||
            tags["addr:town"] ||
            tags["addr:suburb"] ||
            "",
          phone: tags.phone || tags["contact:phone"] || "",
          website: tags.website || tags["contact:website"] || "",
          openingHours: tags.opening_hours || "",
          distanceKm: Number(
            distanceKm(
              point.lat,
              point.lon,
              Number(latitude),
              Number(longitude)
            ).toFixed(1)
          ),
          latitude: Number(latitude),
          longitude: Number(longitude),
          mapUrl: `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=18/${latitude}/${longitude}`,
          source: "OpenStreetMap"
        };
      }).filter(Boolean);

      const unique = [
        ...new Map(items.map(item => [item.id, item])).values()
      ]
        .sort((a, b) => a.distanceKm - b.distanceKm)
        .slice(0, 40);

      const result = {
        source: "OpenStreetMap",
        location: point.label,
        center: {
          lat: point.lat,
          lon: point.lon
        },
        radiusMeters: safeRadius,
        count: unique.length,
        services: unique
      };

      setCache(cacheKey, result);
      return result;
    })();

    pendingRequests.set(cacheKey, requestPromise);

    try {
      const result = await requestPromise;
      return res.json(result);
    } finally {
      pendingRequests.delete(cacheKey);
    }

  } catch (error) {
    console.error("Nearby services error:", error.message);

    if (
      error.name === "TimeoutError" ||
      error.name === "AbortError"
    ) {
      return res.status(504).json({
        message: "The map service timed out. Please try again shortly."
      });
    }

    if (error.statusCode === 503) {
      return res.status(503).json({
        message: error.message
      });
    }

    next(error);
  }
}

export async function createService(req, res, next) {
  try {
    res.status(201).json(await Service.create(req.body));
  } catch (error) {
    next(error);
  }
}
