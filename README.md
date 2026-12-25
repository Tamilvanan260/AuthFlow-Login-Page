# ⚔️ AuthFlow — Login Portal

> **MISSION STATUS:** `QUEST CLEARED` ✅  
> Enter the **AuthFlow** citadel — a responsive full-stack Login Portal forged with **React + Vite**, styled with **Tailwind CSS**, and guarded by an **Express** mock-auth API.

![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-API_Client-5A29E4?style=for-the-badge&logo=axios&logoColor=white)

---

## 🎯 Mission Brief

Build an original, responsive **Login Portal** (zero brand cloning!) that handles:
1. Client-side validation (empty fields, email Regex, password length).
2. Live **Frontend ↔ Backend** API communication using Axios.
3. Mock credential verification via Node.js + Express.
4. Clear **Success / Error / Server-Down** HUD feedback.
5. Portal teleport to a responsive **Dashboard** on successful login — and blocking entry on failed attempts.

---

## 🛡️ Unlocked Abilities (Features)

- 🎨 **Original AuthFlow HUD** — Split-screen dark crimson design with Montserrat typography (responsive across mobile, tablet, and desktop).
- 🧪 **Real-Time Validation Shield** — Detects empty inputs, validates email format with Regex, enforces minimum 6-character password, highlights invalid inputs with red borders, and clears errors as you type.
- 👁️ **Stealth Toggle** — Eye / Eye-Off icon to reveal or mask the password.
- 🔌 **Express Guard API** — `POST /login` endpoint running on port `5002` with CORS & JSON parsing.
- 🚦 **Clear Status Feedback** — Green success alert before redirecting to `/dashboard`, red alerts for invalid credentials or unreachable server.
- 📱 **Responsive Command Center (Dashboard)** — Collapsible mobile hamburger menu (`Menu` / `X`), desktop sidebar, user profile header, and working Logout buttons returning to `/`.

---

## 🧰 Player Loadout (Tech Stack)

| Layer | Gear |
|---|---|
| **Frontend** | React 19, Vite 8, React Router DOM 7, Axios, Lucide React |
| **Styling** | Tailwind CSS 3, PostCSS, Autoprefixer, Google Fonts (Montserrat) |
| **Backend** | Node.js, Express 5, CORS |

---

## 🔑 Test Keycard (Demo Credentials)

Use these mock credentials to unlock the Dashboard portal:

| Field | Value |
|---|---|
| **Email** | `demo123@gmail.com` |
| **Password** | `123456789` |

> *Note: Mock static auth is used for this quest — no database required.*

---

## 🗺️ World Map (Project Structure)

```text
AuthFlow-Login-Page/
├── backend/
│   ├── index.js              # Express server & POST /login endpoint (Port 5002)
│   └── package.json
└── frontend/
    ├── index.html            # AuthFlow title & Montserrat font
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── vite.config.js
    └── src/
        ├── assets/           # Side artwork, logo & icons
        ├── pages/
        │   ├── Login.jsx     # Login UI, validation, Axios API call & feedback
        │   └── Dashboard.jsx # Responsive post-login Dashboard + Logout
        ├── App.jsx           # Route definitions (/ and /dashboard)
        ├── App.css
        ├── index.css         # Tailwind directives
        └── main.jsx          # BrowserRouter entry point
```

---

## 🕹️ How to Spawn & Run Locally

### 1. Clone the Repo
```bash
git clone https://github.com/Tamilvanan260/AuthFlow-Login-Page.git
cd AuthFlow-Login-Page
```

### 2. Boot the Backend Server (Terminal 1)
```bash
cd backend
npm install
node index.js
```
> Console confirms: `Server Start.......` on `http://localhost:5002`

### 3. Launch the Frontend Client (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```
> Open the local Vite URL printed in your terminal (e.g. `http://localhost:5173`).

---

## ⚔️ API Checkpoint

| Method | Endpoint | Request Body | Response |
|---|---|---|---|
| `POST` | `http://localhost:5002/login` | `{ "useremail": "...", "password": "..." }` | `true` (access granted) / `false` (access denied) |

---

## 🔮 Future DLC (Planned Upgrades)

- [ ] Activate **Remember Me** with `localStorage`
- [ ] Add **Protected Routes** (`Navigate` guard on `/dashboard`)
- [ ] Add **Register** page & account creation flow
- [ ] Upgrade mock auth to hashed passwords + JWT tokens
- [ ] Add loading spinner / disabled button state during API calls

---

## 🏆 Player Profile

Built with ⚡ by **[Tamilvanan260](https://github.com/Tamilvanan260)**

> *Press Start. Enter the Credentials. Conquer the Dashboard.* 🎮
