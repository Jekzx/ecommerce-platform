import React from 'react';
import { OrderStatus } from '../../types';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
}) => {
  const variantStyles = {
    primary: 'bg-brand-500/15 text-brand-400 border-brand-500/30',
    success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    danger: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
    info: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    neutral: 'bg-slate-800 text-slate-300 border-slate-700',
  };

  const sizeStyles = {
    sm: 'text-[10px] px-2 py-0.5 font-semibold uppercase tracking-wider',
    md: 'text-xs px-2.5 py-1 font-medium',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
};

export const OrderStatusBadge: React.FC<{ status: OrderStatus }> = ({ status }) => {
  const configs: Record<OrderStatus, { label: string; variant: 'warning' | 'success' | 'info' | 'danger' | 'neutral' }> = {
    PENDING: { label: 'Aguardando Pagamento', variant: 'warning' },
    PAID: { label: 'Pago', variant: 'success' },
    PROCESSING: { label: 'Em Preparação', variant: 'info' },
    SHIPPED: { label: 'Enviado', variant: 'info' },
    DELIVERED: { label: 'Entregue', variant: 'success' },
    CANCELLED: { label: 'Cancelado', variant: 'danger' },
  };

  const config = configs[status] || { label: status, variant: 'neutral' };

  return <Badge variant={config.variant}>{config.label}</Badge>;
};

export const StockBadge: React.FC<{ stock: number }> = ({ stock }) => {
  if (stock <= 0) {
    return <Badge variant="danger" size="sm">Esgotado</Badge>;
  }
  if (stock <= 5) {
    return <Badge variant="warning" size="sm">Apenas {stock} restantes!</Badge>;
  }
  return <Badge variant="success" size="sm">Em Estoque ({stock})</Badge>;
};
