
import React from 'react';

const Benefits: React.FC = () => {
  const productBenefits = [
    {
      icon: "fa-heart-pulse",
      color: "text-red-500 bg-red-50",
      title: "Saludable",
      desc: "Cocina con un 85% menos de grasa. Sabor frito, sin el aceite."
    },
    {
      icon: "fa-bolt",
      color: "text-yellow-500 bg-yellow-50",
      title: "Rapidez Extrema",
      desc: "Hasta 1.5 veces más rápido que un horno convencional."
    },
    {
      icon: "fa-utensils",
      color: "text-blue-500 bg-blue-50",
      title: "Versatilidad 5-en-1",
      desc: "Fríe, hornea, asa, deshidrata y recalienta con un toque."
    }
  ];

  const promoBenefits = [
    {
      icon: "fa-credit-card",
      title: "12 Cuotas Sin Interés",
      desc: "Paga cómodamente con tu Tarjeta Especial X."
    },
    {
      icon: "fa-gift",
      title: "Recetario Navideño",
      desc: "E-book exclusivo de cenas de fin de año de regalo."
    },
    {
      icon: "fa-rotate-left",
      title: "Cambio Extendido",
      desc: "Si es para regalo, cámbialo hasta el 31 de Enero."
    }
  ];

  return (
    <section id="beneficios" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-red-700 font-bold uppercase tracking-widest text-sm mb-4">¿Por qué elegir Marca X?</h2>
          <p className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Cocina más sano, vive más feliz estas fiestas</p>
          <div className="h-1.5 w-24 bg-red-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {productBenefits.map((b, idx) => (
            <div key={idx} className="p-8 rounded-3xl border border-gray-100 hover:border-red-100 transition-all hover:shadow-2xl hover:-translate-y-2 group">
              <div className={`w-16 h-16 rounded-2xl ${b.color} flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform`}>
                <i className={`fa-solid ${b.icon}`}></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">{b.title}</h3>
              <p className="text-gray-600 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-900 rounded-[40px] p-8 md:p-16 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10">
             <i className="fa-solid fa-snowflake text-[300px] -mr-32 -mt-32"></i>
          </div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-extrabold mb-6">Beneficios Económicos Exclusivos</h3>
              <p className="text-gray-400 text-lg mb-8">Sabemos que el fin de año es tiempo de gastos. Por eso, hemos diseñado las mejores facilidades solo para nuestra comunidad.</p>
              
              <div className="space-y-6">
                {promoBenefits.map((p, idx) => (
                  <div key={idx} className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
                      <i className={`fa-solid ${p.icon} text-white`}></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-xl">{p.title}</h4>
                      <p className="text-gray-400">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">
              <div className="flex justify-between items-center mb-8">
                <span className="text-sm font-bold uppercase tracking-widest text-red-500">Uso de Tarjeta Especial X</span>
                <span className="bg-green-500/20 text-green-400 text-xs px-3 py-1 rounded-full font-bold">Activo</span>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between pb-4 border-b border-white/10">
                  <span className="text-gray-400">Descuento base</span>
                  <span className="font-bold">30%</span>
                </div>
                <div className="flex justify-between pb-4 border-b border-white/10 text-red-400">
                  <span className="font-bold">Extra por Tarjeta X</span>
                  <span className="font-black text-xl">+20%</span>
                </div>
                <div className="flex justify-between pt-4">
                  <span className="text-xl font-bold text-white">Total Ahorro</span>
                  <span className="text-3xl font-black text-green-500">50% OFF</span>
                </div>
              </div>
              <button className="w-full mt-8 py-4 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-colors">
                SOLICITAR TARJETA AHORA
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
