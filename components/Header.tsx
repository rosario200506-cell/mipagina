
import React from 'react';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className={`text-2xl font-black tracking-tighter transition-colors ${
          isScrolled ? 'text-red-700' : 'text-white'
        }`}>
          MARCA<span className={isScrolled ? 'text-gray-900' : 'text-red-500'}>X</span>
        </div>
        
        <nav className="hidden md:flex space-x-8">
          {['Beneficios', 'Ofertas', 'Testimonios'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`font-semibold hover:text-red-500 transition-colors ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <div className={`hidden lg:flex items-center px-3 py-1 rounded-full border ${
            isScrolled ? 'border-red-200 bg-red-50 text-red-700' : 'border-white/20 bg-white/10 text-white'
          } text-xs font-bold`}>
            <i className="fa-solid fa-credit-card mr-2"></i>
            EXCLUSIVO TARJETA X
          </div>
          <button className={`px-5 py-2 rounded-lg font-bold text-sm transition-all ${
            isScrolled 
              ? 'bg-red-700 text-white hover:bg-red-800' 
              : 'bg-white text-red-700 hover:bg-gray-100'
          }`}>
            MI CUENTA
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
