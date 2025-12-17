
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import AIAssistant from './components/AIAssistant';
import { Product, CartItem } from './types';
import { PRODUCTS, CATEGORIES } from './constants';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(PRODUCTS);

  useEffect(() => {
    if (selectedCategory === 'Todos') {
      setFilteredProducts(PRODUCTS);
    } else {
      setFilteredProducts(PRODUCTS.filter(p => p.category === selectedCategory));
    }
  }, [selectedCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    // Optional: Open cart on add
    // setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, q: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: q } : item));
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        onHomeClick={() => setSelectedCategory('Todos')}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-indigo-600 text-white py-16 sm:py-24 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-[-20deg] translate-x-1/2"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-2xl">
              <span className="inline-block px-4 py-1.5 bg-indigo-500/50 rounded-full text-sm font-bold tracking-wide uppercase mb-6 backdrop-blur">
                Nova Coleção 2024
              </span>
              <h1 className="text-5xl sm:text-6xl font-black tracking-tight leading-tight mb-6">
                Redefina sua <span className="text-indigo-200 underline decoration-indigo-400 underline-offset-8">experiência</span> tecnológica.
              </h1>
              <p className="text-xl text-indigo-100 mb-10 max-w-lg leading-relaxed">
                Produtos selecionados para elevar seu cotidiano ao próximo nível. Qualidade premium, entrega rápida e suporte com IA.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <button className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-colors shadow-xl active:scale-95">
                  Ver Ofertas
                </button>
                <button className="bg-indigo-500 text-white border border-indigo-400 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-400/50 transition-colors backdrop-blur">
                  Saiba Mais
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Filters & Catalog */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 space-y-6 md:space-y-0">
            <div>
              <h2 className="text-3xl font-black text-slate-900">Explore nosso Catálogo</h2>
              <p className="text-slate-500 mt-2">Encontre exatamente o que você precisa.</p>
            </div>
            
            <div className="flex items-center bg-slate-100 p-1.5 rounded-2xl overflow-x-auto no-scrollbar max-w-full">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                    selectedCategory === cat 
                      ? 'bg-white text-indigo-600 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                />
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <p className="text-slate-400 italic">Nenhum produto encontrado nesta categoria.</p>
              </div>
            )}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="bg-slate-100/50 py-20 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-6 text-indigo-600 text-2xl">
                <i className="fas fa-truck-fast"></i>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Frete Expresso</h4>
              <p className="text-slate-500 text-sm">Entrega em até 24h para capitais brasileiras selecionadas.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-6 text-indigo-600 text-2xl">
                <i className="fas fa-shield-halved"></i>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Garantia Total</h4>
              <p className="text-slate-500 text-sm">Garantia estendida de 2 anos em toda a linha de eletrônicos.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-6 text-indigo-600 text-2xl">
                <i className="fas fa-headset"></i>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Suporte Expert</h4>
              <p className="text-slate-500 text-sm">Tire suas dúvidas com nossa equipe e assistência via IA 24/7.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <div className="flex items-center mb-4">
                <div className="bg-indigo-600 text-white p-1.5 rounded-md mr-2">
                  <i className="fas fa-cube text-sm"></i>
                </div>
                <span className="text-lg font-bold text-slate-900">NovaSphere</span>
              </div>
              <p className="text-slate-400 text-sm max-w-xs">
                Inovação em cada detalhe. Tecnologia ao alcance de todos.
              </p>
            </div>
            
            <div className="flex space-x-8 text-sm font-medium text-slate-500">
              <a href="#" className="hover:text-indigo-600 transition-colors">Sobre Nós</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Privacidade</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Termos</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Contato</a>
            </div>

            <div className="mt-8 md:mt-0 flex space-x-4">
              <a href="#" className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-indigo-600 hover:text-white transition-all">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-indigo-600 hover:text-white transition-all">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-indigo-600 hover:text-white transition-all">
                <i className="fab fa-facebook-f"></i>
              </a>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-100 text-center text-slate-400 text-xs">
            © 2024 NovaSphere Store. Todos os direitos reservados.
          </div>
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />

      <AIAssistant />

      <style>{`
        @keyframes slide-in {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out forwards;
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default App;
