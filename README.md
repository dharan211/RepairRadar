# RepairRadar — Know Before You Replace

**Make smarter decisions about repairing, reselling, donating, recycling, or replacing your devices.**

RepairRadar is a full-stack MERN application designed to help users understand common electronic device problems and make informed decisions about what to do next. Instead of immediately replacing a faulty device, users can explore possible causes, evaluate repair feasibility, and discover alternative options.

---

## Overview

Electronic devices often get replaced when they could potentially be repaired or reused. RepairRadar aims to make that decision easier through a guided diagnosis process and a structured Repair Score.

Users can describe a device problem, review possible causes, assess repair feasibility, and explore suitable next steps through a single platform.

## Key Features

### 1. Device Diagnosis
- Guided diagnosis based on reported device symptoms.
- Identifies possible causes using a transparent symptom-rule engine.
- Supports optional image uploads alongside diagnosis information.
- Provides practical recommendations based on the reported issue.

### 2. Repair Score
A structured scoring system that helps users evaluate whether repairing a device is worthwhile.

The score considers:
- Estimated repair cost.
- Current device value.
- Device age.
- Repair difficulty.
- Availability of replacement parts.

This helps users compare repair feasibility against other available options.

### 3. Explore Your Options
After diagnosis, users can explore different ways to handle their device:

- **Repair:** Find nearby repair services.
- **Sell:** Explore local resale options.
- **Donate:** Discover nearby donation opportunities.
- **Recycle:** Find relevant recycling locations.
- **Replace:** Consider replacing the device when repair may not be practical.

### 4. Nearby Local Services
- Location-based discovery of nearby services.
- Search using browser location or manually entered location details.
- Supports Repair, Sell, Donate, and Recycle categories.
- Displays available place details, addresses, distance, contact information, and opening hours.
- Provides map links for easier navigation.

The service directory uses OpenStreetMap Nominatim for geocoding and the Overpass API for nearby place data.

### 5. Full-Stack Application
- React-based frontend.
- Node.js and Express backend.
- MongoDB database integration.
- REST API architecture.
- Environment-based application configuration.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| API | REST API |
| Authentication | JWT-based authentication |
| Location Services | OpenStreetMap Nominatim, Overpass API |
| Development Tools | Git, GitHub, npm |

---

## Application Workflow

1. **Describe the Problem** — Select or provide device information and describe the issue.
2. **Get a Diagnosis** — Review possible causes based on the reported symptoms.
3. **Evaluate Repair Feasibility** — Use the Repair Score to understand whether repair is a practical option.
4. **Explore Alternatives** — Compare repair, resale, donation, recycling, and replacement options.
5. **Find Nearby Services** — Discover relevant local services using location-based search.

---

## Getting Started

Follow these instructions to run RepairRadar locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) — Version 18 or later.
- [MongoDB](https://www.mongodb.com/) — Local MongoDB installation or MongoDB Atlas account.
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/dharan211/RepairRadar.git
cd RepairRadar
```

### 2. Configure Environment Variables

Create your backend environment file by copying the example:

**Windows PowerShell:**
```powershell
Copy-Item server/.env.example server/.env
```

**macOS / Linux:**
```bash
cp server/.env.example server/.env
```

Update `server/.env` with your configuration:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/repairradar
JWT_SECRET=your_secure_secret_key
CLIENT_URL=http://localhost:5174
```

Use your own secure JWT secret and database connection string. Never commit actual `.env` files or credentials to GitHub.

### 3. Install Dependencies

From the project root:

```bash
npm install
npm run install:all
```

### 4. Start MongoDB

Ensure your local MongoDB service is running, or configure the application to use your MongoDB Atlas connection string.

### 5. Run the Application

From the project root:

```bash
npm run dev
```

The application normally runs at:

| Service | URL |
|---|---|
| Frontend | http://localhost:5174 |
| Backend | http://localhost:5001 |
| API Health Check | http://localhost:5001/api/health |

---

## Project Structure

```text
RepairRadar/
│
├── client/                 # React frontend
│   ├── src/                # Application source code
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                 # Express backend
│   ├── config/              # Database and configuration
│   ├── controllers/         # Request handling and business logic
│   ├── middleware/          # Middleware
│   ├── models/              # MongoDB models
│   ├── routes/              # API routes
│   ├── services/            # Service integrations
│   ├── uploads/             # Uploaded files
│   ├── server.js
│   └── package.json
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## Administrator Setup

To create an administrator account:

1. Register a normal user account through the application.
2. Open your MongoDB database.
3. Update that user's role using the following command:

```javascript
db.users.updateOne(
  { email: "you@example.com" },
  { $set: { role: "admin" } }
);
```

Administrator role assignment should only be performed through a trusted database operation. It should never be exposed through public registration.

---

## Technical Notes and Limitations

- **Diagnosis:** The diagnosis system uses predefined symptom rules to suggest likely causes. Results are indicative and should not be treated as definitive technical assessments.
- **Image Uploads:** Uploaded images are stored alongside diagnosis information. The current implementation does not claim to perform computer-vision-based image analysis.
- **Repair Score:** The score is based on structured inputs, including repair cost, device value, age, difficulty, and parts availability.
- **Location Services:** Nearby discovery relies on public OpenStreetMap services. These services may experience rate limits, incomplete data, or temporary availability issues.
- **Service Listings:** Place information is community-maintained and may be outdated. Users should verify details and contact services before visiting.
- **Location Privacy:** Browser location permission is optional. Users can enter a city, neighbourhood, or PIN code instead. The nearby-search feature uses location for the request and does not store it.

OpenStreetMap data attribution should be displayed in the application wherever its data is used.

---

## Future Enhancements

Potential improvements include:

- More extensive device and symptom coverage.
- Enhanced repair-cost estimation.
- More comprehensive local service listings.
- Improved service verification and availability information.
- Persistent cloud-based image storage.
- Email verification and password recovery.
- Production deployment with monitoring and security improvements.

---

## Security and Production Considerations

Before production deployment, the application should be configured with:

- HTTPS.
- Secure environment variables and secrets management.
- A managed MongoDB deployment.
- Persistent file storage.
- API rate limiting.
- Database backups.
- Email verification and password recovery.
- Appropriate validation and access controls.

---

## Project Information

**Project Name:** RepairRadar — Know Before You Replace  
**Project Type:** Full-Stack MERN Application  
**Repository:** https://github.com/dharan211/RepairRadar  
**Purpose:** To encourage informed, sustainable decisions about electronic device repair and reuse.

---

*RepairRadar — Make informed choices before replacing your devices.*
