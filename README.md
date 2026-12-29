# 🍽️ CravingAI

**Discover food by your cravings, not just restaurant names.**
<img width="1892" height="918" alt="Screenshot (1047)" src="https://github.com/user-attachments/assets/5a197fc4-14d3-443c-b637-d2924d4910d4" />
<img width="1920" height="914" alt="Screenshot (1048)" src="https://github.com/user-attachments/assets/b3a39781-0275-491c-90c3-531a49df1e8e" />
<img width="1920" height="916" alt="Screenshot (1051)" src="https://github.com/user-attachments/assets/4959df54-6dbc-4f77-91fc-2971b0794155" />



CravingAI is a city-first food discovery platform for India that helps users explore dishes, discover restaurants, and find food based on their preferences. Currently focused on Hyderabad, the platform is designed to expand to other Indian cities.

## ✨ Key Features

- Dish-first food discovery with natural-language search.
- Filters for vegetarian, non-vegetarian, mood, budget and ratings.
- Restaurant discovery with interactive maps.
- Google Places ratings when configured.
- Direct Swiggy and Zomato search links.
- Save favourite dishes and restaurants.
- City-based food and culture exploration.
- Curated fallback data when live services are unavailable.

## 🛠️ Tech Stack

- **Frontend:** React.js, Vite, JavaScript, CSS
- **Backend:** Python, FastAPI
- **Maps:** Leaflet, OpenStreetMap
- **Restaurant Data:** Google Places API
- **Storage:** Browser Local Storage

## 🚀 Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/RiddhiDubey05/Craving-A.git
cd Craving-A
```

**2. Install dependencies**

```bash
npm install
python -m pip install -r backend/requirements.txt
```

**3. Start the backend**

```bash
python -m uvicorn backend.main:app --port 8000 --reload
```

**4. Start the frontend** (in another terminal)

```bash
npm run dev
```

For live restaurant data, configure `GOOGLE_PLACES_API_KEY` in the backend environment. Never expose API keys in frontend code.

## 🔮 Future Scope

- Verified restaurant menus and opening hours.
- Community food recommendations.
- Group food polls.
- Expansion to more Indian cities.

## 👩‍💻 Developer

**Riddhi Dubey**

[GitHub](https://github.com/RiddhiDubey05)

[Repository](https://github.com/RiddhiDubey05/Craving-A)

---

*CravingAI — Every great food discovery starts with a craving.* 🍜

**visit:https://craving-ai-xfy2.vercel.app/**
