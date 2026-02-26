# Knowledge Sharing Platform – Frontend

Web client for the **Knowledge Sharing Platform with AI Assist** (CDAC 2026). Built with **React** + **Vite**, using `react-router-dom` for routing and `axios` for API calls.

---

## Requirements

- Node.js (LTS recommended)
- Backend API running (see `../backend/README.md`)

---

## Setup

From the repo root:

```bash
cd frontend
npm install
```

Create a `.env` file (or copy from `.env.example`) and set the backend base URL:

```bash
VITE_API_URL=http://localhost:5000
```

---

## Run (dev)

```bash
npm run dev
```

Vite will print the local dev URL in the terminal.

---

## Build & preview

```bash
npm run build
npm run preview
```

---

## Scripts

- `npm run dev`: start dev server
- `npm run build`: production build
- `npm run preview`: serve the built app locally
- `npm run lint`: run ESLint
