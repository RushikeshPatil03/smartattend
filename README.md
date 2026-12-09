# SmartAttend — Real-Time Smart QR & Biometric Attendance Platform

> **Quick Access:** Live Demo • Project Report • Research Paper • Tech Stack • Architecture

SmartAttend is a high-concurrency, zero-trust digital attendance management system built to eliminate proxy marking in higher education through time-rotating cryptographic QR codes, dual-step scan verification, client-side biometric liveness checking, GPS geofencing, and hardware device fingerprinting.

---

## 🔗 Quick Links (Demo, Report & Documentation)

| Resource | Link / Location | Description |
| :--- | :--- | :--- |
| **Live Application / Demo** | [https://smartattend.app](https://smartattend.app) *(or replace with your Demo Video URL)* | Live deployed web app & PWA client |
| **Project Report** | [View Project Report Folder](./Project%20Report) | Complete Major Project Report documents |
| **Research Paper (IEEE)** | [SmartAttend Spatial-Temporal Framework (PDF)](./SmartAttend%20A%20Spatial-Temporal%20Multi-Factor%20Verification%20Framework%20for%20Secure%20Attendance%20Management.pdf) | Published/submitted conference manuscript |
| **System Architecture** | [Architecture Blueprint](./SMARTATTEND_ARCHITECTURE_BLUEPRINT.md) | Detailed backend, database & security design |
| **Master Documentation** | [Master Documentation](./SMART_ATTENDANCE_SYSTEM_MASTER_DOCUMENTATION.md) | Complete feature, API & setup reference |

---

## 🎥 Project Demo

* **Live Portal:** [https://smartattend.app](https://smartattend.app)
* **Demo Video Walkthrough:** *(https://youtu.be/MfGXQ6VCg54?si=LPc-8QA96-pzmu-D)*
* **Key Roles Included:**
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
| **Deployment & Edge** | Cloudflare Pages (Frontend CDN), Render (Backend Compute) |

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
├── Project Report/          # Final project report files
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
