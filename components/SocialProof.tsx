
import React from 'react';

const SocialProof: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: "Laura G.",
      comment: "Compré la mía hace dos semanas y ya no usamos el horno. Las papas quedan increíbles y es facilísima de limpiar. ¡Aprovechen el descuento!",
      rating: 5,
      image: "https://i.pravatar.cc/150?u=laura"
    },
    {
      id: 2,
      name: "Carlos M.",
      comment: "Usé mi Tarjeta X y las cuotas son súper cómodas. Fue el regalo perfecto para mi esposa, llegó en menos de 24 horas.",
      rating: 5,
      image: "https://i.pravatar.cc/150?u=carlos"
    },
    {
      id: 3,
      name: "Ana P.",
      comment: "Como cliente habitual de Marca X, siempre confío en su calidad. Esta freidora superó mis expectativas. ¡Súper recomendada!",
      rating: 5,
      image: "https://i.pravatar.cc/150?u=ana"
    }
  ];

  return (
    <section id="testimonios" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold mb-4">Lo que dicen nuestros clientes</h2>
          <div className="flex justify-center items-center space-x-1 text-yellow-500 text-xl">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <span className="text-gray-900 font-bold ml-2">4.9/5 basado en +2,500 ventas</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center space-x-4 mb-6">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full border-2 border-red-500 p-0.5" />
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <div className="flex text-yellow-500 text-xs">
                    {[...Array(5)].map((_, i) => <i key={i} className="fa-solid fa-star"></i>)}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic leading-relaxed">"{t.comment}"</p>
              <div className="mt-6 flex items-center text-xs text-green-600 font-bold uppercase tracking-wider">
                <i className="fa-solid fa-circle-check mr-2"></i> Compra Verificada
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
