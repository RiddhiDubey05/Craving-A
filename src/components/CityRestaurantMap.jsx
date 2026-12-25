import { useEffect, useMemo, useState } from 'react';
import { MapPin, Star, ExternalLink, Loader2 } from 'lucide-react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import { getCityRestaurants } from '../services/restaurantService';
import 'leaflet/dist/leaflet.css';

const CITY_CENTERS = {
  Mumbai: [19.076, 72.8777],
  Pune: [18.5204, 73.8567],
  Bengaluru: [12.9716, 77.5946],
  Hyderabad: [17.385, 78.4867],
  'New Delhi': [28.6139, 77.209],
  Chennai: [13.0827, 80.2707],
  Kolkata: [22.5726, 88.3639],
  Jaipur: [26.9124, 75.7873],
  Ahmedabad: [23.0225, 72.5714],
  Lucknow: [26.8467, 80.9462]
};

function RecenterMap({ center }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 12);
  }, [center, map]);
  return null;
}

function markerIcon() {
  return L.divIcon({ className: 'restaurant-map-marker', html: '<div style="width:30px;height:30px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#D32F2F;border:3px solid #FFF;box-shadow:0 4px 12px rgba(90,0,0,.35)"><span style="display:block;width:8px;height:8px;border-radius:50%;background:#FFD166;margin:8px auto"></span></div>', iconSize: [30, 30], iconAnchor: [15, 30] });
}

export default function CityRestaurantMap({ userCity }) {
  const [restaurantState, setRestaurantState] = useState({ key: '', items: [], isLive: false });
  const center = CITY_CENTERS[userCity] || CITY_CENTERS.Mumbai;

  useEffect(() => {
    let active = true;
    getCityRestaurants(userCity).then((result) => {
      if (!active) return;
      setRestaurantState({ key: userCity, items: result.items, isLive: result.isLive });
    });
    return () => { active = false; };
  }, [userCity]);

  const loading = restaurantState.key !== userCity;
  const restaurants = useMemo(() => loading ? [] : restaurantState.items, [loading, restaurantState.items]);
  const isLive = !loading && restaurantState.isLive;

  const mappableRestaurants = useMemo(() => restaurants.map((item, index) => {
    if (Number.isFinite(Number(item.latitude)) && Number.isFinite(Number(item.longitude))) return { ...item, isApproximate: false };
    // Curated fallback pins are intentionally approximate until live Places coordinates are available.
    // A compact ring reads as a city guide; the old single-axis offset created a misleading diagonal.
    const angle = (index / Math.max(restaurants.length, 1)) * Math.PI * 2;
    const radius = 0.018 + (index % 3) * 0.006;
    return { ...item, latitude: center[0] + Math.sin(angle) * radius, longitude: center[1] + Math.cos(angle) * radius * 1.35, isApproximate: true };
  }), [center, restaurants]);

  return (
    <section style={{ padding: '18px 5% 84px', background: 'rgba(247,242,236,.68)', backdropFilter: 'blur(2px)' }}>
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '18px', alignItems: 'flex-end', flexWrap: 'wrap', marginBottom: '20px' }}>
          <div><p style={{ color: '#B65C3B', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.14em', textTransform: 'uppercase', margin: '0 0 8px' }}>City guide</p><h2 style={{ color: '#29231F', margin: 0, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>Restaurants on the map</h2></div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: isLive ? '#3F7439' : '#8A7C72', background: '#FFFDF9', border: '1px solid #E8DED4', borderRadius: '999px', padding: '9px 13px', fontSize: '0.8rem', fontWeight: 800 }}><MapPin size={15} /> {isLive ? 'Live ratings' : 'Curated guide'} · {userCity}</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.45fr) minmax(280px, .75fr)', gap: '18px' }} className="city-map-layout">
          <div style={{ height: '520px', borderRadius: '18px', overflow: 'hidden', border: '1px solid #E3D8CE', boxShadow: '0 18px 45px rgba(74,44,24,.08)', background: '#EDE7E0' }}>
            <MapContainer center={center} zoom={12} style={{ width: '100%', height: '100%' }} scrollWheelZoom={false}>
              <RecenterMap center={center} />
              <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' />
              {mappableRestaurants.map((restaurant) => <Marker key={restaurant.id} position={[Number(restaurant.latitude), Number(restaurant.longitude)]} icon={markerIcon()}><Popup><strong>{restaurant.name}</strong><br />{restaurant.rating ? `★ ${restaurant.rating}${restaurant.reviewCount ? ` (${Number(restaurant.reviewCount).toLocaleString()} ratings)` : ''}` : restaurant.cuisine}<br />{restaurant.address || (restaurant.isApproximate ? 'Approximate city-guide pin' : '')}</Popup></Marker>)}
            </MapContainer>
          </div>
          <div style={{ background: '#FFFDF9', border: '1px solid #E8DED4', borderRadius: '18px', padding: '18px', maxHeight: '520px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#756B64', fontSize: '0.85rem', marginBottom: '12px' }}>{loading && <Loader2 size={15} />} {loading ? 'Finding restaurants...' : `${restaurants.length} restaurants in ${userCity}`}</div>
            {restaurants.map((restaurant) => <div key={restaurant.id} style={{ padding: '15px 0', borderBottom: '1px solid #EEE5DD' }}><div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}><strong style={{ color: '#29231F' }}>{restaurant.name}</strong>{restaurant.rating && <span style={{ display: 'inline-flex', gap: '4px', alignItems: 'center', color: '#3F7439', fontWeight: 800, fontSize: '0.82rem' }}><Star size={13} fill="currentColor" /> {restaurant.rating}</span>}</div><p style={{ margin: '5px 0 9px', color: '#756B64', fontSize: '0.82rem' }}>{restaurant.cuisine || 'Restaurant'}{restaurant.reviewCount ? ` · ${restaurant.reviewCount.toLocaleString()} ratings` : ''}</p>{(restaurant.mapsUrl || restaurant.name) && <a href={restaurant.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${restaurant.name} ${userCity}`)}`} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#C85A32', fontSize: '0.8rem', fontWeight: 800, textDecoration: 'none' }}>View on Google Maps <ExternalLink size={13} /></a>}</div>)}
          </div>
        </div>
        {!isLive && <p style={{ color: '#8A7C72', fontSize: '0.78rem', margin: '12px 0 0' }}>Live ratings and exact pins appear when the secure restaurant service is configured. Curated listings are shown safely in the meantime; pins marked in their popup are approximate.</p>}
      </div>
    </section>
  );
}
