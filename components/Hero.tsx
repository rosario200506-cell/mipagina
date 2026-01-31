
import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ h: 23, m: 59, s: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNum = (n: number) => n.toString().padStart(2, '0');

  return (
    <section className="relative min-h-screen flex items-center pt-20 holiday-gradient overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/20 blur-[120px] rounded-full -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-500/10 blur-[100px] rounded-full -ml-40 -mb-40"></div>

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="text-white space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 bg-red-600/30 border border-red-500/50 px-4 py-2 rounded-full text-sm font-bold text-red-100 uppercase tracking-widest">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span>Liquidación de Stock: Solo 12 Unidades</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            ¡Última Oportunidad!<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-yellow-500">
              50% DE DESCUENTO
            </span><br />
            en Freidoras de Aire
          </h1>

          <p className="text-xl text-gray-300 max-w-xl leading-relaxed">
            Regala salud y momentos inolvidables esta Navidad. Nuestra freidora más premiada ahora al precio más bajo de su historia. 
            <span className="font-bold text-white"> Exclusivo para clientes habituales Marca X.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button 
              onClick={() => document.getElementById('offer-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-10 py-5 bg-red-600 hover:bg-red-700 text-white font-black text-xl rounded-xl shadow-[0_10px_40px_rgba(220,38,38,0.4)] transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center group"
            >
              ¡QUIERO MI OFERTA!
              <i className="fa-solid fa-arrow-right ml-3 group-hover:translate-x-1 transition-transform"></i>
            </button>
            
            <div className="flex items-center space-x-4 bg-white/5 p-4 rounded-xl border border-white/10">
              <div className="text-center">
                <p className="text-2xl font-black">{formatNum(timeLeft.h)}</p>
                <p className="text-[10px] uppercase font-bold text-gray-400">Horas</p>
              </div>
              <div className="text-2xl font-black text-red-500">:</div>
              <div className="text-center">
                <p className="text-2xl font-black">{formatNum(timeLeft.m)}</p>
                <p className="text-[10px] uppercase font-bold text-gray-400">Min</p>
              </div>
              <div className="text-2xl font-black text-red-500">:</div>
              <div className="text-center">
                <p className="text-2xl font-black">{formatNum(timeLeft.s)}</p>
                <p className="text-[10px] uppercase font-bold text-gray-400">Seg</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-6 pt-4 text-gray-400">
            <div className="flex items-center"><i className="fa-solid fa-shield-check text-green-500 mr-2"></i> Garantía 2 Años</div>
            <div className="flex items-center"><i className="fa-solid fa-truck-fast text-blue-500 mr-2"></i> Envío Gratis hoy</div>
          </div>
        </div>

        <div className="relative lg:block flex justify-center">
          <div className="absolute inset-0 bg-gradient-to-t from-red-600/40 to-transparent rounded-full blur-[100px]"></div>
          <img 
            src="https://picsum.photos/seed/airfryer/800/800" 
            alt="Air Fryer Marca X" 
            className="relative z-10 w-full max-w-lg drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform hover:scale-105 transition-transform duration-700 rounded-3xl"
          />
          {/* Badge */}
          <div className="absolute -top-6 -right-6 md:top-10 md:right-0 bg-yellow-500 text-black p-6 rounded-full font-black shadow-2xl flex flex-col items-center justify-center rotate-12 animate-bounce z-20 w-32 h-32 md:w-40 md:h-40 border-4 border-white">
            <span className="text-xs uppercase">Ahorra</span>
            <span className="text-2xl md:text-4xl">$150</span>
            <span className="text-xs uppercase">HOY</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
