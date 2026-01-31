
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-24 pb-32 md:pb-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="text-3xl font-black tracking-tighter">
              MARCA<span className="text-red-500">X</span>
            </div>
            <p className="text-gray-400 max-w-sm">
              Líderes en tecnología para el hogar. Innovando para que tú y tu familia disfruten de una vida más saludable y práctica cada día.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'instagram', 'twitter', 'youtube'].map((s) => (
                <a key={s} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-red-600 transition-colors">
                  <i className={`fa-brands fa-${s}`}></i>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-xl mb-6">Compañía</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Políticas de Privacidad</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Garantía de Satisfacción</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-xl mb-6">Atención al Cliente</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Centro de Ayuda</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Seguimiento de Pedido</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Devoluciones</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contacto Directo</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© 2024 Marca X. Todos los derechos reservados. Campaña de Liquidación de Stock.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
             <img src="https://img.icons8.com/color/48/visa.png" alt="Visa" className="h-6 grayscale hover:grayscale-0 transition-all cursor-pointer" />
             <img src="https://img.icons8.com/color/48/mastercard.png" alt="Mastercard" className="h-6 grayscale hover:grayscale-0 transition-all cursor-pointer" />
             <img src="https://img.icons8.com/color/48/american-express.png" alt="Amex" className="h-6 grayscale hover:grayscale-0 transition-all cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
