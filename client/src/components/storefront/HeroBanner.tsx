import React from 'react';
import { Sparkles, Shield, Zap, RefreshCw, Award, ArrowRight } from 'lucide-react';
import { useProductStore } from '../../store/useProductStore';

export const HeroBanner: React.FC = () => {
  const { setSelectedCategory } = useProductStore();

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 p-8 sm:p-12 mb-10 shadow-2xl">
      {/* Background Decorative Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/15 border border-brand-500/30 text-brand-300 text-xs font-semibold mb-4 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-brand-400" />
          <span>Coleção Exclusiva Tech & High-End 2026</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight sm:leading-none mb-4">
          Descubra a Nova Era da <span className="text-gradient">Tecnologia Premium</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-300 mb-8 leading-relaxed">
          Equipamentos de alta performance, periféricos de precisão e gadgets inteligentes com design refinado, garantia nacional e entrega ultra-rápida.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => setSelectedCategory('Áudio & Música')}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm shadow-glow-brand transition-all transform active:scale-95"
          >
            <span>Explorar Coleção</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setSelectedCategory('Todos')}
            className="px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 font-semibold text-xs sm:text-sm border border-slate-700 transition-all"
          >
            Ver Todos os Produtos
          </button>
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-slate-800/80 text-brand-400 border border-slate-700/50">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">PIX com 5% OFF</h4>
            <p className="text-[11px] text-slate-400">Aprovação imediata</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-slate-800/80 text-emerald-400 border border-slate-700/50">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">Garantia 12 Meses</h4>
            <p className="text-[11px] text-slate-400">Suporte prioritário</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-slate-800/80 text-amber-400 border border-slate-700/50">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">Produtos Originais</h4>
            <p className="text-[11px] text-slate-400">Certificação oficial</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-slate-800/80 text-sky-400 border border-slate-700/50">
            <RefreshCw className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">Troca Grátis 30 Dias</h4>
            <p className="text-[11px] text-slate-400">Sem burocracia</p>
          </div>
        </div>
      </div>
    </div>
  );
};
