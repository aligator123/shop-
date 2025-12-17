
import React from 'react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onHomeClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, onHomeClick }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center cursor-pointer group"
            onClick={onHomeClick}
          >
            <div className="bg-indigo-600 text-white p-2 rounded-lg mr-3 group-hover:bg-indigo-700 transition-colors">
              <i className="fas fa-cube text-xl"></i>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              NovaSphere<span className="text-indigo-600">Store</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Início</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Catálogo</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Promoções</a>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 text-slate-500 hover:text-indigo-600 transition-colors">
              <i className="fas fa-search"></i>
            </button>
            <button 
              onClick={onCartClick}
              className="relative p-2 text-slate-500 hover:text-indigo-600 transition-colors"
            >
              <i className="fas fa-shopping-cart text-lg"></i>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-indigo-600 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
