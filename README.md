 <div align="center">

# 🔧 RepairRadar

### Know Before You Replace.

**Diagnose smarter. Repair better. Waste less.**

A full-stack MERN application that helps users make informed decisions about repairing, reselling, donating, recycling, or replacing electronic devices.

<br/>

![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-API-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

<br/>

**[Explore Repository](https://github.com/dharan211/RepairRadar)**

</div>

---

## 📸 Application Preview

Here is a look at the RepairRadar application and its core features.

### 🏠 01. Homepage

<img width="1895" height="967" alt="homepage" src="https://github.com/user-attachments/assets/00cff873-6eb9-43b1-83f2-d572db704525" />


<!-- INSERT YOUR HOMEPAGE SCREENSHOT BELOW THIS LINE -->

### 🔍 02. Device Diagnosis

<img width="1890" height="952" alt="diagnosis" src="https://github.com/user-attachments/assets/d515a3d0-575c-4d97-8866-5a05c359ef6a" />


<!-- INSERT YOUR DIAGNOSIS SCREENSHOT BELOW THIS LINE -->

### 📊 03. Repair Score and Results

<img width="1885" height="962" alt="repair-score" src="https://github.com/user-attachments/assets/f7451076-c4e5-4d05-882c-d71f2a825b19" />


<!-- INSERT YOUR REPAIR SCORE SCREENSHOT BELOW THIS LINE -->

### 📍 04. Nearby Local Services

<img width="1886" height="960" alt="local-services" src="https://github.com/user-attachments/assets/8b7ae2b3-642a-428b-b448-318ca15ce716" />


<!-- INSERT YOUR LOCAL SERVICES SCREENSHOT BELOW THIS LINE -->

### 🧭 05. Explore Your Options

<img width="1897" height="897" alt="explore-options" src="https://github.com/user-attachments/assets/0f25416c-c3af-4d07-8b72-75baf70b59a7" />


<!-- INSERT YOUR EXPLORE OPTIONS SCREENSHOT BELOW THIS LINE -->

---

## 🌍 About RepairRadar

Electronic devices are often replaced when repairing or reusing them may still be a practical option.

**RepairRadar** is designed to make that decision easier.

Users can describe a device issue, receive a guided diagnosis, evaluate repair feasibility through a Repair Score, and explore alternative options — all from one platform.

Our goal is simple:

> Help people make smarter decisions before replacing their electronic devices.

## ✨ Features

<table>
<tr>
<td width="50%">

### 🔍 Smart Device Diagnosis

- Guided symptom-based diagnosis.
- Possible causes for reported issues.
- Optional device image uploads.
- Practical recommendations.

</td>
<td width="50%">

### 📊 Repair Score

Evaluate repair feasibility using:

- Estimated repair cost.
- Current device value.
- Device age.
- Repair difficulty.
- Parts availability.

</td>
</tr>
<tr>
<td width="50%">

### 🧭 Explore Your Options

Discover different possibilities:

- 🔧 Repair
- 💰 Sell
- 💚 Donate
- ♻️ Recycle
- 📱 Replace

</td>
<td width="50%">

### 📍 Nearby Local Services

- Location-based discovery.
- Manual location search.
- Nearby repair and recycling places.
- Available addresses and contact details.
- Map links for navigation.

</td>
</tr>
</table>

## ⚙️ How It Works

<div align="center">

**01 — DESCRIBE**

Tell RepairRadar about your device and its problem.

↓

**02 — DIAGNOSE**

Explore possible causes based on reported symptoms.

↓

**03 — EVALUATE**

Understand repair feasibility using the Repair Score.

↓

**04 — EXPLORE**

Compare repair, selling, donation, recycling, and replacement.

↓

**05 — TAKE ACTION**

Find relevant local services and decide what to do next.

</div>

## 🧮 Understanding the Repair Score

RepairRadar uses a structured scoring approach to help users evaluate whether repairing a device is worthwhile.

| Factor | Purpose |
|---|---|
| Repair Cost | Estimated expense of fixing the device |
| Current Value | Approximate present device value |
| Device Age | How long the device has been used |
| Repair Difficulty | Complexity of the repair |
| Parts Availability | Whether replacement parts are accessible |

The score is intended as a decision-support indicator, not a guarantee of repair success.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT |
| API Architecture | REST APIs |
| Location Services | OpenStreetMap Nominatim, Overpass API |
| Version Control | Git and GitHub |

## 🏗️ Project Architecture

```text
                  REPAIRRADAR
                       |
          +------------+------------+
          |                         |
      FRONTEND                  BACKEND
       React.js                 Node.js
        Vite                    Express.js
          |                         |
          |                      REST API
          |                         |
          +------------+------------+
                       |
                    MongoDB
                       |
              Application Data
```

### 📁 Folder Structure

```text
RepairRadar/
│
├── client/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Getting Started

Run RepairRadar locally by following these steps.

### Prerequisites

- Node.js 18 or later
- MongoDB local instance or MongoDB Atlas
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/dharan211/RepairRadar.git
cd RepairRadar
```

### 2. Configure Environment Variables

Copy the example environment file.

**Windows PowerShell:**

```powershell
Copy-Item server/.env.example server/.env
```

**macOS / Linux:**

```bash
cp server/.env.example server/.env
```

Configure `server/.env`:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/repairradar
JWT_SECRET=your_secure_secret_key
CLIENT_URL=http://localhost:5174
```

Use your own secure secret and database connection string. Never commit actual `.env` files or credentials to GitHub.

### 3. Install Dependencies

Run from the project root:

```bash
npm install
npm run install:all
```

### 4. Start MongoDB

Make sure your MongoDB service is running or your Atlas connection is configured.

### 5. Launch RepairRadar

```bash
npm run dev
```

### 🌐 Application URLs

| Service | Address |
|---|---|
| Frontend | http://localhost:5174 |
| Backend | http://localhost:5001 |
| API Health Check | http://localhost:5001/api/health |

## 📍 Location Services

RepairRadar integrates public OpenStreetMap services:

- **Nominatim** — Converts entered locations into geographical coordinates.
- **Overpass API** — Retrieves nearby mapped places.

Supported categories:

`Repair` · `Sell` · `Donate` · `Recycle`

Location permission is optional. Users can also enter a city, neighbourhood, or PIN code manually.

OpenStreetMap information may be incomplete or outdated. Users should verify service details before visiting.

## 🔐 Administrator Setup

To promote a registered account to administrator, update its role directly in MongoDB:

```javascript
db.users.updateOne(
  { email: "you@example.com" },
  { $set: { role: "admin" } }
);
```

Administrator privileges should only be assigned through trusted database operations, not public registration.

## ⚠️ Implementation Notes

- Diagnosis uses a predefined symptom-rule engine and does not guarantee a definitive technical assessment.
- Uploaded images are stored alongside diagnosis information; the current implementation does not claim computer-vision analysis.
- Repair Score is based on structured inputs and is intended to support user decisions.
- Nearby service information depends on public community-maintained OpenStreetMap data.
- Public geocoding and map-data endpoints may be rate-limited or temporarily unavailable.

## 🔮 Future Enhancements

- Expanded device diagnosis coverage.
- Improved repair-cost estimation.
- More comprehensive local service discovery.
- Enhanced service verification.
- Persistent cloud-based image storage.
- Email verification and password recovery.
- Production deployment and monitoring.

## 🔒 Production Considerations

Before production deployment, configure HTTPS, secure secrets management, managed database hosting, persistent file storage, API rate limiting, backups, and appropriate authentication safeguards.

---

<div align="center">

### 🌱 RepairRadar — Make Every Device Count.

**Think before you replace. Choose a smarter next step.**

<br/>

[GitHub Repository](https://github.com/dharan211/RepairRadar)

</div>
