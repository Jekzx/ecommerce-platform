import React, { useState } from 'react';
import { useCartStore } from '../../store/useCartStore';
import { useToastStore } from '../../store/useToastStore';
import { formatCurrency } from '../../utils/formatters';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Truck,
  Tag,
  ShieldCheck
} from 'lucide-react';

interface CartDrawerProps {
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onProceedToCheckout }) => {
  const {
    isOpen,
    closeCart,
    items,
    removeItem,
    updateQuantity,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    getSubtotal,
    getDiscount,
    getShipping,
    getTotal,
    getTotalItems,
    getFreeShippingProgress
  } = useCartStore();

  const { addToast } = useToastStore();
  const [couponCode, setCouponCode] = useState('');

  if (!isOpen) return null;

  const totalItems = getTotalItems();
  const subtotal = getSubtotal();
  const discount = getDiscount();
  const shipping = getShipping();
  const total = getTotal();
  const freeShipping = getFreeShippingProgress();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    const result = applyCoupon(couponCode);
    if (result.success) {
      addToast({
        type: 'success',
        title: 'Cupom Aplicado!',
        message: result.message
      });
      setCouponCode('');
    } else {
      addToast({
        type: 'error',
        title: 'Cupom Inválido',
        message: result.message
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity animate-fade-in"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col z-10 animate-slide-up">
          {/* Drawer Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/90 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-brand-500/15 text-brand-400 border border-brand-500/20">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white tracking-wide">Seu Carrinho</h2>
                <p className="text-xs text-slate-400">
                  {totalItems === 0
                    ? 'Nenhum item adicionado'
                    : `${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`}
                </p>
              </div>
            </div>
            <button
              onClick={closeCart}
              className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          {items.length > 0 && (
            <div className="px-6 py-3 bg-slate-950/60 border-b border-slate-800/80">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                  <Truck className="w-3.5 h-3.5 text-brand-400" />
                  {freeShipping.remaining === 0 ? (
                    <span className="text-emerald-400 font-semibold">Parabéns! Você ganhou Frete Grátis 🎉</span>
                  ) : (
                    <span>
                      Faltam <strong className="text-brand-400">{formatCurrency(freeShipping.remaining)}</strong> para Frete Grátis
                    </span>
                  )}
                </span>
                <span className="text-[10px] font-bold text-slate-400">{Math.round(freeShipping.percentage)}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 rounded-full ${
                    freeShipping.remaining === 0
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-400 shadow-glow-emerald'
                      : 'bg-gradient-to-r from-brand-500 to-indigo-400 shadow-glow-brand'
                  }`}
                  style={{ width: `${freeShipping.percentage}%` }}
                />
              </div>
            </div>
          )}

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
                <div className="w-16 h-16 rounded-2xl bg-slate-800/60 flex items-center justify-center mb-4 text-slate-500 border border-slate-800">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-semibold text-white mb-1">Seu carrinho está vazio</h3>
                <p className="text-xs text-slate-400 max-w-xs mb-6">
                  Explore nosso catálogo e encontre os melhores produtos de tecnologia e inovação.
                </p>
                <button
                  onClick={closeCart}
                  className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-glow-brand transition-all"
                >
                  Explorar Catálogo
                </button>
              </div>
            ) : (
              items.map(({ product, quantity, selectedColor }) => (
                <div
                  key={`${product.id}-${selectedColor || 'default'}`}
                  className="glass-card rounded-xl p-3.5 flex gap-3.5 items-center border border-slate-800/80 hover:border-slate-700/80 transition-all group"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-lg object-cover bg-slate-950 shrink-0 border border-slate-800"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-semibold text-white truncate group-hover:text-brand-300 transition-colors">
                      {product.name}
                    </h4>
                    <span className="text-[11px] text-slate-400 block mb-1">
                      {product.category}
                    </span>
                    <span className="text-xs font-bold text-emerald-400">
                      {formatCurrency(product.price)}
                    </span>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-1.5 bg-slate-950/80 border border-slate-800 rounded-lg p-1">
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="w-5 h-5 flex items-center justify-center text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
                        title="Diminuir"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold text-white">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        disabled={quantity >= product.stock}
                        className="w-5 h-5 flex items-center justify-center text-slate-400 hover:text-white disabled:opacity-30 rounded hover:bg-slate-800 transition-colors"
                        title="Aumentar"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(product.id)}
                      className="text-slate-500 hover:text-rose-400 text-xs p-1 transition-colors"
                      title="Remover do carrinho"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer (Subtotal, Coupon & Checkout) */}
          {items.length > 0 && (
            <div className="p-6 border-t border-slate-800 bg-slate-950/90 space-y-4">
              {/* Coupon input */}
              <div>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-emerald-400" />
                      <div>
                        <span className="font-bold tracking-wider">{appliedCoupon.code}</span>
                        <span className="ml-1.5 text-[11px] opacity-80">(-{appliedCoupon.discountPercentage}%)</span>
                      </div>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-emerald-400 hover:text-white p-1"
                      title="Remover cupom"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Cupom (ex: BEMVINDO10)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white uppercase placeholder:normal-case placeholder-slate-500 focus:outline-none focus:border-brand-500"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold border border-slate-700 transition-colors"
                    >
                      Aplicar
                    </button>
                  </form>
                )}
              </div>

              {/* Price Calculation Summary */}
              <div className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800/80">
                <div className="flex justify-between">
                  <span className="text-slate-400">Subtotal:</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-medium">
                    <span>Desconto ({appliedCoupon?.code}):</span>
                    <span>-{formatCurrency(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-400">Frete:</span>
                  <span>{shipping === 0 ? <strong className="text-emerald-400">GRÁTIS</strong> : formatCurrency(shipping)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-slate-800">
                  <span>Total:</span>
                  <span className="text-base text-brand-400">{formatCurrency(total)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                id="proceed-to-checkout-btn"
                onClick={() => {
                  closeCart();
                  onProceedToCheckout();
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-brand-600 via-indigo-600 to-accent-600 hover:from-brand-500 hover:to-accent-500 text-white font-bold text-sm shadow-glow-brand transition-all transform active:scale-[0.98]"
              >
                <span>Finalizar Compra</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Compra 100% Segura com Criptografia SSL</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
