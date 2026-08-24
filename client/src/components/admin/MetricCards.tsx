import React from 'react';
import { useOrderStore } from '../../store/useOrderStore';
import { useProductStore } from '../../store/useProductStore';
import { formatCurrency } from '../../utils/formatters';
import { DollarSign, ShoppingBag, TrendingUp, AlertTriangle, ArrowUpRight } from 'lucide-react';

export const MetricCards: React.FC = () => {
  const { orders } = useOrderStore();
  const { products } = useProductStore();

  const totalRevenue = orders.reduce((sum, o) => sum + (o.status !== 'CANCELLED' ? o.total : 0), 0);
  const totalOrders = orders.length;
  const averageTicket = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const lowStockCount = products.filter((p) => p.stock <= 5).length;

  const metrics = [
    {
      title: 'Faturamento Total',
      value: formatCurrency(totalRevenue),
      change: '+18.4% este mês',
      isPositive: true,
      icon: <DollarSign className="w-5 h-5 text-emerald-400" />,
      glowColor: 'shadow-glow-emerald',
      bgColor: 'bg-emerald-500/10 border-emerald-500/20',
    },
    {
      title: 'Total de Pedidos',
      value: totalOrders.toString(),
      change: '+12 novos hoje',
      isPositive: true,
      icon: <ShoppingBag className="w-5 h-5 text-brand-400" />,
      glowColor: 'shadow-glow-brand',
      bgColor: 'bg-brand-500/10 border-brand-500/20',
    },
    {
      title: 'Ticket Médio',
      value: formatCurrency(averageTicket),
      change: '+5.2% vs mês ant.',
      isPositive: true,
      icon: <TrendingUp className="w-5 h-5 text-indigo-400" />,
      glowColor: 'shadow-glow-brand',
      bgColor: 'bg-indigo-500/10 border-indigo-500/20',
    },
    {
      title: 'Baixo Estoque',
      value: `${lowStockCount} itens`,
      change: lowStockCount > 0 ? 'Atenção necessária' : 'Estoque regular',
      isPositive: lowStockCount === 0,
      icon: <AlertTriangle className="w-5 h-5 text-amber-400" />,
      glowColor: '',
      bgColor: 'bg-amber-500/10 border-amber-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      {metrics.map((metric, idx) => (
        <div
          key={idx}
          className="glass-card p-5 rounded-2xl border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">{metric.title}</span>
            <div className={`p-2.5 rounded-xl border ${metric.bgColor}`}>
              {metric.icon}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-extrabold text-white tracking-tight mb-1">
              {metric.value}
            </h3>
            <div className="flex items-center gap-1 text-[11px]">
              {metric.isPositive ? (
                <span className="text-emerald-400 flex items-center font-semibold">
                  <ArrowUpRight className="w-3 h-3" />
                  {metric.change}
                </span>
              ) : (
                <span className="text-amber-400 font-semibold">{metric.change}</span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
