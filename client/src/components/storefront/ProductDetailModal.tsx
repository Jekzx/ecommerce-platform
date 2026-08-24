import React, { useState } from 'react';
import { Product } from '../../types';
import { useCartStore } from '../../store/useCartStore';
import { useToastStore } from '../../store/useToastStore';
import { Modal } from '../ui/Modal';
import { StockBadge } from '../ui/Badge';
import { formatCurrency, calculateInstallments } from '../../utils/formatters';
import {
  Star,
  ShoppingBag,
  Zap,
  Truck,
  ShieldCheck,
  RotateCcw,
  Check,
  Minus,
  Plus
} from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onProceedToCheckout: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  onProceedToCheckout
}) => {
  const { addItem, openCart } = useCartStore();
  const { addToast } = useToastStore();
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const currentImage = selectedImage || product.image;
  const installments = calculateInstallments(product.price);
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (product.stock <= 0) return;
    addItem(product, quantity);
    addToast({
      type: 'success',
      title: 'Adicionado ao Carrinho!',
      message: `${quantity}x ${product.name}`
    });
    onClose();
  };

  const handleBuyNow = () => {
    if (product.stock <= 0) return;
    addItem(product, quantity);
    onClose();
    onProceedToCheckout();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="4xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column: Image Gallery */}
        <div className="flex flex-col gap-4">
          <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
            <img
              src={currentImage}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-rose-500 text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-lg">
                -{discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.gallery && product.gallery.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`relative w-16 h-16 rounded-xl overflow-hidden bg-slate-950 border-2 shrink-0 transition-all ${
                    currentImage === img
                      ? 'border-brand-500 shadow-glow-brand scale-105'
                      : 'border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Value Props */}
          <div className="grid grid-cols-2 gap-3 p-4 bg-slate-950/60 rounded-xl border border-slate-800/80 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <Truck className="w-4 h-4 text-brand-400 shrink-0" />
              <span>Frete Rápido para Todo o Brasil</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>12 Meses de Garantia Oficial</span>
            </div>
          </div>
        </div>

        {/* Right Column: Details & Actions */}
        <div className="flex flex-col justify-between">
          <div>
            {/* Header info */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">
                {product.category}
              </span>
              <StockBadge stock={product.stock} />
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
              {product.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? 'fill-amber-400'
                        : 'text-slate-600'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-200">{product.rating.toFixed(1)}</span>
              <span className="text-xs text-slate-500">({product.reviewCount} avaliações verificadas)</span>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-300 mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Price Box */}
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl mb-6">
              {product.originalPrice && product.originalPrice > product.price && (
                <div className="text-xs text-slate-500 line-through mb-0.5">
                  De: {formatCurrency(product.originalPrice)}
                </div>
              )}
              <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                Por: <span className="text-gradient">{formatCurrency(product.price)}</span>
              </div>
              <p className="text-xs text-emerald-400 font-medium flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 fill-emerald-400" />
                <span>5% de desconto extra pagando via PIX</span>
              </p>
              <p className="text-xs text-slate-400 mt-1">
                ou em até {installments.count}x de {formatCurrency(installments.value)} sem juros
              </p>
            </div>

            {/* Technical Specs */}
            {product.specs && (
              <div className="mb-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                  Especificações Técnicas
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-slate-500 block text-[11px]">{key}:</span>
                      <strong className="text-slate-200">{val}</strong>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Quantity Picker */}
            <div className="flex items-center justify-between sm:justify-start gap-3 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
              <span className="text-xs text-slate-400 font-medium">Qtd:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-6 h-6 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-6 text-center text-xs font-bold text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                  className="w-6 h-6 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 flex items-center justify-center transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Add to cart */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-all disabled:opacity-50"
            >
              <ShoppingBag className="w-4 h-4 text-brand-400" />
              <span>Adicionar ao Carrinho</span>
            </button>

            {/* Buy now */}
            <button
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-xs shadow-glow-brand transition-all disabled:opacity-50"
            >
              <Zap className="w-4 h-4" />
              <span>Comprar Agora</span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
