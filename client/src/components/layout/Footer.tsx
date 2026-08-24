import React from 'react';
import { ShieldCheck, Lock, Truck, CreditCard, Sparkles, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 text-xs mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-500 p-0.5 shadow-glow-brand">
                <div className="w-full h-full bg-slate-950 rounded-[9px] flex items-center justify-center">
                  <span className="font-extrabold text-sm text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent-400">N</span>
                </div>
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white">NEXUS Store</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Plataforma de e-commerce de última geração focada em alta performance, experiência fluida e tecnologia de ponta.
            </p>
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs">
              <Lock className="w-3.5 h-3.5" />
              <span>Ambiente 100% Seguro</span>
            </div>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Categorias em Alta
            </h4>
            <ul className="space-y-2">
              <li><a href="#catalog-section" className="hover:text-brand-400 transition-colors">Áudio & Fones ANC</a></li>
              <li><a href="#catalog-section" className="hover:text-brand-400 transition-colors">Smartwatches & Wearables</a></li>
              <li><a href="#catalog-section" className="hover:text-brand-400 transition-colors">Monitores OLED & Periféricos</a></li>
              <li><a href="#catalog-section" className="hover:text-brand-400 transition-colors">Câmeras & Drones 4K</a></li>
            </ul>
          </div>

          {/* Col 3: Customer Service */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Atendimento & Suporte
            </h4>
            <ul className="space-y-2">
              <li><span className="text-slate-300">Central de Ajuda:</span> 0800 123 4567</li>
              <li><span className="text-slate-300">E-mail:</span> suporte@nexus-store.com</li>
              <li><span className="text-slate-300">Horário:</span> Seg a Sex das 08h às 20h</li>
              <li><span className="text-slate-300">Política de Troca:</span> 30 dias sem custos</li>
            </ul>
          </div>

          {/* Col 4: Payment Methods & Security */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Formas de Pagamento
            </h4>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] font-semibold text-emerald-400">
                PIX (-5% OFF)
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] font-medium text-slate-300">
                Visa / Master (12x)
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] font-medium text-slate-300">
                Boleto Bancário
              </span>
            </div>

            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
              Certificados
            </h4>
            <div className="flex items-center gap-3 text-slate-400 text-[11px]">
              <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> SSL 256-bit</span>
              <span className="flex items-center gap-1"><Sparkles className="w-3.5 h-3.5 text-brand-400" /> PCI-DSS Compliant</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 NEXUS Store Inc. Todos os direitos reservados.</p>
          <div className="flex items-center gap-1">
            <span>Desenvolvido com tecnologia de ponta para portfólio Full-Stack</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
