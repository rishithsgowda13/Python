# SchemeSnap 🔍

> **Find government schemes you're eligible for — instantly.**

SchemeSnap is a full-stack web application that helps Indian citizens discover government schemes based on their age, income, and category. It doesn't just list schemes — it **explains why you qualify** for each one.

---

## ✨ Features

- ⚡ **Instant eligibility check** — results in milliseconds
- 🧠 **Smart rule engine** — modular, extensible per-rule checkers
- 💬 **WHY you qualify** — clear, plain-English explanations for each match
- 🗂️ **12+ real schemes** — PM-KISAN, Ayushman Bharat, MUDRA, NSP, and more
- 🎨 **Premium UI** — glassmorphism, staggered animations, shimmer loading states
- ♿ **Accessible** — ARIA labels, keyboard navigation, semantic HTML
- 📱 **Responsive** — works beautifully on mobile and desktop

---

## 🧱 Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Frontend  | React 18 + Vite + Tailwind CSS 3        |
| Backend   | Node.js + Express                       |
| Data      | JSON (easily swappable to PostgreSQL)   |
| Deploy    | Frontend → Vercel · Backend → Render    |

---

## 📁 Project Structure

```
SchemeSnap/
├── backend/
│   ├── src/
│   │   ├── data/
│   │   │   └── schemes.json        ← Scheme data with eligibility rules
│   │   ├── engine/
│   │   │   └── ruleEngine.js       ← Core matching logic
│   │   ├── routes/
│   │   │   └── schemes.js          ← Express route handlers
│   │   └── index.js                ← Server entry point
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── App.jsx             ← Root component
│   │   │   ├── EligibilityForm.jsx ← Input form with validation
│   │   │   ├── SchemeCard.jsx      ← Individual result card
│   │   │   ├── LoadingGrid.jsx     ← Shimmer skeleton grid
│   │   │   └── EmptyState.jsx      ← No results view
│   │   ├── services/
│   │   │   └── api.js              ← HTTP calls to backend
│   │   ├── utils/
│   │   │   └── constants.js        ← Categories, states, tag colors
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css               ← Global styles + Tailwind
│   ├── public/
│   │   └── favicon.svg
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── README.md
```

---

## 🚀 Local Setup

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### 1. Clone / open the project
```bash
cd SchemeSnap
```

### 2. Start the backend
```bash
cd backend
npm install
npm run dev
# Backend running on http://localhost:5000
```

### 3. Start the frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
# Frontend running on http://localhost:5173
```

Open **http://localhost:5173** in your browser.

---

## 🌐 API Reference

### `POST /api/check`
Check eligibility for a user profile.

**Request body:**
```json
{
  "age": 24,
  "income": 180000,
  "category": "student",
  "state": "Karnataka"
}
```

**Response:**
```json
{
  "count": 3,
  "results": [
    {
      "id": "nsp-scholarship",
      "name": "National Scholarship Portal",
      "benefit": "Up to ₹10,000/year...",
      "reasons": ["Age bracket 5–20 years — you qualify at 24.", ...],
      "reasonSummary": "You qualify because of your age 24, income ₹1,80,000, category: student.",
      "applyLink": "https://scholarships.gov.in/",
      "ministry": "Ministry of Minority Affairs",
      "tags": ["education", "scholarship", "student"]
    }
  ]
}
```

### `GET /api/schemes`
Returns all schemes (without eligibility evaluation).

### `GET /api/health`
Liveness probe — returns `{ status: "ok" }`.

---

## ☁️ Deployment

### Frontend → Vercel
1. Push the `frontend/` folder to GitHub
2. Import into [Vercel](https://vercel.com) → Deploy
3. Set env var: `VITE_API_URL=https://your-backend.onrender.com/api`

### Backend → Render
1. Push the `backend/` folder to GitHub
2. Create a new **Web Service** on [Render](https://render.com)
3. Build command: `npm install`
4. Start command: `node src/index.js`
5. Environment variable: `ALLOWED_ORIGIN=https://your-frontend.vercel.app`

---

## 🗃️ Adding New Schemes

Edit `backend/src/data/schemes.json` — each scheme follows this structure:

```json
{
  "id": "unique-id",
  "name": "Scheme Name",
  "description": "Short description",
  "eligibility": {
    "minAge": 18,
    "maxAge": 65,
    "maxIncome": 300000,
    "categories": ["farmer", "general"],
    "states": []
  },
  "benefit": "What the user gets",
  "applyLink": "https://official-url.gov.in",
  "ministry": "Ministry Name",
  "tags": ["tag1", "tag2"]
}
```

The rule engine picks up new rules automatically — no code changes needed.

---

## 🔮 Future Improvements

- [ ] **PDF Upload** — drag-and-drop a scheme PDF → auto-extract eligibility rules via LLM
- [ ] **AI Chat** — "Am I eligible for scholarships?" conversational interface
- [ ] **Multi-language** — English + Hindi + Kannada
- [ ] **PostgreSQL** — migrate from JSON to a real database for admin CRUD
- [ ] **User Accounts** — save profile, get notified when new matching schemes are added
- [ ] **Scheme scraper** — auto-sync with scholarships.gov.in

---

## 📄 License

MIT — free to use, modify, and deploy.

---

*Built with ❤️ — SchemeSnap makes government benefits accessible to everyone.*
