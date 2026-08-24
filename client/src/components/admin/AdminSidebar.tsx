import React from 'react';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Store,
  ShieldCheck,
  TrendingUp,
  Settings,
  LogOut
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

export type AdminTab = 'overview' | 'products' | 'orders' | 'settings';

interface AdminSidebarProps {
  currentTab: AdminTab;
  setCurrentTab: (tab: AdminTab) => void;
  onExitAdmin: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  currentTab,
  setCurrentTab,
  onExitAdmin
}) => {
  const { user, switchRole } = useAuthStore();

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Visão Geral & Métricas', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'products', label: 'Gestão de Produtos', icon: <Package className="w-4 h-4" /> },
    { id: 'orders', label: 'Gestão de Pedidos', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'settings', label: 'Configurações da Loja', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-full lg:w-64 bg-slate-950 border-b lg:border-b-0 lg:border-r border-slate-800/80 p-5 flex flex-col justify-between shrink-0">
      <div className="space-y-6">
        {/* Admin Brand Tag */}
        <div className="flex items-center gap-3 px-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 p-0.5 shadow-glow-brand">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-brand-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-sm text-white">NEXUS</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30 uppercase">
                Admin
              </span>
            </div>
            <p className="text-[10px] text-slate-400">Painel de Controle</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-3 py-1">
            Menu Principal
          </p>
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-600/15 text-brand-400 border border-brand-500/30 shadow-glow-brand'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer / User Profile & Exit to Storefront */}
      <div className="pt-6 border-t border-slate-800/80 space-y-3 mt-6 lg:mt-0">
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded-lg object-cover ring-1 ring-brand-500/50"
          />
          <div className="flex-1 min-w-0 text-left">
            <h4 className="text-xs font-bold text-white truncate">{user.name}</h4>
            <span className="text-[10px] text-brand-400 font-medium">Administrador</span>
          </div>
        </div>

        <button
          onClick={onExitAdmin}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-800 hover:border-slate-700 transition-colors"
        >
          <Store className="w-4 h-4 text-brand-400" />
          <span>Voltar para a Loja</span>
        </button>
      </div>
    </aside>
  );
};
