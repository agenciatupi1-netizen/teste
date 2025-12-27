import React from 'react';
import Button from './Button';

const Cases: React.FC = () => {
  const clients = [
    { name: "TechFlow", logo: "TF" },
    { name: "NorteSul", logo: "NS" },
    { name: "Vanguarda", logo: "VG" },
    { name: "Elevate", logo: "EL" },
  ];

  const projects = [
    {
      title: "TechFlow B2B",
      desc: "Um sucesso em vendas de tecnologias SaaS",
      image: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?q=80&w=2670&auto=format&fit=crop"
    },
    {
      title: "Grupo Deboni",
      desc: "8 anos de parceria no mercado financeiro",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop"
    },
    {
      title: "EcoCycle",
      desc: "Aumento de share no nicho de reciclagem",
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2670&auto=format&fit=crop"
    }
  ];

  return (
    <section id="cases" className="py-24 bg-[#050a10] border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="mb-20">
            <h2 className="text-3xl md:text-5xl font-semibold text-white mb-6">
                Projetos de marketing onde <br/> método vira <span className="text-gray-500">resultado</span>
            </h2>
            <p className="text-gray-400 max-w-2xl text-lg">
                Já estruturamos projetos de marketing para empresas que precisavam crescer com previsibilidade e eficiência. <strong className="text-white">Não vendemos ilusão.</strong> Construímos estruturas que sustentam crescimento com dados reais.
            </p>

            <div className="flex flex-wrap gap-8 mt-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                {/* Simulated Logos */}
                {clients.map((c, i) => (
                    <div key={i} className="text-2xl font-bold font-serif text-white border border-white/20 px-6 py-2 rounded">
                        {c.name}
                    </div>
                ))}
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
                <div key={index} className="group relative bg-[#0b121b] rounded-xl overflow-hidden border border-white/5">
                    <div className="aspect-[4/3] overflow-hidden opacity-80 group-hover:opacity-100 transition-opacity">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    
                    <div className="p-8 relative">
                        <h3 className="text-2xl font-semibold text-white mb-2">{project.title}</h3>
                        <p className="text-sm text-gray-500 mb-6">{project.desc}</p>
                        
                        <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                            <span className="text-takana-highlight text-sm font-medium">Ver case completo</span>
                            <div className="w-8 h-8 rounded-full bg-takana-highlight flex items-center justify-center text-takana-primary transform -rotate-45 group-hover:rotate-0 transition-transform">
                                →
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
};

export default Cases;