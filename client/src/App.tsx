import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/layout/CartDrawer';
import { CheckoutModal } from './components/checkout/CheckoutModal';
import { ToastContainer } from './components/ui/ToastContainer';
import { StorefrontPage } from './pages/StorefrontPage';
import { AdminPage } from './pages/AdminPage';
import { useProductStore } from './store/useProductStore';
import { ProductDetailModal } from './components/storefront/ProductDetailModal';

export function App() {
  const [currentView, setCurrentView] = useState<'storefront' | 'admin'>('storefront');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProductIdModal, setSelectedProductIdModal] = useState<string | null>(null);

  const { products } = useProductStore();
  const selectedProduct = selectedProductIdModal
    ? products.find((p) => p.id === selectedProductIdModal) || null
    : null;

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col font-sans selection:bg-brand-500 selection:text-white">
      {/* Global Toast Container */}
      <ToastContainer />

      {/* Slide-over Cart Drawer (Prompt 1) */}
      <CartDrawer onProceedToCheckout={() => setIsCheckoutOpen(true)} />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      {/* Top Navbar */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        onOpenProductDetail={(id) => setSelectedProductIdModal(id)}
      />

      {/* Product Detail Modal opened from Search Autocomplete */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProductIdModal(null)}
          onProceedToCheckout={() => {
            setSelectedProductIdModal(null);
            setIsCheckoutOpen(true);
          }}
        />
      )}

      {/* Main Views */}
      <div className="flex-1">
        {currentView === 'storefront' ? (
          <StorefrontPage
            onProceedToCheckout={() => setIsCheckoutOpen(true)}
            selectedProductIdModal={selectedProductIdModal}
            setSelectedProductIdModal={setSelectedProductIdModal}
          />
        ) : (
          <AdminPage onExitAdmin={() => setCurrentView('storefront')} />
        )}
      </div>

      {/* Footer */}
      {currentView === 'storefront' && <Footer />}
    </div>
  );
}

export default App;
