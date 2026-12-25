import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';

export default function ThematicHero({ userCity, userState, onOpenLocation }) {
  return (
    <section className="craving-hero" style={{ position: 'relative', minHeight: '88vh', background: 'linear-gradient(180deg, #D32F2F 0%, #8F0710 100%)', display: 'flex', alignItems: 'center', overflow: 'hidden', padding: '110px 5% 80px' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 70% 48%, rgba(255, 193, 91, 0.32), transparent 28%), radial-gradient(circle at 20% 20%, rgba(255,255,255,0.08), transparent 30%)', pointerEvents: 'none' }} />
      <div className="hero-copy" style={{ position: 'relative', zIndex: 2, width: '46%', minWidth: '330px', color: '#FFF' }}>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ margin: '0 0 16px', color: '#FFD166', fontSize: '0.78rem', fontWeight: 900, letterSpacing: '0.16em', textTransform: 'uppercase' }}>India's food, thoughtfully found</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }} style={{ margin: 0, fontSize: 'clamp(3rem, 6vw, 6.5rem)', lineHeight: 0.94, letterSpacing: '-0.06em', fontWeight: 900 }}>Taste the <span style={{ color: '#FFD166' }}>culture.</span></motion.h1>
        <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }} style={{ maxWidth: '470px', color: 'rgba(255,255,255,0.82)', fontSize: '1.15rem', lineHeight: 1.6, margin: '26px 0' }}>Discover restaurants, regional favourites, and food stories from the city you call home.</motion.p>
        <motion.button initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }} onClick={onOpenLocation} style={{ display: 'inline-flex', alignItems: 'center', gap: '9px', border: '1px solid rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.14)', color: '#FFF', borderRadius: '999px', padding: '12px 16px', cursor: 'pointer', fontWeight: 800, backdropFilter: 'blur(12px)' }}>
          <MapPin size={17} /> {userCity ? `${userCity}, ${userState}` : 'Choose your city'} <ArrowRight size={16} />
        </motion.button>
      </div>

      <motion.div className="hero-food" initial={{ opacity: 0, scale: 0.82, rotate: 5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.2, duration: 1, type: 'spring' }} style={{ position: 'absolute', right: '5%', top: '16%', width: 'min(47vw, 610px)', aspectRatio: '1', zIndex: 1 }}>
        <motion.img src="https://images.unsplash.com/photo-1552611052-33e04de081de?w=1000&q=85" alt="A bowl of noodles" animate={{ y: [0, -13, 0] }} transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%', border: '8px solid rgba(255,255,255,0.9)', boxShadow: '0 35px 80px rgba(55,0,0,0.42)' }} />
        <div style={{ position: 'absolute', inset: '10%', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.25)', transform: 'scale(1.15)', pointerEvents: 'none' }} />
        <motion.div animate={{ y: [0, 10, 0], rotate: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 0.7 }} style={{ position: 'absolute', top: '10%', right: '-4%', background: '#FFD166', color: '#8F0710', padding: '11px 18px', borderRadius: '999px', fontWeight: 900, boxShadow: '0 12px 25px rgba(52,0,0,0.22)' }}>Authentic favourites</motion.div>
      </motion.div>

      <div style={{ position: 'absolute', bottom: -2, left: 0, width: '100%', zIndex: 3 }}>
        <svg viewBox="0 0 1440 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%', height: 'auto' }}><path fill="#F7F2EC" d="M0 112C160 158 288 152 442 105C615 52 707 50 865 105C1017 158 1180 169 1440 87V180H0V112Z" /></svg>
      </div>
    </section>
  );
}
