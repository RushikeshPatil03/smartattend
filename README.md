# 🚀 SmartAttend — Smart QR & Biometric Attendance Platform

\<p align="center">
&#x20; \<img src="[https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1000&color=00F2FE&center=true&vCenter=true&width=650&lines=Secure+Attendance.+Smarter+Verification.;Real-Time+QR+%7C+Face+Liveness+%7C+GPS;Built+to+Prevent+Proxy+Attendance](https://readme-typing-svg.demolab.com?font=Fira+Code\&weight=600\&size=22\&pause=1000\&color=00F2FE\&center=true\&vCenter=true\&width=650\&lines=Secure+Attendance.+Smarter+Verification.;Real-Time+QR+%7C+Face+Liveness+%7C+GPS;Built+to+Prevent+Proxy+Attendance)." alt="SmartAttend animated tagline" />
\</p>

\<p align="center">   \<a href="[https://smartattend.app](https://smartattend.app)">\<img src="[https://img.shields.io/badge/Live%20Application-00C7B7?style=for-the-badge&logo=googlechrome&logoColor=white](https://img.shields.io/badge/Live%20Application-00C7B7?style=for-the-badge\&logo=googlechrome\&logoColor=white)" />\</a>   \<a href="[https://rushikeshpatil03.github.io/Major-Project-Showcase/](https://rushikeshpatil03.github.io/Major-Project-Showcase/)">\<img src="[https://img.shields.io/badge/Project%20Showcase-4285F4?style=for-the-badge&logo=githubpages&logoColor=white](https://img.shields.io/badge/Project%20Showcase-4285F4?style=for-the-badge\&logo=githubpages\&logoColor=white)" />\</a>   \<a href="[https://youtu.be/MfGXQ6VCg54](https://youtu.be/MfGXQ6VCg54)">\<img src="[https://img.shields.io/badge/Project%20Overview-FF0000?style=for-the-badge&logo=youtube&logoColor=white](https://img.shields.io/badge/Project%20Overview-FF0000?style=for-the-badge\&logo=youtube\&logoColor=white)" />\</a> \</p>

\<p align="center">   \<a href="[https://drive.google.com/file/d/1feuIV1rUEG0F75eoOChqkIezaUyPZ3_5/view?usp=sharing](https://drive.google.com/file/d/1feuIV1rUEG0F75eoOChqkIezaUyPZ3_5/view?usp=sharing)">\<img src="[https://img.shields.io/badge/Latest%20Project%20Demo-673AB7?style=for-the-badge&logo=googledrive&logoColor=white](https://img.shields.io/badge/Latest%20Project%20Demo-673AB7?style=for-the-badge\&logo=googledrive\&logoColor=white)" />\</a>   \<a href="[https://drive.google.com/file/d/1km5R-ymdWRwbTcEPnHTCaTiA5yW3ny3A/view?usp=sharing](https://drive.google.com/file/d/1km5R-ymdWRwbTcEPnHTCaTiA5yW3ny3A/view?usp=sharing)">\<img src="[https://img.shields.io/badge/Research%20Paper-00897B?style=for-the-badge&logo=googledocs&logoColor=white](https://img.shields.io/badge/Research%20Paper-00897B?style=for-the-badge\&logo=googledocs\&logoColor=white)" />\</a> \</p>

---

## 💡 About SmartAttend

**SmartAttend** is a real-time, zero-trust attendance management platform designed to prevent proxy attendance in educational institutions.

It combines cryptographic QR verification, GPS geofencing, facial liveness detection, and device fingerprinting to establish a more secure and reliable attendance process — without dedicated hardware kiosks.

## 🎬 Project Demonstrations

| Resource                                                                                                     | Description                       |
| :----------------------------------------------------------------------------------------------------------- | :-------------------------------- |
| 🌐 [Live Application](https://smartattend.app)                                                               | Deployed attendance platform      |
| ✨ [Interactive Showcase](https://rushikeshpatil03.github.io/Major-Project-Showcase/)                         | Project presentation and overview |
| 🎥 [Latest Project Demo](https://drive.google.com/file/d/1feuIV1rUEG0F75eoOChqkIezaUyPZ3_5/view?usp=sharing) | Latest system demonstration       |
| ▶️ [Project Overview Video](https://youtu.be/MfGXQ6VCg54)                                                    | Earlier YouTube overview          |
| 📄 [Research Paper](https://drive.google.com/file/d/1km5R-ymdWRwbTcEPnHTCaTiA5yW3ny3A/view?usp=sharing)      | Research manuscript               |
| 📁 [Project Report](./Project%20Report)                                                                      | Major project documentation       |

## 🛡️ Key Features

- **Dynamic QR Authentication** – HMAC-SHA256 signed, time-rotating QR tokens.
- **Sequential QR Verification** – Two-step scanning to strengthen real-time presence validation.
- **GPS Geofencing** – Location verification using Haversine distance calculation.
- **Face Liveness Detection** – Blink and head-movement challenges with facial verification.
- **Device Fingerprinting** – Registered-device verification to reduce unauthorized access.
- **TOTP Fallback** – Alternative six-digit authentication mechanism.
- **Real-Time Attendance** – Live faculty roster and attendance updates.
- **Analytics & Reports** – Attendance insights and CSV/PDF exports.

## 🧑‍💻 Technology Stack

| Layer             | Technologies                                |
| :---------------- | :------------------------------------------ |
| Frontend          | React 19, TypeScript, Vite, Tailwind CSS v4 |
| UI & PWA          | Framer Motion, vite-plugin-pwa              |
| QR Processing     | html5-qrcode, BarcodeDetector API           |
| Face Verification | MediaPipe, face-api.js                      |
| Backend           | Node.js, Express.js, JWT                    |
| Database          | Supabase PostgreSQL                         |
| Real-Time         | Supabase Realtime                           |
| Security          | HMAC-SHA256, bcryptjs, Helmet               |
| Deployment        | Cloudflare Pages, Render, GitHub Pages      |

## 🏗️ System Architecture

```text
       STUDENT / FACULTY / ADMIN
                  |
                  v
        React + TypeScript PWA
                  |
          Secure REST APIs
                  |
           Node.js + Express
                  |
          Supabase PostgreSQL
                  |
        Supabase Realtime
                  
     Client-Side Face Verification
       QR + GPS + Device Checks
```

## ⚙️ Local Development

```bash
# Clone the repository
git clone https://github.com/RushikeshPatil03/smartattend.git

# Enter project directory
cd smartattend

# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..

# Configure environment variables
cp .env.example .env

# Start the frontend
npm run dev
```

Configure the required Supabase credentials and backend environment variables before running the application. Start the backend using its configured development script in a separate terminal.

## 📂 Project Structure

```text
smartattend/
├── src/              # React + TypeScript frontend
├── server/           # Express backend and APIs
├── face-service/     # Optional Python face service
├── public/models/    # Face verification models
├── Project Report/   # Project documentation
├── supabase_schema.sql
└── ResearchPaper.pdf
```

## 📚 Additional Documentation

- [System Architecture Blueprint](./SMARTATTEND_ARCHITECTURE_BLUEPRINT.md)
- [Master Technical Documentation](./SMART_ATTENDANCE_SYSTEM_MASTER_DOCUMENTATION.md)
- [Showcase Source Code](https://github.com/RushikeshPatil03/Major-Project-Showcase)

---

## 👨‍💻 Developed By

**Rushikesh Subhash Patil**
CSE (Data Science) | Ballari Institute of Technology & Management (BITM)

**Project:** SmartAttend — A Spatial-Temporal Multi-Factor Verification Framework for Secure Attendance Management.

\<p align="center">
&#x20; \<b>Building smarter, safer, and more reliable attendance systems.\</b>
\</p>
