import { useState } from "react";
import {
  Search, MapPin, Wrench, Recycle, Heart, Wallet, ArrowUpRight,
  LocateFixed, Clock3, Phone, ExternalLink, Map, SlidersHorizontal
} from "lucide-react";
import api from "../services/api";

const categories = [
  { value: "Repair", label: "Repair", icon: Wrench, note: "Repair shops & technicians" },
  { value: "Sell", label: "Resale", icon: Wallet, note: "Second-hand & electronics shops" },
  { value: "Donate", label: "Donate", icon: Heart, note: "Charity & donation points" },
  { value: "Recycle", label: "Recycle", icon: Recycle, note: "Recycling & waste centres" }
];

export default function Explore() {
  const [place, setPlace] = useState("");
  const [type, setType] = useState("Repair");
  const [radius, setRadius] = useState("8000");
  const [services, setServices] = useState([]);
  const [locationLabel, setLocationLabel] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");
  const [source, setSource] = useState("OpenStreetMap");

  const runSearch = async (params) => {
    setLoading(true);
    setError("");
    setSearched(true);
    try {
      const { data } = await api.get("/services/nearby", { params: { ...params, type, radius } });
      setServices(data.services || []);
      setLocationLabel(data.location || place);
      setSource(data.source || "OpenStreetMap");
    } catch (err) {
      setServices([]);
      setError(err.response?.data?.message || "We couldn't load local listings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const searchByPlace = (event) => {
    event.preventDefault();
    if (!place.trim()) {
      setError("Enter a city, neighbourhood or PIN code, or use your current location.");
      return;
    }
    runSearch({ city: place.trim() });
  };

  const useMyLocation = () => {
    setError("");
    if (!navigator.geolocation) {
      setError("Location detection isn't available in this browser. Enter your area instead.");
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      position => runSearch({
        lat: position.coords.latitude,
        lon: position.coords.longitude
      }),
      () => {
        setLoading(false);
        setError("Location access was unavailable. Allow it in your browser or enter your area manually.");
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  };

  const currentCategory = categories.find(item => item.value === type) || categories[0];

  return (
    <main className="page-shell shell local-directory">
      <div className="directory-intro">
        <div>
          <div className="eyebrow"><span className="eyebrow-mark" /> THE REPAIRRADAR DIRECTORY</div>
          <h1>Good work.<br /><em>Closer to home.</em></h1>
          <p>Find a repair counter, a second life for your device, or a responsible place to recycle it.</p>
        </div>
        <div className="directory-stamp">
          <span>LOCAL</span><strong>01—04</strong><small>Find the right next step</small>
        </div>
      </div>

      <section className="directory-search panel">
        <div className="directory-search-head">
          <div><span className="eyebrow">START WITH YOUR AREA</span><h2>Where should we look?</h2></div>
          <button type="button" className="location-button" onClick={useMyLocation} disabled={loading}>
            <LocateFixed size={16} /> Use my location
          </button>
        </div>
        <form onSubmit={searchByPlace} className="directory-form">
          <label className="place-field">
            <span><MapPin size={15} /> CITY, AREA OR PIN CODE</span>
            <input value={place} onChange={e => setPlace(e.target.value)} placeholder="e.g. Adyar, Chennai or 600020" />
          </label>
          <label className="radius-field">
            <span><SlidersHorizontal size={15} /> SEARCH RADIUS</span>
            <select value={radius} onChange={e => setRadius(e.target.value)}>
              <option value="3000">3 km</option><option value="8000">8 km</option>
              <option value="15000">15 km</option><option value="25000">25 km</option>
            </select>
          </label>
          <button className="button directory-submit" disabled={loading}>
            <Search size={16} /> {loading ? "Looking around…" : "Find local services"}
          </button>
        </form>
        <div className="category-tabs" role="group" aria-label="Service category">
          {categories.map(({ value, label, icon: Icon }) => (
            <button key={value} type="button" className={`category-tab ${type === value ? "selected" : ""}`}
              onClick={() => { setType(value); if (searched && (place.trim() || locationLabel)) {
                const params = place.trim() ? { city: place.trim() } : {};
                if (!place.trim() && window.__rrLastCoords) Object.assign(params, window.__rrLastCoords);
                if (Object.keys(params).length) runSearch(params);
              } }}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>
      </section>

      {error && <div className="directory-error">{error}</div>}

      <section className="directory-results">
        <div className="directory-results-head">
          <div><span className="eyebrow">THE LOCAL LIST</span>
            <h2>{searched ? (loading ? "Checking the neighbourhood…" : `${services.length} places found`) : "A better option may be nearby."}</h2>
            <p>{searched && locationLabel ? `Around ${locationLabel.split(",").slice(0, 2).join(",")}` : currentCategory.note}</p>
          </div>
          {searched && !loading && <span className="result-count">{services.length.toString().padStart(2, "0")} RESULTS</span>}
        </div>

        {loading ? (
          <div className="directory-loading"><span className="loading-rule" /><p>Checking the local map for {type.toLowerCase()} options…</p></div>
        ) : searched && services.length === 0 ? (
          <div className="directory-empty">
            <div className="empty-map-icon"><MapPin size={24} /></div>
            <span className="eyebrow">NOTHING ON THE MAP JUST YET</span>
            <h3>{error ? "We couldn't complete that search." : "No mapped listings in this radius."}</h3>
            <p>{error ? "Try another area or use your location." : "Try widening the search radius, or search a nearby neighbourhood. OpenStreetMap coverage varies by area."}</p>
            <button className="button button-outline" onClick={() => setRadius("25000")}>Expand to 25 km</button>
          </div>
        ) : searched ? (
          <>
            <div className="service-grid directory-grid">
              {services.map((service, index) => {
                const Icon = categories.find(item => item.value === service.type)?.icon || Wrench;
                return (
                  <article className="panel directory-card" key={service.id}>
                    <div className="directory-card-top"><span className="service-icon"><Icon size={19} /></span><span className="distance-tag">{service.distanceKm} km away</span></div>
                    <span className="service-type">{service.category || service.type}</span>
                    <h3>{service.name}</h3>
                    <p className="service-address"><MapPin size={13} /> {service.address}{service.city ? `, ${service.city}` : ""}</p>
                    {service.openingHours && <p className="service-meta"><Clock3 size={13} /> {service.openingHours}</p>}
                    {service.phone && <p className="service-meta"><Phone size={13} /> {service.phone}</p>}
                    <div className="directory-card-foot">
                      {service.website ? <a href={service.website} target="_blank" rel="noreferrer">Website <ExternalLink size={13} /></a> : <span>Listed on OpenStreetMap</span>}
                      <a className="map-link" href={service.mapUrl} target="_blank" rel="noreferrer">View map <ArrowUpRight size={14} /></a>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="source-credit"><Map size={13} /> Place information © OpenStreetMap contributors. Details may be incomplete; call ahead before visiting.</p>
          </>
        ) : (
          <div className="directory-placeholder">
            <div className="placeholder-index">01</div><div><h3>Start with a place.</h3><p>Enter your neighbourhood or let us use your location. We’ll look for places mapped nearby.</p></div>
            <ArrowUpRight size={19} />
          </div>
        )}
      </section>
      <p className="directory-disclaimer">RepairRadar helps you discover local options. Listings are sourced from OpenStreetMap and are not endorsements or verified service guarantees.</p>
    </main>
  );
}
