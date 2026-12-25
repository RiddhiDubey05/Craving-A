import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Search, Sparkles, Star } from 'lucide-react';
import { getDishReason, getDishesForCity } from '../data/dishes';

const BUDGETS = [null, 100, 200, 300, 500];
const MOODS = ['Spicy', 'Sweet', 'Comfort food', 'Healthy', 'Street food', 'Late-night'];
const INTENT_TAGS = {
  spicy: ['spicy', 'hot', 'masala'],
  sweet: ['sweet', 'dessert', 'desserts', 'cake', 'chocolate'],
  comfort: ['comfort', 'comfort food'],
  healthy: ['healthy', 'light'],
  street: ['street', 'street food'],
  biryani: ['biryani'],
  haleem: ['haleem'],
  mandi: ['mandi'],
  dosa: ['dosa'],
  momos: ['momo', 'momos'],
};

const getSavedDishes = () => {
  try {
    return JSON.parse(localStorage.getItem('cravingai:savedDishes') || '[]');
  } catch {
    return [];
  }
};

const getMatches = (query, diet, budget, city) => {
  const normalized = query.toLowerCase();
  const dishes = getDishesForCity(city);
  const requestedTags = Object.entries(INTENT_TAGS)
    .filter(([, aliases]) => aliases.some((alias) => normalized.includes(alias)))
    .map(([tag]) => tag);
  return dishes
    .filter((dish) => diet === 'all' || dish.diet === diet)
    .filter((dish) => !budget || dish.price <= budget)
    .filter((dish) => !requestedTags.length || requestedTags.some((tag) => dish.tags.includes(tag)))
    .map((dish) => ({ dish, score: dish.tags.reduce((score, tag) => score + (normalized.includes(tag) ? 3 : 0), 0) + (normalized.includes(dish.name.toLowerCase()) ? 5 : 0) + dish.rating }))
    .sort((a, b) => b.score - a.score)
    .map(({ dish }) => dish);
};

export default function FoodFinder({ userCity }) {
  const [query, setQuery] = useState('');
  const [diet, setDiet] = useState('all');
  const [budget, setBudget] = useState(null);
  const [saved, setSaved] = useState(getSavedDishes);

  const results = useMemo(() => getMatches(query, diet, budget, userCity), [budget, diet, query, userCity]);
  const visible = query.trim() || budget || diet !== 'all' ? results.slice(0, 6) : [];

  const toggleSaved = (id) => {
    const next = saved.includes(id) ? saved.filter((savedId) => savedId !== id) : [...saved, id];
    setSaved(next);
    localStorage.setItem('cravingai:savedDishes', JSON.stringify(next));
  };

  const applyMood = (mood) => setQuery(mood.toLowerCase().replace(' food', ''));

  return (
    <section style={{ padding: '36px 5% 76px', background: 'rgba(255,249,243,.72)', backdropFilter: 'blur(2px)' }}>
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px', color: '#B65C3B', fontWeight: 900, letterSpacing: '0.12em', textTransform: 'uppercase', fontSize: '0.78rem' }}><Sparkles size={15} /> Food Finder</div>
        <h2 style={{ color: '#29231F', fontSize: 'clamp(2rem, 4vw, 3.5rem)', margin: '10px 0 8px', letterSpacing: '-0.04em' }}>Tell us what you’re craving.</h2>
        <p style={{ color: '#756B64', maxWidth: '620px', margin: 0, fontSize: '1.05rem' }}>Describe a dish, mood, diet, or budget. CravingAI matches the city guide and explains why each result fits.</p>

        <div style={{ marginTop: '24px', background: '#29231F', borderRadius: '18px', padding: '14px', boxShadow: '0 18px 40px rgba(74,44,24,.12)' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <Search color="#FFC857" size={20} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try: spicy biryani under ₹300" aria-label="Describe what you want to eat" style={{ flex: 1, minWidth: 0, border: 0, outline: 0, background: 'transparent', color: '#FFF', fontSize: '1.05rem' }} />
            <span style={{ color: '#BFB3A9', fontSize: '0.78rem' }}>Hyderabad</span>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', marginTop: '14px' }}>
            <span style={{ color: '#BFB3A9', fontSize: '0.78rem', fontWeight: 800 }}>Budget</span>
            {BUDGETS.map((value) => <button type="button" key={value || 'any'} onClick={() => setBudget(value)} style={{ border: budget === value ? '1px solid #FFC857' : '1px solid #5B514B', background: budget === value ? '#FFC857' : 'transparent', color: budget === value ? '#29231F' : '#FFF', borderRadius: '999px', padding: '7px 11px', cursor: 'pointer', fontWeight: 800, fontSize: '0.78rem' }}>{value ? `Under ₹${value}` : 'Any price'}</button>)}
            <select value={diet} onChange={(event) => setDiet(event.target.value)} aria-label="Diet preference" style={{ marginLeft: 'auto', border: '1px solid #5B514B', background: '#29231F', color: '#FFF', borderRadius: '999px', padding: '7px 11px', fontWeight: 800 }}><option value="all">All diets</option><option value="veg">Veg</option><option value="non-veg">Non-veg</option></select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '9px', flexWrap: 'wrap', margin: '16px 0 0' }}>
          {MOODS.map((mood) => <button type="button" key={mood} onClick={() => applyMood(mood)} style={{ border: '1px solid #E8DED4', background: '#FFFDF9', color: '#756B64', borderRadius: '999px', padding: '8px 12px', cursor: 'pointer', fontWeight: 800, fontSize: '0.8rem' }}>{mood}</button>)}
        </div>

        {visible.length > 0 && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '14px', marginTop: '26px' }}>
          {visible.map((dish, index) => <motion.article key={dish.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }} style={{ background: '#FFFDF9', border: '1px solid #E8DED4', borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
            <img src={dish.image} alt={dish.name} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=85'; }} style={{ width: '100%', height: '145px', objectFit: 'cover', display: 'block' }} />
            <button type="button" aria-label={`${saved.includes(dish.id) ? 'Remove' : 'Save'} ${dish.name}`} onClick={() => toggleSaved(dish.id)} style={{ position: 'absolute', top: '10px', right: '10px', width: '34px', height: '34px', border: 0, borderRadius: '50%', background: '#FFFDF9', color: saved.includes(dish.id) ? '#D32F2F' : '#756B64', display: 'grid', placeItems: 'center', cursor: 'pointer' }}><Heart size={16} fill={saved.includes(dish.id) ? 'currentColor' : 'none'} /></button>
            <div style={{ padding: '14px' }}><div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}><div><h3 style={{ color: '#29231F', fontSize: '1.05rem', margin: 0 }}>{dish.name}</h3><p style={{ color: '#756B64', fontSize: '0.82rem', margin: '5px 0 0' }}>{dish.restaurant} · {dish.neighborhood}</p></div><span style={{ color: '#3F7439', fontWeight: 900, fontSize: '0.82rem', whiteSpace: 'nowrap' }}><Star size={12} fill="currentColor" /> {dish.rating}</span></div><div style={{ display: 'flex', justifyContent: 'space-between', color: '#756B64', fontSize: '0.82rem', marginTop: '12px' }}><span>₹{dish.price}</span><span>{getDishReason(dish, query, budget)}</span></div></div>
          </motion.article>)}
        </div>}
        {visible.length === 0 && <div style={{ marginTop: '20px', color: '#8A7C72', fontSize: '0.82rem' }}>Seed guide data is clearly labeled until verified restaurant and menu APIs are connected.</div>}
        <div style={{ marginTop: '14px', display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#8A7C72', fontSize: '0.75rem' }}><ArrowRight size={13} /> Prices and ratings are guide data in this fallback mode, not live claims.</div>
      </div>
    </section>
  );
}
