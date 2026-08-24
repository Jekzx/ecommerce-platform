import React, { useState } from 'react';
import { Product } from '../types';
import { HeroBanner } from '../components/storefront/HeroBanner';
import { ProductGrid } from '../components/storefront/ProductGrid';
import { ProductDetailModal } from '../components/storefront/ProductDetailModal';

interface StorefrontPageProps {
  onProceedToCheckout: () => void;
  selectedProductIdModal?: string | null;
  setSelectedProductIdModal?: (id: string | null) => void;
}

export const StorefrontPage: React.FC<StorefrontPageProps> = ({
  onProceedToCheckout,
  selectedProductIdModal,
  setSelectedProductIdModal
}) => {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const handleOpenQuickView = (product: Product) => {
    setQuickViewProduct(product);
  };

  const handleCloseQuickView = () => {
    setQuickViewProduct(null);
    if (setSelectedProductIdModal) {
      setSelectedProductIdModal(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Catalog & Products Grid */}
      <ProductGrid onQuickView={handleOpenQuickView} />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={handleCloseQuickView}
        onProceedToCheckout={onProceedToCheckout}
      />
    </div>
  );
};
