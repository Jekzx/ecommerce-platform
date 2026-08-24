import React, { useState } from 'react';
import { AdminSidebar, AdminTab } from '../components/admin/AdminSidebar';
import { MetricCards } from '../components/admin/MetricCards';
import { SalesChart } from '../components/admin/SalesChart';
import { ProductTable } from '../components/admin/ProductTable';
import { OrderTable } from '../components/admin/OrderTable';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import {
  ShieldCheck,
  Bell,
  Settings as SettingsIcon,
  Store,
  Check,
  AlertCircle
} from 'lucide-react';

interface AdminPageProps {
  onExitAdmin: () => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onExitAdmin }) => {
  const [currentTab, setCurrentTab] = useState<AdminTab>('overview');
  const { user } = useAuthStore();
  const { addToast } = useToastStore();

  // Settings mock state
  const [storeName, setStoreName] = useState('NEXUS Store');
  const [freeShippingThreshold, setFreeShippingThreshold] = useState('299.00');
  const [enablePixDiscount, setEnablePixDiscount] = useState(true);
  const [pixDiscountPercent, setPixDiscountPercent] = useState('5');
  const [notificationEmail, setNotificationEmail] = useState('admin@nexus.com');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    addToast({
      type: 'success',
      title: 'Configurações Salvas!',
      message: 'As preferências da loja foram atualizadas com sucesso.'
    });
  };

  // Route Protection: If not admin, show access restricted notice with 1-click switch
  if (user.role !== 'ADMIN') {
    return (
      <div className="max-w-xl mx-auto my-20 p-8 glass-card rounded-3xl border border-rose-500/30 text-center space-y-4 animate-slide-up">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-white">Acesso Restrito ao Painel Administrativo</h2>
        <p className="text-xs text-slate-300">
          Você está logado atualmente como <strong>Cliente Comum</strong>. Apenas usuários com a permissão <code className="bg-slate-800 px-1.5 py-0.5 rounded text-brand-400">role === 'ADMIN'</code> podem visualizar este painel.
        </p>
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => useAuthStore.getState().switchRole('ADMIN')}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-glow-brand transition-all"
          >
            Mudar para Perfil Administrador
          </button>
          <button
            onClick={onExitAdmin}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
          >
            Voltar para a Vitrine
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col lg:flex-row bg-slate-950">
      {/* Sidebar */}
      <AdminSidebar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onExitAdmin={onExitAdmin}
      />

      {/* Main Admin Content Area */}
      <main className="flex-1 p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto w-full overflow-y-auto">
        {/* Admin Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-800/80">
          <div>
            <span className="text-[11px] font-bold text-brand-400 uppercase tracking-widest">
              Painel de Controle
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {currentTab === 'overview' && 'Visão Geral do E-commerce'}
              {currentTab === 'products' && 'Catálogo de Produtos'}
              {currentTab === 'orders' && 'Fluxo de Pedidos'}
              {currentTab === 'settings' && 'Configurações da Loja'}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Loja Online & Operando</span>
            </span>

            <button
              onClick={onExitAdmin}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold transition-colors"
            >
              <Store className="w-3.5 h-3.5 text-brand-400" />
              <span>Ver Vitrine</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Overview */}
        {currentTab === 'overview' && (
          <div className="space-y-8 animate-fade-in">
            <MetricCards />
            <SalesChart />
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white">Últimos Pedidos Recebidos</h3>
                <button
                  onClick={() => setCurrentTab('orders')}
                  className="text-xs text-brand-400 hover:text-brand-300 font-semibold"
                >
                  Ver todos os pedidos →
                </button>
              </div>
              <OrderTable />
            </div>
          </div>
        )}

        {/* Tab 2: Products CRUD (Prompt 2) */}
        {currentTab === 'products' && (
          <div className="animate-fade-in">
            <ProductTable />
          </div>
        )}

        {/* Tab 3: Orders Management */}
        {currentTab === 'orders' && (
          <div className="animate-fade-in">
            <OrderTable />
          </div>
        )}

        {/* Tab 4: Settings */}
        {currentTab === 'settings' && (
          <div className="max-w-2xl animate-fade-in">
            <form onSubmit={handleSaveSettings} className="space-y-6 glass-card p-8 rounded-3xl border border-slate-800">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <SettingsIcon className="w-5 h-5 text-brand-400" />
                <span>Preferências Globais do E-commerce</span>
              </h3>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Nome da Loja</label>
                  <input
                    type="text"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-brand-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">
                      Valor Mínimo para Frete Grátis (R$)
                    </label>
                    <input
                      type="number"
                      value={freeShippingThreshold}
                      onChange={(e) => setFreeShippingThreshold(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-brand-500"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">
                      Desconto no PIX (%)
                    </label>
                    <input
                      type="number"
                      value={pixDiscountPercent}
                      onChange={(e) => setPixDiscountPercent(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-brand-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">
                    E-mail para Notificações de Vendas
                  </label>
                  <input
                    type="email"
                    value={notificationEmail}
                    onChange={(e) => setNotificationEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-brand-500"
                  />
                </div>

                <div className="pt-2">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={enablePixDiscount}
                      onChange={(e) => setEnablePixDiscount(e.target.checked)}
                      className="rounded bg-slate-950 border-slate-700 text-brand-600 focus:ring-brand-500 w-4 h-4 cursor-pointer"
                    />
                    <span className="font-semibold text-slate-200">
                      Oferecer desconto automático para pagamentos instantâneos via PIX
                    </span>
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-glow-brand transition-all"
                >
                  Salvar Preferências
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
};
