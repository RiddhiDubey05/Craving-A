# CravingAI

CravingAI is a city-first food discovery app for India. It helps people find dishes, compare restaurant options, filter by diet and budget, save favourites, and explore a city through a map.

The current product starts with Hyderabad and is designed so more Indian cities can be added without changing the UI architecture.

## What Works

- India-only state and city selection
- Dish-first Food Finder with rule-based natural-language matching
- Veg, non-veg, mood, budget, rating, cafe, and saved filters
- Curated restaurant cards with Swiggy and Zomato search links
- Leaflet/OpenStreetMap restaurant map
- Google Places restaurant ratings through the FastAPI service when configured
- Saved dishes and restaurants stored locally in the browser
- Culture discovery cards with city-aware content
- Clear fallback states when live provider data is unavailable

## Architecture

```text
src/
  components/   UI sections and feature components
  data/         curated city and dish seed data
  services/     frontend API clients and fallback handling
  utils/        small shared helpers
  App.jsx       route and global state entry point
  index.css     global styles and responsive rules

backend/
  main.py       FastAPI application
  requirements.txt
  .env.example
```

The frontend is React + Vite. The backend is a small FastAPI service that proxies Google Places requests without exposing the provider key in browser code. The app remains usable with curated seed data when the backend or provider is unavailable.

## Local Setup

Install frontend dependencies:

```bash
npm install
```

Start the backend:

```bash
python -m pip install -r backend/requirements.txt
python -m uvicorn backend.main:app --port 8000 --reload
```

Create `.env.local` from `.env.example` if the backend is not running on the default URL:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Start the frontend in a second terminal:

```bash
npm run dev
```

## Backend Environment

Set these variables on the backend host, never in the React app:

```env
GOOGLE_PLACES_API_KEY=your_restricted_server_key
FRONTEND_ORIGINS=http://localhost:3000,http://localhost:5173,https://your-vercel-domain.vercel.app
```

The live restaurant endpoint is:

```text
GET /api/restaurants?city=Hyderabad
GET /health
```

If `GOOGLE_PLACES_API_KEY` is missing, `/api/restaurants` returns a clear configuration error and the frontend shows curated guide data instead of inventing live ratings.

## Verification

```bash
npm run build
python -m compileall -q backend
```

## Product Direction

The next backend-backed features are verified dish menus, opening hours, community submissions with moderation, and group food polls. Until those services exist, the UI labels seed data and coming-soon areas explicitly.
