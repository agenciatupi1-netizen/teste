import React from 'react';
import { Target, XCircle, TrendingDown, EyeOff } from 'lucide-react';

const PainPoints: React.FC = () => {
  const problems = [
    { icon: Target, text: "Marketing desconectado com a proposta do time comercial." },
    { icon: EyeOff, text: "Apresentação visual desatualizada e sem impacto." },
    { icon: XCircle, text: "Leads fora do perfil ideal que não avançam no funil." },
    { icon: TrendingDown, text: "Dificuldade para visualizar o processo de vendas como um todo." }
  ];

  return (
    <section className="py-24 bg-takana-primary relative overflow-hidden">
        {/* Watermark Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
            <span className="text-[200px] font-bold text-white/[0.02] whitespace-nowrap">TAKANA TAKANA</span>
        </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-4">Entendemos o que está travando seu crescimento</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-white max-w-4xl mx-auto leading-tight">
            Você já investiu em marketing, mas não conseguiu transformar esse esforço em <span className="text-takana-highlight">vendas reais?</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {problems.map((item, index) => (
            <div 
              key={index} 
              className="flex items-center gap-4 bg-white/[0.03] border border-white/5 rounded-full px-6 py-4 hover:border-takana-highlight/30 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-takana-highlight/10 flex items-center justify-center shrink-0">
                <div className="w-2 h-2 rounded-full bg-takana-highlight"></div>
              </div>
              <span className="text-gray-300 text-sm md:text-base">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainPoints;