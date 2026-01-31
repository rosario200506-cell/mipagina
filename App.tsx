
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import SpecialOffer from './components/SpecialOffer';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';
import Assistant from './components/Assistant';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <Header isScrolled={scrolled} />
      <main className="flex-grow">
        <Hero />
        <Benefits />
        <SpecialOffer />
        <SocialProof />
      </main>
      <Footer />
      <Assistant />
      
      {/* Floating Urgency Bar for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-red-700 text-white md:hidden flex justify-between items-center shadow-2xl border-t border-red-600">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider">¡Quedan pocas!</p>
          <p className="text-lg font-extrabold">-50% OFF</p>
        </div>
        <button 
          onClick={() => document.getElementById('offer-section')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-white text-red-700 font-bold py-2 px-6 rounded-full shadow-lg hover:bg-gray-100 active:scale-95 transition-all"
        >
          COMPRAR YA
        </button>
      </div>
    </div>
  );
};

export default App;
