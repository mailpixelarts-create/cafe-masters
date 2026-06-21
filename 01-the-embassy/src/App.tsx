import { useState, useEffect } from 'react';
import { useLenis } from './hooks/useLenis';
import { useScrollTrigger } from './hooks/useScrollTrigger';
import Loader from './components/Loader/Loader';
import Navigation from './components/Navigation/Navigation';
import Hero from './components/Hero/Hero';
import Manifesto from './components/Manifesto/Manifesto';
import Architecture from './components/Architecture/Architecture';
import CoffeeProgram from './components/CoffeeProgram/CoffeeProgram';
import ReadingRoom from './components/ReadingRoom/ReadingRoom';
import CulturalCalendar from './components/CulturalCalendar/CulturalCalendar';
import SignatureSpaces from './components/SignatureSpaces/SignatureSpaces';
import Gallery from './components/Gallery/Gallery';
import Journal from './components/Journal/Journal';
import Reservation from './components/Reservation/Reservation';
import Footer from './components/Footer/Footer';
import Cursor from './components/Cursor/Cursor';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useLenis();
  useScrollTrigger();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Loader onComplete={() => setIsLoading(false)} isVisible={isLoading} />
      <div className={`app ${isLoading ? 'is-loading' : ''}`}>
        <Cursor />
        <Navigation />
        <main>
          <Hero />
          <Manifesto />
          <Architecture />
          <CoffeeProgram />
          <ReadingRoom />
          <CulturalCalendar />
          <SignatureSpaces />
          <Gallery />
          <Journal />
          <Reservation />
        </main>
        <Footer />
      </div>
    </>
  );
}
