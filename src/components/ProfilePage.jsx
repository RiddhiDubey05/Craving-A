import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, MapPin } from 'lucide-react';

const STATES = {
  Maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'],
  Karnataka: ['Bengaluru', 'Mysuru'],
  Telangana: ['Hyderabad', 'Warangal'],
  'New Delhi': ['New Delhi'],
  'Tamil Nadu': ['Chennai', 'Coimbatore'],
  'West Bengal': ['Kolkata', 'Howrah'],
  Rajasthan: ['Jaipur', 'Udaipur'],
  Gujarat: ['Ahmedabad', 'Surat'],
  Punjab: ['Chandigarh', 'Amritsar'],
  'Uttar Pradesh': ['Lucknow', 'Noida']
};

export default function ProfilePage({ onClose, onSaveLocation, currentCity, currentState }) {
  const [state, setState] = useState(currentState || 'Maharashtra');
  const [city, setCity] = useState(currentCity || '');
  const [error, setError] = useState('');
  const cities = STATES[state] || [];

  const handleSave = () => {
    if (!city) {
      setError('Choose a city to continue.');
      return;
    }
    onSaveLocation({ state, city });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(24, 20, 17, 0.58)', backdropFilter: 'blur(8px)', zIndex: 5000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <motion.div initial={{ scale: 0.96, y: 18 }} animate={{ scale: 1, y: 0 }} style={{ background: '#FFFDF9', borderRadius: '18px', width: '100%', maxWidth: '440px', padding: '32px', position: 'relative', boxShadow: '0 25px 70px rgba(0,0,0,0.25)' }}>
        <button onClick={onClose} aria-label="Close location picker" style={{ position: 'absolute', top: '18px', right: '18px', background: 'transparent', border: 'none', cursor: 'pointer', color: '#81766D' }}><X size={22} /></button>
        <div style={{ color: '#C85A32', marginBottom: '12px' }}><MapPin size={24} /></div>
        <p style={{ margin: 0, color: '#A06A52', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase' }}>CravingAI India</p>
        <h2 style={{ margin: '8px 0 8px', fontSize: '1.8rem', color: '#29231F' }}>Where are you eating?</h2>
        <p style={{ margin: '0 0 24px', color: '#756B64', lineHeight: 1.5 }}>Choose a city and we will show you the restaurants people love there. No location access needed.</p>
        <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 800, color: '#544B45', marginBottom: '7px' }}>State</label>
        <select value={state} onChange={(e) => { setState(e.target.value); setCity(''); setError(''); }} style={{ width: '100%', padding: '13px 14px', borderRadius: '10px', border: '1px solid #E2D8CF', background: '#FFF', color: '#29231F', marginBottom: '16px', fontSize: '0.95rem' }}>{Object.keys(STATES).map((item) => <option key={item} value={item}>{item}</option>)}</select>
        <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 800, color: '#544B45', marginBottom: '7px' }}>City</label>
        <select value={city} onChange={(e) => { setCity(e.target.value); setError(''); }} style={{ width: '100%', padding: '13px 14px', borderRadius: '10px', border: '1px solid #E2D8CF', background: '#FFF', color: '#29231F', marginBottom: '10px', fontSize: '0.95rem' }}><option value="">Select a city</option>{cities.map((item) => <option key={item} value={item}>{item}</option>)}</select>
        {error && <p style={{ color: '#B74332', fontSize: '0.85rem', margin: '0 0 12px' }}>{error}</p>}
        <button onClick={handleSave} style={{ width: '100%', padding: '14px', borderRadius: '10px', border: 'none', background: '#29231F', color: '#FFF', fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer', marginTop: '8px' }}>Explore restaurants</button>
      </motion.div>
    </motion.div>
  );
}
