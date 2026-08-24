import React, { useState } from 'react';
import { Product } from '../../types';
import { useCartStore } from '../../store/useCartStore';
import { useToastStore } from '../../store/useToastStore';
import { formatCurrency, calculateInstallments } from '../../utils/formatters';
import { StockBadge } from '../ui/Badge';
import { ShoppingBag, Star, Eye, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addItem } = useCartStore();
  const { addToast } = useToastStore();
  const [isAdded, setIsAdded] = useState(false);

  const installments = calculateInstallments(product.price);
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.stock <= 0) return;

    addItem(product, 1);
    setIsAdded(true);
    addToast({
      type: 'success',
      title: 'Produto Adicionado!',
      message: `${product.name} foi adicionado ao seu carrinho.`
    });

    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  return (
    <div
      onClick={() => onQuickView(product)}
      className="group relative flex flex-col bg-slate-900/70 hover:bg-slate-900 border border-slate-800/80 hover:border-brand-500/40 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-glow-brand cursor-pointer"
    >
      {/* Image Container with Badges */}
      <div className="relative w-full h-56 sm:h-64 bg-slate-950 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badges Over Image */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {discountPercent > 0 && (
            <span className="bg-rose-500 text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full shadow-lg">
              -{discountPercent}% OFF
            </span>
          )}
          {product.featured && (
            <span className="bg-brand-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded-full shadow-lg">
              Destaque
            </span>
          )}
        </div>

        {/* Quick View Button overlay */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute bottom-3 right-3 p-2 rounded-xl bg-slate-900/90 text-slate-300 hover:text-white hover:bg-brand-600 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-lg"
          title="Visualização Rápida"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Stock */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-semibold text-brand-400 uppercase tracking-wider">
              {product.category}
            </span>
            <StockBadge stock={product.stock} />
          </div>

          {/* Title */}
          <h3 className="text-sm font-bold text-white group-hover:text-brand-300 transition-colors line-clamp-2 mb-2 leading-snug">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
            </div>
            <span className="text-xs font-bold text-slate-200">{product.rating.toFixed(1)}</span>
            <span className="text-[11px] text-slate-500">({product.reviewCount})</span>
          </div>
        </div>

        {/* Pricing & Add to Cart button */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 mt-auto">
          <div>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[11px] text-slate-500 line-through block">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
            <div className="text-base font-extrabold text-white">
              {formatCurrency(product.price)}
            </div>
            <p className="text-[10px] text-slate-400">
              em até {installments.count}x de {formatCurrency(installments.value)}
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className={`flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all shadow-md active:scale-95 ${
              product.stock <= 0
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : isAdded
                ? 'bg-emerald-600 text-white shadow-glow-emerald'
                : 'bg-brand-600 hover:bg-brand-500 text-white shadow-glow-brand'
            }`}
            title={product.stock <= 0 ? 'Produto indisponível' : 'Adicionar ao Carrinho'}
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4" />
                <span className="hidden sm:inline">Adicionado</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Adicionar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
