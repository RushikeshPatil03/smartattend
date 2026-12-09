# SmartAttend — Real-Time Smart QR & Biometric Attendance Platform

> **Quick Access:** [Live Showcase](https://rushikeshpatil03.github.io/Major-Project-Showcase/) • [Live Application](https://smartattend.app) • [Walkthrough Video](https://youtu.be/MfGXQ6VCg54) • [Project Report](./Project%20Report) • [Research Paper](https://drive.google.com/file/d/1km5R-ymdWRwbTcEPnHTCaTiA5yW3ny3A/view?usp=sharing)

SmartAttend is a high-concurrency, zero-trust digital attendance management system built to eliminate proxy marking in higher education through time-rotating cryptographic QR codes, dual-step scan verification, client-side biometric liveness checking, GPS geofencing, and hardware device fingerprinting.

---

## 🔗 Quick Links (Showcase, Demo, Report & Repositories)

| Resource | Link / Location | Description |
| :--- | :--- | :--- |
| **Live Project Showcase** | [rushikeshpatil03.github.io/Major-Project-Showcase](https://rushikeshpatil03.github.io/Major-Project-Showcase/) | Interactive project overview, presentation & media hub |
| **Live Application Demo** | [smartattend.app](https://smartattend.app) | Live deployed web application & installable Student PWA |
| **Project Walkthrough Video** | [Watch on YouTube](https://youtu.be/MfGXQ6VCg54) | End-to-end demonstration of Admin, Faculty & Student flows |
| **Project Report** | [View Project Report Folder](./Project%20Report) | Complete Major Project Report documents |
| **Research Paper (IEEE)** | [View Paper on Google Drive](https://drive.google.com/file/d/1km5R-ymdWRwbTcEPnHTCaTiA5yW3ny3A/view?usp=sharing) | *SmartAttend: A Spatial-Temporal Multi-Factor Verification Framework for Secure Attendance Management* |
| **Main Application Repo** | [github.com/RushikeshPatil03/smartattend](https://github.com/RushikeshPatil03/smartattend) | Full-stack React, Node.js, Supabase & Biometric source code |
| **Showcase Source Repo** | [github.com/RushikeshPatil03/Major-Project-Showcase](https://github.com/RushikeshPatil03/Major-Project-Showcase) | Source code for the GitHub Pages project showcase website |
| **System Architecture** | [Architecture Blueprint](./SMARTATTEND_ARCHITECTURE_BLUEPRINT.md) | Detailed backend, database & security architecture design |
| **Master Documentation** | [Master Documentation](./SMART_ATTENDANCE_SYSTEM_MASTER_DOCUMENTATION.md) | Complete feature, API & setup reference |

---

## 🎥 Project Demo & Walkthrough

* **Interactive Project Showcase:** [https://rushikeshpatil03.github.io/Major-Project-Showcase/](https://rushikeshpatil03.github.io/Major-Project-Showcase/)
* **Live Production Portal:** [https://smartattend.app](https://smartattend.app)
* **Video Walkthrough:** [https://youtu.be/MfGXQ6VCg54](https://youtu.be/MfGXQ6VCg54)
* **Key Portals Included:**
  * **Admin Portal:** Department, batch, subject, faculty & student provisioning + audit trails.
  * **Faculty Studio:** Dynamic 2–3s rotating QR projector screen, mobile GPS anchor relay, live WebSocket roster & CSV exports.
  * **Student PWA:** Installable mobile app with sequential QR scanner, TOTP fallback, liveness face check & attendance analytics.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend & PWA** | React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, `vite-plugin-pwa` |
| **QR & Scanning** | `html5-qrcode`, Browser `BarcodeDetector` API, `react-qr-code` |
| **On-Device Biometrics** | `@mediapipe/tasks-vision` (BlazeFace), `face-api.js` (Liveness & 1:1 Descriptor Match) |
| **Backend API** | Node.js (v20+), Express 4, JWT, `bcryptjs`, Helmet |
| **Database & Realtime** | Supabase PostgreSQL, Supavisor Connection Pooler (Port 6543), Supabase Realtime (WebSockets) |
| **Optional Face Microservice** | Python 3.10+, FastAPI, DeepFace (`FaceNet512`), Uvicorn |
| **Deployment & Edge** | Cloudflare Pages (Frontend CDN), Render (Backend Compute), GitHub Pages (Project Showcase) |

---

## 🛡️ Core Security & Anti-Proxy Features

1. **Time-Rotating Cryptographic QR Codes:** Regenerates HMAC-SHA256 signed QR tokens every 2–3 seconds to block screenshots and remote sharing.
2. **Two-Step Sequential Scan Validation:** Requires scanning two consecutive QR iterations within a tight sequence window (`QR_MAX_SEQUENCE_DRIFT=2`) to verify real-time classroom presence.
3. **Ellipsoidal Haversine GPS Geofencing:** Validates student coordinates against the faculty classroom anchor within a configurable radius.
4. **Hardware-Bound Device Fingerprinting:** Locks each student account to a registered browser/device fingerprint with faculty-approved device transition workflows.
5. **Biometric Face & Liveness Verification:** Runs randomized movement challenges (blink, left/right head turn) locally on the client device before issuing a single-use attendance grant.

---

## 📂 Repository Structure

```text
smartattend/
├── Project Report/          # Final Major Project Report files
├── src/                     # React + TypeScript frontend & PWA client
├── server/                  # Node.js Express REST API & cryptographic validation
├── face-service/            # Optional Python FastAPI FaceNet512 service
├── public/models/           # Local face-api.js & MediaPipe Wasm/TFLite models
├── supabase_schema.sql      # PostgreSQL tables, RPCs, RLS & auto-purge triggers
└── ResearchPaper.pdf        # Research paper manuscript
```

---

## 🚀 Quick Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/RushikeshPatil03/smartattend.git
cd smartattend

# 2. Install frontend & backend dependencies
npm install
cd server && npm install && cd ..

# 3. Configure environment variables
cp .env.example .env

# 4. Run development servers
npm run dev
```

---

## 👨‍💻 Author

* **Rushikesh Subhash Patil** — Dept. of CSE (Data Science), Ballari Institute of Technology & Management (BITM)
