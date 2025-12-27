import React from 'react';
import Button from './Button';

const Expertise: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-[#080d14]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="bg-[#0b121b] rounded-3xl p-8 md:p-12 border border-white/5 flex flex-col lg:flex-row gap-12 items-center">
            
            {/* Image Side */}
            <div className="w-full lg:w-1/2 relative">
                <div className="aspect-[4/5] rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 relative">
                    <img 
                        src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2574&auto=format&fit=crop" 
                        alt="Especialista Takana" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b121b] via-transparent to-transparent opacity-60"></div>
                </div>
            </div>

            {/* Content Side */}
            <div className="w-full lg:w-1/2 space-y-8">
                <h2 className="text-4xl md:text-5xl font-semibold text-white leading-tight">
                    Marketing conduzido com <span className="text-takana-highlight">expertise prática</span>
                </h2>

                <div className="space-y-6 text-gray-400 leading-relaxed">
                    <p>
                        A <strong className="text-white">Takana</strong> nasceu da necessidade de unir dados e criatividade. No mercado atual, retorno não é sorte, é regra.
                    </p>
                    <p>
                        Reunimos profissionais especializados para guiar empresas que precisam destravar o crescimento, <strong className="text-white">alinhando marketing e comercial</strong>, facilitando decisões e garantindo a execução com indicadores claros.
                    </p>
                    <p>
                        Vamos conversar sobre como estruturar essa jornada no seu negócio.
                    </p>
                </div>

                <a href="#contato" className="inline-block">
                    <Button variant="highlight" withArrow size="lg">
                        Agendar Conversa Estratégica
                    </Button>
                </a>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Expertise;