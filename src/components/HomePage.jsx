import Header from './Header';
import ThematicHero from './ThematicHero';
import TrendingFoods from './TrendingFoods';
import CityRestaurantMap from './CityRestaurantMap';
import CuisineCategories from './CuisineCategories';
import FoodFinder from './FoodFinder';
import DiscoveryHighlights from './DiscoveryHighlights';
import AmbientBackdrop from './AmbientBackdrop';
import Footer from './Footer';

export default function HomePage({ userCity, userState, onOpenLocation }) {
  return (
    <div className="home-shell" style={{ width: '100vw', minHeight: '100vh', overflowX: 'hidden' }}>
      <AmbientBackdrop />
      <Header currentCity={userCity} onOpenProfile={onOpenLocation} />
      <main>
        <ThematicHero userCity={userCity} userState={userState} onOpenLocation={onOpenLocation} />
        <FoodFinder userCity={userCity} />
        <section id="restaurants" style={{ padding: '72px 5% 40px', background: 'rgba(247,242,236,.72)', backdropFilter: 'blur(2px)' }}>
          <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
            <p style={{ color: '#B65C3B', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '10px' }}>Curated for your city</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#29231F', margin: 0, letterSpacing: '-0.03em' }}>Best restaurants in {userCity || 'India'}</h2>
            <p style={{ color: '#756B64', fontSize: '1.05rem', margin: '12px 0 0' }}>A focused shortlist of places worth making plans for.</p>
          </div>
        </section>
        <TrendingFoods userCity={userCity} userState={userState} />
        <CityRestaurantMap userCity={userCity} />
        <DiscoveryHighlights />
        <CuisineCategories userCity={userCity} userCountry="India" />
      </main>
      <Footer />
    </div>
  );
}
