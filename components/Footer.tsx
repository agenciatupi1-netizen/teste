import React from 'react';
import { Instagram, Linkedin, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#030508] text-white pt-12 pb-8 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-sm text-gray-500">
                Todos os direitos reservados para Takana Marketing.
            </div>

            <div className="flex gap-6">
                 <a href="#" className="text-gray-500 hover:text-takana-highlight transition-colors"><Instagram size={20} /></a>
                 <a href="#" className="text-gray-500 hover:text-takana-highlight transition-colors"><Linkedin size={20} /></a>
                 <a href="#" className="text-gray-500 hover:text-takana-highlight transition-colors"><Facebook size={20} /></a>
            </div>

            <div className="text-sm text-gray-600">
                Feito com <span className="text-takana-highlight">●</span> por Takana
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;