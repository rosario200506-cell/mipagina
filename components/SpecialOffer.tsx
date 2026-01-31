
import React from 'react';

const SpecialOffer: React.FC = () => {
  return (
    <section id="ofertas" className="py-24 bg-gray-50 border-y border-gray-200">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-12">Oferta Relámpago de Fin de Año</h2>
        
        <div id="offer-section" className="max-w-5xl mx-auto bg-white rounded-[40px] shadow-2xl overflow-hidden grid lg:grid-cols-12">
          {/* Image Part */}
          <div className="lg:col-span-5 bg-gray-100 p-8 flex items-center justify-center relative">
            <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-black px-4 py-2 rounded-full z-10 animate-pulse">
              QUEDAN 12 UNIDADES
            </div>
            <img src="https://picsum.photos/seed/kitchen/600/600" alt="Pack de Freidora" className="w-full h-auto rounded-3xl" />
          </div>

          {/* Details Part */}
          <div className="lg:col-span-7 p-8 md:p-12 text-left space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-3xl font-extrabold text-gray-900">Freidora AirPlus Pro v2</h3>
                <p className="text-gray-500">Edición Limitada "Fiestas 2024"</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 line-through text-lg">$299.99</p>
                <p className="text-5xl font-black text-red-600 leading-none">$149.99</p>
              </div>
            </div>

            <div className="space-y-4 py-6 border-y border-gray-100">
              <div className="flex items-center space-x-3 text-green-700 font-semibold">
                <i className="fa-solid fa-check-circle"></i>
                <span>Envío Prioritario 24h incluido</span>
              </div>
              <div className="flex items-center space-x-3 text-red-700 font-bold">
                <i className="fa-solid fa-credit-card"></i>
                <span>Beneficio Tarjeta X: 12 Cuotas de $12.50</span>
              </div>
              <div className="flex items-center space-x-3 text-blue-700 font-semibold">
                <i className="fa-solid fa-gift"></i>
                <span>Incluye Set de Accesorios "Master Chef"</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold text-gray-700">
                <span>Estado del Stock</span>
                <span className="text-red-600">88% Vendido</span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div className="w-[88%] h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full animate-progress-glow"></div>
              </div>
            </div>

            <button className="w-full py-6 bg-red-600 hover:bg-red-700 text-white font-black text-2xl rounded-2xl shadow-xl transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center space-x-3">
              <i className="fa-solid fa-cart-shopping"></i>
              <span>AGOTAR STOCK AHORA</span>
            </button>

            <p className="text-center text-gray-400 text-sm italic">
              * Oferta válida hasta agotar las últimas 12 unidades disponibles en bodega.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;
