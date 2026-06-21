import { useState, useEffect } from 'react';
import { useLenis } from './hooks/useLenis';
import Loader from './components/Loader/Loader';
import Navigation from './components/Navigation/Navigation';
import Hero from './components/Hero/Hero';
import Philosophy from './components/Philosophy/Philosophy';
import SignatureCoffee from './components/SignatureCoffee/SignatureCoffee';
import LoungeGallery from './components/LoungeGallery/LoungeGallery';
import JazzSessions from './components/JazzSessions/JazzSessions';
import CoffeeMenu from './components/CoffeeMenu/CoffeeMenu';
import PrivateRooms from './components/PrivateRooms/PrivateRooms';
import CoffeeLab from './components/CoffeeLab/CoffeeLab';
import Reservations from './components/Reservations/Reservations';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Cursor from './components/Cursor/Cursor';
import SmokeParticles from './components/SmokeParticles/SmokeParticles';

function App() {
  const [loading, setLoading] = useState(true);

  useLenis();

  useEffect(() => {
    if (!loading) {
      document.body.style.overflow = 'auto';
    }
  }, [loading]);

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  return (
    <div className="the-noir" data-barba="wrapper">
      {loading && <Loader onComplete={handleLoadingComplete} />}
      <Cursor />
      <SmokeParticles density={25} color="brass" scrollReactive />
      <Navigation />
      <main data-barba="container">
        <Hero />
        <Philosophy />
        <SignatureCoffee />
        <LoungeGallery />
        <JazzSessions />
        <CoffeeMenu />
        <PrivateRooms />
        <CoffeeLab />
        <Reservations />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
