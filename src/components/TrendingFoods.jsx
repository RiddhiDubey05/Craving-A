import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ExternalLink, SlidersHorizontal, Loader2, Heart } from 'lucide-react';
import { getRestaurantsForCity } from '../data/restaurants';
import { getCityRestaurants } from '../services/restaurantService';

const createSearchUrl = (platform, restaurant) => {
  const query = encodeURIComponent(`${restaurant.name} ${restaurant.cuisine}`);
  return platform === 'Swiggy' ? `https://www.swiggy.com/search?query=${query}` : `https://www.zomato.com/search?q=${query}`;
};

export default function TrendingFoods({ userCity }) {
  const [filter, setFilter] = useState('All');
  const [category, setCategory] = useState('All');
  const [restaurantState, setRestaurantState] = useState(() => ({ key: userCity, items: getRestaurantsForCity(userCity), isLive: false }));
  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cravingai:savedRestaurants') || '[]');
    } catch {
      return [];
    }
  });

  const toggleSaved = (restaurantId) => {
    setSavedIds((current) => {
      const next = current.includes(restaurantId)
        ? current.filter((id) => id !== restaurantId)
        : [...current, restaurantId];
      localStorage.setItem('cravingai:savedRestaurants', JSON.stringify(next));
      return next;
    });
  };

  useEffect(() => {
    let active = true;
    getCityRestaurants(userCity).then((result) => {
      if (!active) return;
      const curated = getRestaurantsForCity(userCity);
      const curatedByName = new Map(curated.map((item) => [item.name.toLowerCase(), item]));
      const enriched = result.items.map((item) => ({
        ...(curatedByName.get(item.name.toLowerCase()) || {}),
        ...item,
        cuisine: item.cuisine || 'Restaurant',
        price: item.price || '₹₹',
        specialty: item.specialty || item.cuisine || 'Worth discovering',
        image: item.image || curatedByName.get(item.name.toLowerCase())?.image || curated[0]?.image,
      }));
      setRestaurantState({ key: userCity, items: enriched.length ? enriched : curated, isLive: result.isLive });
    });
    return () => { active = false; };
  }, [userCity]);

  const loading = restaurantState.key !== userCity;
  const restaurants = useMemo(() => loading ? [] : restaurantState.items, [loading, restaurantState.items]);
  const isLive = !loading && restaurantState.isLive;

  const visibleRestaurants = useMemo(() => {
    const categoryFiltered = restaurants.filter((item) => {
      if (category === 'All') return true;
      const text = `${item.name} ${item.cuisine} ${item.specialty}`.toLowerCase();
      if (category === 'Veg') return /south indian|vegetarian|veg|cafe|bakery|coffee|sweet|dessert/.test(text);
      if (category === 'Non-veg') return /biryani|hyderabadi|mughlai|kebab|tandoor|coastal|chicken|mutton|meat/.test(text);
      if (category === 'Spicy picks') return /indian|hyderabadi|mughlai|rajasthani|bengali|biryani|kebab|tandoor|spice/.test(text);
      if (category === 'Desserts & cafes') return /cafe|bakery|coffee|sweet|dessert|cake|bake/.test(text);
      return true;
    });

    if (filter === '5 stars') return categoryFiltered.filter((item) => Number(item.rating) >= 4.5);
    if (filter === '4 stars') return categoryFiltered.filter((item) => Number(item.rating) >= 3.5 && Number(item.rating) < 4.5);
    if (filter === '3 stars') return categoryFiltered.filter((item) => Number(item.rating) >= 2.5 && Number(item.rating) < 3.5);
    if (filter === '2 stars') return categoryFiltered.filter((item) => Number(item.rating) >= 1.5 && Number(item.rating) < 2.5);
    if (filter === '1 star') return categoryFiltered.filter((item) => Number(item.rating) < 1.5);
    if (filter === 'Saved') return categoryFiltered.filter((item) => savedIds.includes(item.id));
    if (filter === 'Top rated') return categoryFiltered.filter((item) => Number(item.rating) >= 4.0);
    if (filter === 'Budget') return categoryFiltered.filter((item) => item.price.length <= 2);
    if (filter === 'Cafe') return categoryFiltered.filter((item) => item.cuisine.toLowerCase().includes('cafe'));
    return [...categoryFiltered].sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
  }, [category, filter, restaurants, savedIds]);

  return (
    <section style={{ padding: '0 5% 78px', background: 'rgba(247,242,236,.68)', backdropFilter: 'blur(2px)' }}>
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        <div style={{ marginBottom: '26px' }}>
          <p style={{ margin: '0 0 12px', color: '#B65C3B', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Explore by craving</p>
          <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '4px' }}>
            {['All', 'Veg', 'Non-veg', 'Spicy picks', 'Desserts & cafes'].map((item) => <button type="button" key={item} onClick={() => setCategory(item)} style={{ whiteSpace: 'nowrap', border: category === item ? '1px solid #C85A32' : '1px solid #E0D5CA', background: category === item ? '#FFF0E8' : '#FFFDF9', color: category === item ? '#A64524' : '#756B64', borderRadius: '999px', padding: '10px 15px', cursor: 'pointer', fontWeight: 800, fontSize: '0.82rem' }}>{item}</button>)}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#756B64', fontSize: '0.9rem', fontWeight: 800 }}><SlidersHorizontal size={16} /> Refine the list {loading && <Loader2 size={15} />}</div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['All', '5 stars', '4 stars', '3 stars', '2 stars', '1 star', 'Budget', 'Cafe', 'Saved'].map((item) => <button type="button" key={item} onClick={() => setFilter(item)} style={{ border: filter === item ? '1px solid #29231F' : '1px solid #E0D5CA', background: filter === item ? '#29231F' : '#FFFDF9', color: filter === item ? '#FFF' : '#756B64', borderRadius: '999px', padding: '9px 14px', cursor: 'pointer', fontWeight: 800, fontSize: '0.82rem' }}>{item}</button>)}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '18px', flexWrap: 'wrap' }}>
          <p style={{ margin: 0, color: '#756B64', fontSize: '0.86rem' }}>{visibleRestaurants.length} restaurants shown · sorted by rating</p>
          <span style={{ color: isLive ? '#3F7439' : '#8A7C72', fontWeight: 800, fontSize: '0.78rem' }}>{isLive ? 'Live Google ratings' : 'Curated city guide'}</span>
        </div>

        <div className="restaurant-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {visibleRestaurants.map((restaurant, index) => (
            <motion.article key={restaurant.id} className="restaurant-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.06 }} whileHover={{ y: -5 }} style={{ background: '#FFFDF9', border: '1px solid #E8DED4', borderRadius: '14px', overflow: 'hidden', display: 'flex', flexDirection: 'column', minHeight: '390px', boxShadow: '0 10px 30px rgba(74,44,24,0.04)' }}>
              <div style={{ position: 'relative' }}><img src={restaurant.image} alt={restaurant.name} loading="lazy" style={{ width: '100%', height: '190px', objectFit: 'cover', display: 'block' }} /><span style={{ position: 'absolute', left: '14px', bottom: '14px', background: 'rgba(41,35,31,0.82)', color: '#FFF', borderRadius: '999px', padding: '6px 10px', fontSize: '0.74rem', fontWeight: 800 }}>{restaurant.specialty}</span><button type="button" aria-label={`${savedIds.includes(restaurant.id) ? 'Remove' : 'Save'} ${restaurant.name}`} aria-pressed={savedIds.includes(restaurant.id)} onClick={() => toggleSaved(restaurant.id)} style={{ position: 'absolute', top: '12px', right: '12px', width: '38px', height: '38px', border: 'none', borderRadius: '50%', background: 'rgba(255,253,249,0.94)', color: savedIds.includes(restaurant.id) ? '#D32F2F' : '#756B64', cursor: 'pointer', display: 'grid', placeItems: 'center', boxShadow: '0 5px 16px rgba(41,35,31,.15)' }}><Heart size={17} fill={savedIds.includes(restaurant.id) ? 'currentColor' : 'none'} /></button></div>
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'flex-start' }}>
                  <div><h3 style={{ margin: 0, color: '#29231F', fontSize: '1.22rem' }}>{restaurant.name}</h3><p style={{ color: '#756B64', margin: '6px 0 0', fontSize: '0.9rem' }}>{restaurant.cuisine}</p></div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#EFF6EA', color: '#3F7439', borderRadius: '7px', padding: '6px 8px', fontWeight: 800, fontSize: '0.85rem' }}><Star size={14} fill="currentColor" /> {restaurant.rating}</span>
                </div>
                <div style={{ display: 'flex', gap: '12px', color: '#8A7C72', fontSize: '0.85rem', margin: '18px 0 auto' }}><span>{restaurant.price}</span><span>{restaurant.reviewCount ? `${Number(restaurant.reviewCount).toLocaleString()} ratings` : 'Recommended'}</span></div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '20px' }}>
                  <a href={createSearchUrl('Swiggy', restaurant)} target="_blank" rel="noopener noreferrer" style={{ flex: 1, padding: '11px 8px', borderRadius: '8px', background: '#FF7A30', color: '#FFF', textAlign: 'center', textDecoration: 'none', fontWeight: 800, fontSize: '0.82rem' }}>Swiggy</a>
                  <a href={createSearchUrl('Zomato', restaurant)} target="_blank" rel="noopener noreferrer" style={{ flex: 1, padding: '11px 8px', borderRadius: '8px', background: '#FFF', color: '#D93B48', border: '1px solid #E8B9BD', textAlign: 'center', textDecoration: 'none', fontWeight: 800, fontSize: '0.82rem' }}>Zomato</a>
                  <button type="button" title="Open restaurant search" onClick={() => window.open(createSearchUrl('Zomato', restaurant), '_blank', 'noopener,noreferrer')} style={{ width: '40px', border: '1px solid #E8DED4', background: '#FFF', color: '#756B64', borderRadius: '8px', cursor: 'pointer' }}><ExternalLink size={16} /></button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        {visibleRestaurants.length === 0 && <p style={{ color: '#756B64', padding: '40px 0' }}>No restaurants match this filter yet.</p>}
      </div>
    </section>
  );
}
