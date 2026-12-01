# RepairRadar — Know Before You Replace

A full-stack MERN course project for diagnosing common device problems and comparing repair, resale, donation, recycling and replacement options.

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas connection string

## Setup
1. Copy `server/.env.example` to `server/.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies:
   ```bash
   npm install
   npm run install:all
   ```
3. Start MongoDB, then run:
   ```bash
   npm run dev
   ```
4. Open the Vite URL shown in the terminal (normally http://localhost:5174).

Backend runs on http://localhost:5001. API health check: `/api/health`.

## Seed administrator
Register a normal account, then promote it directly in MongoDB:
```js
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```
Never expose admin role assignment in public registration.

## Important implementation notes
- Diagnosis is a transparent symptom-rule engine, not a medical/technical certainty. It gives likely causes and recommends professional inspection for safety-critical faults.
- The optional image is stored with the diagnosis; this starter does not claim computer-vision analysis.
- Repair score is calculated from structured inputs (repair cost, current value, age, difficulty and parts availability).
- The Local Services directory uses the public OpenStreetMap Nominatim geocoder and Overpass API. It does not require a paid API key. Public endpoints are shared community infrastructure, can be rate-limited, and are not intended for high-volume production traffic.
- Nearby search endpoint: `GET /api/services/nearby?lat=13.0067&lon=80.2206&type=Repair&radius=8000` or `GET /api/services/nearby?city=Adyar%2C%20Chennai&type=Repair`.
- Supported nearby categories: `Repair`, `Sell`, `Donate`, and `Recycle`. Results include mapped place name, address when mapped, distance, phone/website/opening-hours tags when available, and an OpenStreetMap map link.
- Location is used for the search request and is not stored by this feature. Browser location permission is optional; users can enter a city, neighbourhood or PIN code instead.
- OpenStreetMap place data is community-maintained and may be incomplete or outdated. Display the attribution and advise users to call ahead. Listings are not endorsements or verified service guarantees.
- The existing MongoDB `/api/services` endpoint remains available for administrator-managed directory entries.
- For production, use HTTPS, a managed MongoDB deployment, secure secrets, a persistent upload provider, rate limiting, backups and an email verification/reset flow.
