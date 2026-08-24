import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useCartStore } from '../../store/useCartStore';
import { useOrderStore } from '../../store/useOrderStore';
import { useToastStore } from '../../store/useToastStore';
import { PaymentMethod, ShippingAddress, Order } from '../../types';
import { Modal } from '../ui/Modal';
import { formatCurrency } from '../../utils/formatters';
import {
  CreditCard,
  QrCode,
  FileText,
  Truck,
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Clock,
  Sparkles,
  ShoppingBag,
  ExternalLink
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderCompleted?: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  onOrderCompleted
}) => {
  const { items, getSubtotal, getDiscount, getShipping, getTotal, appliedCoupon, clearCart } = useCartStore();
  const { createOrder } = useOrderStore();
  const { addToast } = useToastStore();

  const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('PIX');
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [pixTimeRemaining, setPixTimeRemaining] = useState(900); // 15 mins

  // Shipping Form State
  const [formData, setFormData] = useState<ShippingAddress>({
    fullName: 'Camila Duarte',
    email: 'camila@cliente.com',
    phone: '(11) 98765-4321',
    cpf: '123.456.789-00',
    zipCode: '01310-100',
    street: 'Avenida Paulista',
    number: '1000',
    complement: 'Apto 142',
    neighborhood: 'Bela Vista',
    city: 'São Paulo',
    state: 'SP'
  });

  // Credit Card Form State
  const [cardData, setCardData] = useState({
    number: '4532 •••• •••• 8892',
    holderName: 'CAMILA DUARTE',
    expiry: '12/29',
    cvv: '892',
    installments: '1'
  });

  // Countdown timer for PIX
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (step === 'success' && paymentMethod === 'PIX' && pixTimeRemaining > 0) {
      interval = setInterval(() => {
        setPixTimeRemaining((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, paymentMethod, pixTimeRemaining]);

  const subtotal = getSubtotal();
  const discount = getDiscount();
  const shipping = getShipping();
  const pixExtraDiscount = paymentMethod === 'PIX' ? subtotal * 0.05 : 0;
  const total = Math.max(0, getTotal() - pixExtraDiscount);

  const handleInputChange = (field: keyof ShippingAddress, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleZipCodeBlur = () => {
    if (formData.zipCode.replace(/\D/g, '').length === 8) {
      // Mock CEP autocomplete
      setFormData((prev) => ({
        ...prev,
        street: prev.street || 'Avenida Paulista',
        neighborhood: prev.neighborhood || 'Bela Vista',
        city: prev.city || 'São Paulo',
        state: prev.state || 'SP'
      }));
    }
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.zipCode || !formData.street || !formData.number) {
      addToast({
        type: 'error',
        title: 'Campos Obrigatórios',
        message: 'Por favor, preencha todos os campos obrigatórios de entrega.'
      });
      return;
    }
    setStep('payment');
  };

  const handleFinalizeOrder = () => {
    const mockPixCode = `00020126580014br.gov.bcb.pix0136nexus-store-${Date.now()}520400005303986540${total.toFixed(2)}5802BR5911NEXUS STORE6009SAO PAULO62070503***6304`;

    const newOrder = createOrder({
      customer: formData,
      items: [...items],
      subtotal,
      discount: discount + pixExtraDiscount,
      shipping,
      total,
      appliedCoupon: appliedCoupon?.code,
      paymentMethod,
      status: paymentMethod === 'PIX' ? 'PENDING' : 'PAID',
      pixCopyPaste: mockPixCode,
      pixQrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=' + encodeURIComponent(mockPixCode)
    });

    setCreatedOrder(newOrder);
    setStep('success');
    clearCart();

    // Trigger celebratory confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    addToast({
      type: 'success',
      title: 'Pedido Gerado com Sucesso!',
      message: `Pedido #${newOrder.id} registrado em nossa base.`
    });

    if (onOrderCompleted) {
      onOrderCompleted(newOrder);
    }
  };

  const handleCopyPix = () => {
    if (createdOrder?.pixCopyPaste) {
      navigator.clipboard.writeText(createdOrder.pixCopyPaste);
      setIsCopied(true);
      addToast({
        type: 'info',
        title: 'Código PIX Copiado!',
        message: 'Cole o código no aplicativo do seu banco para pagar.'
      });
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleClose = () => {
    setStep('shipping');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      maxWidth="2xl"
      title={
        step === 'shipping'
          ? 'Endereço de Entrega'
          : step === 'payment'
          ? 'Método de Pagamento'
          : 'Pedido Realizado com Sucesso!'
      }
      subtitle={
        step === 'shipping'
          ? 'Etapa 1 de 2: Informe onde enviaremos seus produtos'
          : step === 'payment'
          ? 'Etapa 2 de 2: Escolha a forma de pagamento de sua preferência'
          : `Código do Pedido: #${createdOrder?.id}`
      }
    >
      {/* Step 1: Shipping Address Form */}
      {step === 'shipping' && (
        <form onSubmit={handleProceedToPayment} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Nome Completo *</label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">E-mail para Rastreio *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Telefone / WhatsApp *</label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">CPF *</label>
              <input
                type="text"
                required
                value={formData.cpf}
                onChange={(e) => handleInputChange('cpf', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              Endereço de Destino
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">CEP *</label>
                <input
                  type="text"
                  required
                  placeholder="00000-000"
                  value={formData.zipCode}
                  onBlur={handleZipCodeBlur}
                  onChange={(e) => handleInputChange('zipCode', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1">Logradouro / Rua *</label>
                <input
                  type="text"
                  required
                  value={formData.street}
                  onChange={(e) => handleInputChange('street', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Número *</label>
                <input
                  type="text"
                  required
                  value={formData.number}
                  onChange={(e) => handleInputChange('number', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Complemento</label>
                <input
                  type="text"
                  value={formData.complement}
                  onChange={(e) => handleInputChange('complement', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Bairro</label>
                <input
                  type="text"
                  value={formData.neighborhood}
                  onChange={(e) => handleInputChange('neighborhood', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Cidade / UF</label>
                <input
                  type="text"
                  value={`${formData.city} - ${formData.state}`}
                  onChange={(e) => {
                    const parts = e.target.value.split('-');
                    setFormData((p) => ({
                      ...p,
                      city: parts[0]?.trim() || '',
                      state: parts[1]?.trim() || ''
                    }));
                  }}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
            >
              Voltar ao Carrinho
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-glow-brand transition-all"
            >
              <span>Continuar para Pagamento</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* Step 2: Payment Selection */}
      {step === 'payment' && (
        <div className="space-y-6">
          {/* Payment Method Selector Pills */}
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setPaymentMethod('PIX')}
              className={`p-3.5 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                paymentMethod === 'PIX'
                  ? 'bg-brand-500/15 border-brand-500 text-white shadow-glow-brand'
                  : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <QrCode className="w-6 h-6 text-brand-400" />
              <div className="text-center">
                <span className="block text-xs font-bold">PIX Instantâneo</span>
                <span className="text-[10px] text-emerald-400 font-semibold">-5% OFF Extra</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('CREDIT_CARD')}
              className={`p-3.5 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                paymentMethod === 'CREDIT_CARD'
                  ? 'bg-brand-500/15 border-brand-500 text-white shadow-glow-brand'
                  : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <CreditCard className="w-6 h-6 text-indigo-400" />
              <div className="text-center">
                <span className="block text-xs font-bold">Cartão de Crédito</span>
                <span className="text-[10px] text-slate-400">Até 12x s/ juros</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('BOLETO')}
              className={`p-3.5 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                paymentMethod === 'BOLETO'
                  ? 'bg-brand-500/15 border-brand-500 text-white shadow-glow-brand'
                  : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-6 h-6 text-amber-400" />
              <div className="text-center">
                <span className="block text-xs font-bold">Boleto Bancário</span>
                <span className="text-[10px] text-slate-400">Até 3 dias úteis</span>
              </div>
            </button>
          </div>

          {/* Payment Method Details */}
          {paymentMethod === 'PIX' && (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-slate-300 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <Sparkles className="w-4 h-4" />
                <span>Desconto Exclusivo PIX de 5% Aplicado!</span>
              </div>
              <p>
                O QR Code e o código Pix Copia e Cola serão gerados imediatamente na próxima tela com validade de 15 minutos.
              </p>
            </div>
          )}

          {paymentMethod === 'CREDIT_CARD' && (
            <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Número do Cartão</label>
                <input
                  type="text"
                  value={cardData.number}
                  onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                  placeholder="0000 0000 0000 0000"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Validade</label>
                  <input
                    type="text"
                    value={cardData.expiry}
                    onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                    placeholder="MM/AA"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">CVV</label>
                  <input
                    type="text"
                    value={cardData.cvv}
                    onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                    placeholder="123"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Parcelas</label>
                  <select
                    value={cardData.installments}
                    onChange={(e) => setCardData({ ...cardData, installments: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-brand-500 cursor-pointer"
                  >
                    <option value="1">1x de {formatCurrency(total)} sem juros</option>
                    <option value="2">2x de {formatCurrency(total / 2)} sem juros</option>
                    <option value="3">3x de {formatCurrency(total / 3)} sem juros</option>
                    <option value="6">6x de {formatCurrency(total / 6)} sem juros</option>
                    <option value="10">10x de {formatCurrency(total / 10)} sem juros</option>
                    <option value="12">12x de {formatCurrency(total / 12)} sem juros</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Order Summary Box */}
          <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal ({items.length} itens):</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-400 font-medium">
                <span>Cupom ({appliedCoupon?.code}):</span>
                <span>-{formatCurrency(discount)}</span>
              </div>
            )}
            {pixExtraDiscount > 0 && (
              <div className="flex justify-between text-emerald-400 font-medium">
                <span>Desconto PIX (5%):</span>
                <span>-{formatCurrency(pixExtraDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-400">
              <span>Frete:</span>
              <span>{shipping === 0 ? <strong className="text-emerald-400">GRÁTIS</strong> : formatCurrency(shipping)}</span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-slate-800">
              <span>Valor Total:</span>
              <span className="text-base text-brand-400">{formatCurrency(total)}</span>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-2 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep('shipping')}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar</span>
            </button>
            <button
              type="button"
              onClick={handleFinalizeOrder}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-glow-emerald transition-all transform active:scale-95"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Confirmar e Finalizar Pedido</span>
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Success Confirmation Screen */}
      {step === 'success' && createdOrder && (
        <div className="text-center space-y-6 py-2 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div>
            <h3 className="text-xl font-extrabold text-white mb-1">Parabéns pelo seu Pedido!</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Enviamos todos os detalhes da compra e o comprovante para o e-mail{' '}
              <strong className="text-slate-200">{createdOrder.customer.email}</strong>.
            </p>
          </div>

          {/* PIX Payment Simulation */}
          {createdOrder.paymentMethod === 'PIX' && (
            <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 max-w-md mx-auto space-y-4">
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-amber-400">
                <Clock className="w-4 h-4" />
                <span>Pague via PIX antes de expirar: {formatTimer(pixTimeRemaining)}</span>
              </div>

              {createdOrder.pixQrCode && (
                <div className="p-3 bg-white rounded-xl inline-block shadow-lg mx-auto">
                  <img
                    src={createdOrder.pixQrCode}
                    alt="QR Code PIX"
                    className="w-40 h-40 mx-auto"
                  />
                </div>
              )}

              <div className="space-y-2">
                <p className="text-[11px] text-slate-400">Ou copie o código Pix abaixo:</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value={createdOrder.pixCopyPaste}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-[11px] text-slate-300 font-mono focus:outline-none"
                  />
                  <button
                    onClick={handleCopyPix}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                      isCopied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-brand-600 hover:bg-brand-500 text-white shadow-glow-brand'
                    }`}
                  >
                    {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{isCopied ? 'Copiado!' : 'Copiar'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tracking timeline simulation */}
          <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 text-left">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
              Status do Pedido & Rastreamento
            </h4>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-white font-semibold">
                  {createdOrder.paymentMethod === 'PIX' ? 'Aguardando Pagamento PIX' : 'Pagamento Aprovado'}
                </span>
              </div>
              <span className="text-slate-400">Código de Rastreio: <strong className="text-brand-400">{createdOrder.trackingCode}</strong></span>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-xs shadow-glow-brand transition-all"
          >
            Continuar Comprando na NEXUS
          </button>
        </div>
      )}
    </Modal>
  );
};
