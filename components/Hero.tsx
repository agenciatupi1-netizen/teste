import React from 'react';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex flex-col justify-end pb-20 overflow-hidden bg-takana-primary">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop" 
          alt="Office Meeting" 
          className="w-full h-full object-cover opacity-40 grayscale"
        />
        {/* Gradient Overlay for Text Readability - Matches reference bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-takana-primary via-takana-primary/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-takana-primary via-takana-primary/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-end justify-between gap-12">
        {/* Main Headline */}
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.1] mb-2 tracking-tight">
            Vendas difíceis pedem <br/>
            <span className="text-takana-highlight text-glow">marketing inteligente</span>
          </h1>
        </div>

        {/* Subtext */}
        <div className="max-w-md mb-2">
          <p className="text-gray-400 text-sm md:text-base leading-relaxed border-l border-takana-highlight pl-4">
            Para empresas que buscam conquistar mais participação de mercado, a Takana estrutura um marketing inteligente que gera reconhecimento e conquista a confiança dos clientes.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;