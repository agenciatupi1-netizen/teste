import React from 'react';
import Button from './Button';
import { CheckCircle2 } from 'lucide-react';

const Solutions: React.FC = () => {
  const solutions = [
    {
      id: "01.",
      title: "Consultoria Estratégica",
      subtitle: "Diagnóstico e Planejamento",
      description: "Uma jornada de 90 dias que analisa em profundidade, define o posicionamento e organiza o marketing da sua empresa para atrair os clientes certos e preparar a base para crescimento consistente.",
      features: ["Análise de Mercado", "Planejamento de Canais", "Definição de KPIs"]
    },
    {
      id: "02.",
      title: "Performance & Tráfego",
      subtitle: "Gestão de Mídia Paga",
      description: "Gestão completa de campanhas em Google Ads, Meta Ads e LinkedIn. Focamos em trazer leads qualificados para o seu time comercial, otimizando o custo por aquisição diariamente.",
      features: ["Otimização de ROI", "Setup de Rastreamento", "Relatórios em Tempo Real"]
    },
    {
      id: "03.",
      title: "Ecossistema Completo",
      subtitle: "Gestão de Marketing 360",
      description: "Gestão completa de marketing com a equipe Takana, transformando estratégia em operação integrada que conecta marketing e vendas em ritmo de alta performance.",
      features: ["Automações e Chatbots", "Criação de Landing Pages", "Design Gráfico", "Inbound Marketing"]
    }
  ];

  return (
    <section id="solucoes" className="py-24 bg-takana-primary">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
            <span className="text-gray-500 text-xs uppercase tracking-widest">Nossas Soluções</span>
            <h2 className="text-3xl md:text-5xl font-semibold text-white mt-4">
                Como fazemos <br/> <span className="text-takana-highlight">marketing inteligente</span>
            </h2>
        </div>

        <div className="flex flex-col gap-8">
            {solutions.map((solution, index) => (
                <div key={index} className="group bg-[#0b121b] border border-white/5 rounded-2xl p-8 md:p-12 hover:border-takana-highlight/20 transition-all duration-500">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
                        
                        {/* Title Section */}
                        <div className="flex-1">
                            <h3 className="text-3xl md:text-4xl font-semibold text-white mb-2">{solution.title}</h3>
                            <p className="text-gray-400 text-sm uppercase tracking-wider mb-6">{solution.subtitle}</p>
                            
                            <div className="text-[80px] md:text-[100px] leading-none font-bold text-takana-highlight opacity-90 tracking-tighter">
                                {solution.id}
                            </div>
                        </div>

                        {/* Description Section */}
                        <div className="flex-1 pt-4">
                            <p className="text-gray-400 leading-relaxed text-lg mb-8">
                                <strong className="text-white block mb-1">{solution.description.split(" ").slice(0,5).join(" ")}...</strong>
                                {solution.description}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                                {solution.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-2 text-sm text-gray-500">
                                        <div className="w-4 h-4 rounded-full border border-takana-highlight/30 flex items-center justify-center">
                                            <div className="w-1.5 h-1.5 bg-takana-highlight rounded-full"></div>
                                        </div>
                                        {feature}
                                    </div>
                                ))}
                            </div>

                            <a href="#contato">
                                <Button variant="highlight" withArrow size="sm" className="w-full md:w-auto">
                                    Agendar Conversa
                                </Button>
                            </a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;