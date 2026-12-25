import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import HomePage from './components/HomePage';
import ProfilePage from './components/ProfilePage';
import './index.css';

export default function App() {
  const savedCity = localStorage.getItem('userCity') || '';
  const savedState = localStorage.getItem('userState') || '';
  const [userCity, setUserCity] = useState(savedCity);
  const [userState, setUserState] = useState(savedState);
  const [isLocationOpen, setIsLocationOpen] = useState(!savedCity || !savedState);

  const handleSaveLocation = ({ state, city }) => {
    setUserState(state);
    setUserCity(city);
    localStorage.setItem('userState', state);
    localStorage.setItem('userCity', city);
    setIsLocationOpen(false);
  };

  return (
    <>
      <HomePage userCity={userCity} userState={userState} onOpenLocation={() => setIsLocationOpen(true)} />

      <AnimatePresence>
        {isLocationOpen && <ProfilePage key="location" currentCity={userCity} currentState={userState} onClose={() => userCity && setIsLocationOpen(false)} onSaveLocation={handleSaveLocation} />}
      </AnimatePresence>
    </>
  );
}
