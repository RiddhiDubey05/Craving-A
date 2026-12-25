import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays, ExternalLink, MapPinned, ShieldCheck, Star, X } from 'lucide-react';
import { getDishesForCity } from '../data/dishes';

const highlights = [
  { key: 'gems', icon: MapPinned, eyebrow: 'Local finds', title: 'Hidden Gems of Hyderabad', text: 'Family-run kitchens, street-food counters, and neighbourhood favourites worth the detour.', action: 'Browse local finds', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&q=85', badge: 'Neighbourhood favourites' },
  { key: 'seasonal', icon: CalendarDays, eyebrow: 'Seasonal radar', title: 'What is good right now', text: 'Track food moments such as haleem trails, monsoon chai, and mango-season desserts.', action: 'See seasonal picks', image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=1200&q=85', badge: 'Updated by season' },
  { key: 'trust', icon: ShieldCheck, eyebrow: 'Trust layer', title: 'Clear, honest recommendations', text: 'Verified provider data, community submissions, and seed guides are visibly distinguished.', action: 'How data works' },
];

const orderUrl = (dish) => `https://www.swiggy.com/search?query=${encodeURIComponent(`${dish.name} ${dish.restaurant} Hyderabad`)}`;
const mapsUrl = (dish) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${dish.restaurant} ${dish.neighborhood} Hyderabad`)}`;

function getSeasonalPicks() {
  const month = new Date().getMonth() + 1;
  const dishes = getDishesForCity('Hyderabad');
  if (month >= 3 && month <= 5) return { season: 'Summer guide', description: 'Lighter plates, cool drinks, and mango-led desserts for Hyderabad heat.', items: dishes.filter((dish) => ['sweet', 'healthy', 'chai'].some((tag) => dish.tags.includes(tag))).slice(0, 4) };
  if (month >= 6 && month <= 9) return { season: 'Monsoon guide', description: 'Warm chai, spicy comfort food, and slow-cooked dishes for rainy evenings.', items: dishes.filter((dish) => ['spicy', 'comfort', 'chai'].some((tag) => dish.tags.includes(tag))).slice(0, 4) };
  if (month >= 10 && month <= 11) return { season: 'Festival guide', description: 'Celebration-ready sweets and generous plates for the festive season.', items: dishes.filter((dish) => ['sweet', 'biryani', 'comfort'].some((tag) => dish.tags.includes(tag))).slice(0, 4) };
  return { season: 'Winter guide', description: 'Warm chai, desserts, and richer comfort food for cooler evenings.', items: dishes.filter((dish) => ['sweet', 'comfort', 'chai'].some((tag) => dish.tags.includes(tag))).slice(0, 4) };
}

export default function DiscoveryHighlights() {
  const [activePanel, setActivePanel] = useState(null);
  const seasonal = useMemo(() => getSeasonalPicks(), []);
  const hiddenGems = useMemo(() => getDishesForCity('Hyderabad').filter((dish) => !['Paradise', 'Shah Ghouse', 'Chutneys'].includes(dish.restaurant)).slice(0, 5), []);

  return (
    <section style={{ padding: '72px 5%', background: '#29231F' }}>
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        <p style={{ color: '#FFC857', fontWeight: 900, letterSpacing: '0.12em', textTransform: 'uppercase', fontSize: '0.78rem', margin: 0 }}>More than a list</p>
        <h2 style={{ color: '#FFF9F3', margin: '10px 0 28px', fontSize: 'clamp(2rem, 4vw, 3.2rem)', letterSpacing: '-0.04em' }}>Build a better food decision.</h2>
        <div className="discovery-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '14px' }}>
          {highlights.map(({ key, icon: Icon, eyebrow, title, text, action, image, badge }) => <article key={key} className={image ? 'discovery-feature-card' : 'discovery-trust-card'} style={{ border: image ? '0' : '1px solid rgba(255,255,255,.16)', borderRadius: '14px', padding: image ? '26px' : '22px', background: image ? '#5B3427' : 'rgba(255,255,255,.06)', minHeight: image ? '286px' : '230px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
            {image && <><img src={image} alt="" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} /><div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(25,14,9,.05) 22%, rgba(25,14,9,.84) 100%)' }} /></>}
            <div style={{ position: 'relative', zIndex: 1 }}>{image && <span style={{ display: 'inline-flex', width: 'fit-content', color: '#29231F', background: '#FFC857', borderRadius: '999px', padding: '7px 10px', fontSize: '0.72rem', fontWeight: 900, marginBottom: '34px' }}>{badge}</span>}<Icon color="#FFC857" size={22} /><p style={{ color: '#D8B98F', fontSize: '0.72rem', fontWeight: 900, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '14px 0 8px' }}>{eyebrow}</p><h3 style={{ color: '#FFF', margin: 0, fontSize: image ? '1.55rem' : '1.2rem', maxWidth: image ? '360px' : 'none' }}>{title}</h3><p style={{ color: image ? '#F1E5DA' : '#C9BFB6', lineHeight: 1.6, fontSize: '0.9rem', maxWidth: image ? '430px' : 'none' }}>{text}</p><button type="button" onClick={() => setActivePanel(key)} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', width: 'fit-content', border: '1px solid rgba(255,255,255,.3)', background: image ? '#FFF9F3' : 'transparent', padding: '10px 13px', borderRadius: '8px', color: image ? '#29231F' : '#FFC857', fontWeight: 900, cursor: 'pointer' }}>{action} <ArrowUpRight size={15} /></button></div>
          </article>)}
        </div>
      </div>

      <AnimatePresence>
        {activePanel && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActivePanel(null)} role="presentation" style={{ position: 'fixed', inset: 0, zIndex: 2000, background: 'rgba(20,14,10,.72)', backdropFilter: 'blur(8px)', padding: '5vw', display: 'grid', placeItems: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="discovery-panel-title" style={{ width: 'min(760px, 100%)', maxHeight: '85vh', overflowY: 'auto', borderRadius: '16px', background: '#FFF9F3', padding: '26px', color: '#29231F', boxShadow: '0 28px 80px rgba(0,0,0,.35)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '14px', alignItems: 'flex-start' }}><div><p style={{ margin: 0, color: '#B65C3B', fontWeight: 900, fontSize: '0.74rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{activePanel === 'gems' ? 'Local finds' : activePanel === 'seasonal' ? 'Seasonal radar' : 'Trust layer'}</p><h2 id="discovery-panel-title" style={{ margin: '8px 0 0', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}>{activePanel === 'gems' ? 'Hidden Gems of Hyderabad' : activePanel === 'seasonal' ? seasonal.season : 'How CravingAI labels information'}</h2></div><button type="button" onClick={() => setActivePanel(null)} aria-label="Close details" style={{ border: 0, background: '#F1E7DE', color: '#29231F', width: '36px', height: '36px', borderRadius: '50%', display: 'grid', placeItems: 'center', cursor: 'pointer' }}><X size={18} /></button></div>

            {activePanel === 'gems' && <><p style={{ color: '#756B64', margin: '14px 0 18px' }}>Guide picks are clearly marked as curated until verified restaurant and menu data is connected.</p><div style={{ display: 'grid', gap: '10px' }}>{hiddenGems.map((dish) => <div key={dish.id} style={{ display: 'flex', justifyContent: 'space-between', gap: '14px', alignItems: 'center', border: '1px solid #E8DED4', borderRadius: '10px', padding: '12px' }}><div><strong>{dish.name}</strong><p style={{ margin: '4px 0 0', color: '#756B64', fontSize: '0.82rem' }}>{dish.restaurant} · {dish.neighborhood} · ₹{dish.price}</p></div><div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ color: '#3F7439', fontWeight: 900, fontSize: '0.82rem' }}><Star size={12} fill="currentColor" /> {dish.rating}</span><a href={mapsUrl(dish)} target="_blank" rel="noopener noreferrer" aria-label={`View ${dish.restaurant} on Google Maps`} style={{ color: '#C85A32' }}><MapPinned size={16} /></a><a href={orderUrl(dish)} target="_blank" rel="noopener noreferrer" aria-label={`Order ${dish.name}`} style={{ color: '#C85A32' }}><ExternalLink size={16} /></a></div></div>)}</div></>}

            {activePanel === 'seasonal' && <><p style={{ color: '#756B64', margin: '14px 0 18px' }}>{seasonal.description}</p><div style={{ display: 'grid', gap: '10px' }}>{seasonal.items.map((dish) => <div key={dish.id} style={{ display: 'flex', justifyContent: 'space-between', gap: '14px', alignItems: 'center', border: '1px solid #E8DED4', borderRadius: '10px', padding: '12px' }}><div><strong>{dish.name}</strong><p style={{ margin: '4px 0 0', color: '#756B64', fontSize: '0.82rem' }}>{dish.restaurant} · {dish.neighborhood} · ₹{dish.price}</p></div><a href={mapsUrl(dish)} target="_blank" rel="noopener noreferrer" aria-label={`View ${dish.restaurant} on Google Maps`} style={{ color: '#C85A32' }}><MapPinned size={16} /></a></div>)}</div></>}

            {activePanel === 'trust' && <><p style={{ color: '#756B64', margin: '14px 0 18px' }}>CravingAI separates useful guide content from provider-backed facts so users know what they can rely on.</p><div style={{ display: 'grid', gap: '10px' }}>{[['Verified provider data', 'Live ratings, review counts, addresses, and coordinates returned by the connected provider.'], ['Curated guide', 'Seed listings used when the provider is unavailable. They are not presented as live facts.'], ['Approximate location', 'A map pin is marked approximate when an exact verified coordinate is unavailable.'], ['Community submissions', 'Future user-submitted content will require moderation before publication.']].map(([label, description]) => <div key={label} style={{ borderLeft: '3px solid #C85A32', padding: '8px 12px', background: '#FFFDF9' }}><strong>{label}</strong><p style={{ margin: '4px 0 0', color: '#756B64', fontSize: '0.86rem', lineHeight: 1.5 }}>{description}</p></div>)}</div></>}
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </section>
  );
}
