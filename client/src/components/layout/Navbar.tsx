import React, { useState } from 'react';
import { ShoppingBag, Search, ShieldCheck, User as UserIcon, LayoutDashboard, Store, Sparkles, X, ChevronDown } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useProductStore } from '../../store/useProductStore';
import { formatCurrency } from '../../utils/formatters';

interface NavbarProps {
  currentView: 'storefront' | 'admin';
  setCurrentView: (view: 'storefront' | 'admin') => void;
  onOpenProductDetail?: (productId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  onOpenProductDetail
}) => {
  const { toggleCart, getTotalItems, getTotal } = useCartStore();
  const { user, switchRole } = useAuthStore();
  const { searchQuery, setSearchQuery, products, setSelectedCategory } = useProductStore();
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const totalItems = getTotalItems();
  const cartTotal = getTotal();

  // Instant search results
  const searchResults = searchQuery.trim()
    ? products
        .filter((p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 transition-all">
      {/* Top micro banner */}
      <div className="bg-gradient-to-r from-brand-600 via-indigo-600 to-accent-600 text-white text-xs py-1.5 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
        <span>Oferta Especial: Frete Grátis acima de R$ 299 + Cupom <strong>BEMVINDO10</strong> para 10% OFF</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Brand Logo */}
          <div
            onClick={() => {
              setCurrentView('storefront');
              setSelectedCategory('Todos');
            }}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-500 p-0.5 shadow-glow-brand group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <span className="font-extrabold text-lg text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent-400">N</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-brand-400 transition-colors">
                  NEXUS
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">
                  Store
                </span>
              </div>
              <p className="text-[10px] text-slate-400 hidden sm:block">Tecnologia & Inovação</p>
            </div>
          </div>

          {/* Search Bar with live autocomplete */}
          {currentView === 'storefront' && (
            <div className="relative flex-1 max-w-lg hidden md:block">
              <div className="relative flex items-center">
                <Search className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchDropdown(true);
                  }}
                  onFocus={() => setShowSearchDropdown(true)}
                  placeholder="Buscar fones, smartwatches, monitores..."
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-xl pl-10 pr-10 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setShowSearchDropdown(false);
                    }}
                    className="absolute right-3 text-slate-400 hover:text-white p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Search Suggestions Dropdown */}
              {showSearchDropdown && searchResults.length > 0 && (
                <div
                  className="absolute top-full mt-2 left-0 right-0 glass-dropdown rounded-2xl p-2 shadow-2xl z-50 animate-slide-down border border-slate-800"
                  onMouseLeave={() => setShowSearchDropdown(false)}
                >
                  <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 py-1.5">
                    Resultados Sugeridos
                  </p>
                  <div className="space-y-1">
                    {searchResults.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => {
                          setShowSearchDropdown(false);
                          if (onOpenProductDetail) {
                            onOpenProductDetail(product.id);
                          }
                        }}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800/80 cursor-pointer transition-colors"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-10 h-10 rounded-lg object-cover bg-slate-800"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-xs font-semibold text-white truncate">{product.name}</h5>
                          <span className="text-[11px] text-brand-400 font-medium">{product.category}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-bold text-white">
                            {formatCurrency(product.price)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Action Buttons & Navigation */}
          <div className="flex items-center gap-3">
            {/* View Switcher (Storefront <-> Admin) */}
            <button
              onClick={() => setCurrentView(currentView === 'storefront' ? 'admin' : 'storefront')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                currentView === 'admin'
                  ? 'bg-brand-500/20 text-brand-300 border-brand-500/40 shadow-glow-brand'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
              }`}
              title="Alternar entre Loja Pública e Painel Administrativo"
            >
              {currentView === 'admin' ? (
                <>
                  <Store className="w-4 h-4 text-brand-400" />
                  <span className="hidden sm:inline">Ver Vitrine</span>
                </>
              ) : (
                <>
                  <LayoutDashboard className="w-4 h-4 text-brand-400" />
                  <span className="hidden sm:inline">Painel Admin</span>
                </>
              )}
            </button>

            {/* User Profile & Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                className="flex items-center gap-2 p-1.5 pr-2.5 bg-slate-900/90 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-7 h-7 rounded-lg object-cover ring-1 ring-brand-500/50"
                />
                <div className="hidden lg:block text-left text-xs">
                  <p className="font-semibold text-white leading-tight truncate max-w-[100px]">{user.name}</p>
                  <p className="text-[10px] text-brand-400 font-medium">{user.role}</p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden lg:block" />
              </button>

              {/* User Menu Modal / Dropdown */}
              {showUserDropdown && (
                <div
                  className="absolute right-0 mt-2 w-56 glass-dropdown rounded-2xl p-2 shadow-2xl z-50 animate-slide-down border border-slate-800"
                  onMouseLeave={() => setShowUserDropdown(false)}
                >
                  <div className="p-2 border-b border-slate-800">
                    <p className="text-xs font-bold text-white">{user.name}</p>
                    <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                  </div>
                  
                  <div className="py-1">
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-2 py-1">
                      Alternar Perfil Demo:
                    </p>
                    <button
                      onClick={() => {
                        switchRole('ADMIN');
                        setShowUserDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                        user.role === 'ADMIN' ? 'bg-brand-500/20 text-brand-300 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-brand-400" />
                        Administrador
                      </span>
                      {user.role === 'ADMIN' && <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />}
                    </button>

                    <button
                      onClick={() => {
                        switchRole('CUSTOMER');
                        setShowUserDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                        user.role === 'CUSTOMER' ? 'bg-brand-500/20 text-brand-300 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <UserIcon className="w-3.5 h-3.5 text-emerald-400" />
                        Cliente Comum
                      </span>
                      {user.role === 'CUSTOMER' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Cart Button with Live Counter Badge (Prompt 1) */}
            <button
              id="cart-drawer-trigger"
              onClick={toggleCart}
              className="relative flex items-center gap-2.5 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white px-4 py-2.5 rounded-xl font-semibold text-xs shadow-glow-brand transition-all active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Carrinho</span>
              {totalItems > 0 && (
                <span className="flex items-center justify-center bg-white text-brand-700 text-[11px] font-extrabold w-5 h-5 rounded-full shadow-sm animate-pulse-subtle">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search input */}
        {currentView === 'storefront' && (
          <div className="pb-3 md:hidden">
            <div className="relative flex items-center">
              <Search className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar produtos..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
