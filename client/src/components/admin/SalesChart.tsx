import React from 'react';
import { useOrderStore } from '../../store/useOrderStore';
import { formatCurrency } from '../../utils/formatters';
import { TrendingUp, PieChart, ShieldCheck } from 'lucide-react';

export const SalesChart: React.FC = () => {
  const { orders } = useOrderStore();

  const monthlyData = [
    { month: 'Mar', amount: 14200, height: 45 },
    { month: 'Abr', amount: 18500, height: 60 },
    { month: 'Mai', amount: 16800, height: 52 },
    { month: 'Jun', amount: 22400, height: 75 },
    { month: 'Jul', amount: 26900, height: 88 },
    { month: 'Ago', amount: 31250, height: 100 },
  ];

  const pixCount = orders.filter((o) => o.paymentMethod === 'PIX').length;
  const cardCount = orders.filter((o) => o.paymentMethod === 'CREDIT_CARD').length;
  const totalPaymentCount = Math.max(1, orders.length);

  const pixPercentage = Math.round((pixCount / totalPaymentCount) * 100);
  const cardPercentage = Math.round((cardCount / totalPaymentCount) * 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* Monthly Revenue Chart */}
      <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-slate-800/80">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-brand-400" />
              <span>Desempenho de Faturamento (2026)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Receita bruta mensal acumulada</p>
          </div>
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
            +38.5% YTD
          </span>
        </div>

        {/* Bar Chart Visual */}
        <div className="h-48 flex items-end justify-between gap-3 pt-6 px-2 border-b border-slate-800">
          {monthlyData.map((item, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
              <div className="text-[10px] font-bold text-slate-400 group-hover:text-brand-400 transition-colors opacity-0 group-hover:opacity-100">
                {formatCurrency(item.amount)}
              </div>
              <div className="w-full max-w-[42px] bg-slate-800/80 rounded-t-lg overflow-hidden h-36 flex items-end">
                <div
                  className={`w-full transition-all duration-700 rounded-t-lg ${
                    idx === monthlyData.length - 1
                      ? 'bg-gradient-to-t from-brand-600 to-accent-500 shadow-glow-brand'
                      : 'bg-gradient-to-t from-brand-900 to-indigo-600 group-hover:from-brand-600 group-hover:to-brand-400'
                  }`}
                  style={{ height: `${item.height}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-slate-400 group-hover:text-white transition-colors">
                {item.month}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Methods Distribution */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <PieChart className="w-4 h-4 text-accent-400" />
              <span>Meios de Pagamento</span>
            </h3>
            <span className="text-[11px] text-slate-400">Total: {orders.length}</span>
          </div>

          <div className="space-y-4 my-6">
            <div>
              <div className="flex justify-between text-xs mb-1.5 font-medium">
                <span className="text-emerald-400">PIX Instantâneo</span>
                <span className="text-slate-300 font-bold">{pixPercentage}% ({pixCount})</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full shadow-glow-emerald"
                  style={{ width: `${pixPercentage}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5 font-medium">
                <span className="text-brand-400">Cartão de Crédito</span>
                <span className="text-slate-300 font-bold">{cardPercentage}% ({cardCount})</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-500 to-indigo-400 rounded-full shadow-glow-brand"
                  style={{ width: `${cardPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Taxa de aprovação automática de 99.4%</span>
        </div>
      </div>
    </div>
  );
};
