import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Expertise from './components/Expertise';
import Solutions from './components/Solutions';
import Cases from './components/Cases';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-takana-primary font-sans text-white selection:bg-takana-highlight selection:text-takana-primary">
      <Header />
      
      <main>
        <Hero />
        
        <PainPoints />

        <Expertise />
        
        <Solutions />
        
        <Cases />

        {/* CTA / Contact Section Wrapper */}
        <section className="py-24 bg-[#080d14] relative border-t border-white/5">
          <div className="container mx-auto px-6 md:px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="text-white">
                <span className="text-takana-highlight text-sm font-bold uppercase tracking-wider mb-2 block">Comece agora</span>
                <h2 className="text-4xl md:text-5xl font-semibold mb-6 leading-tight">
                    Vamos transformar seu marketing em <span className="text-takana-highlight">máquina de vendas</span>?
                </h2>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed max-w-lg">
                  Agende um diagnóstico gratuito e descubra onde estão os gargalos que impedem sua empresa de escalar.
                </p>
                
                <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/5">
                        <div className="text-3xl font-bold text-takana-highlight">01</div>
                        <div>
                            <div className="font-semibold text-white">Análise Gratuita</div>
                            <div className="text-sm text-gray-400">Sem compromisso financeiro inicial.</div>
                        </div>
                    </div>
                     <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/5">
                        <div className="text-3xl font-bold text-takana-highlight">02</div>
                        <div>
                            <div className="font-semibold text-white">Plano Personalizado</div>
                            <div className="text-sm text-gray-400">Estratégia desenhada para o seu mercado.</div>
                        </div>
                    </div>
                </div>
              </div>

              <div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;