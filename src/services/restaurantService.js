import { getRestaurantsForCity } from '../data/restaurants';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const getCityRestaurants = async (city) => {
  try {
    const response = await fetch(`${API_BASE}/api/restaurants?city=${encodeURIComponent(city)}`);
    if (!response.ok) throw new Error('Live restaurant API unavailable');
    const data = await response.json();
    if (Array.isArray(data) && data.length > 0) return { items: data, isLive: true };
  } catch (error) {
    console.info('Using curated restaurant guide:', error.message);
  }

  return { items: getRestaurantsForCity(city), isLive: false };
};
