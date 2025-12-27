import React, { useState } from 'react';
import Button from './Button';
import { Check } from 'lucide-react';

const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    revenue: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="bg-[#0b121b] border border-white/10 p-8 md:p-12 rounded-3xl text-center h-full flex flex-col justify-center items-center">
        <div className="w-20 h-20 bg-takana-highlight/20 rounded-full flex items-center justify-center mb-6">
          <Check size={40} className="text-takana-highlight" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-4">Solicitação Recebida!</h3>
        <p className="text-gray-400 mb-6">
          Entraremos em contato em breve.
        </p>
        <Button onClick={() => setSubmitted(false)} variant="outline">Voltar</Button>
      </div>
    );
  }

  return (
    <div id="contato" className="bg-[#0b121b] border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-takana-highlight/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="mb-8 relative z-10">
        <h3 className="text-2xl font-bold text-white mb-2">Agende sua Consultoria</h3>
        <p className="text-gray-400 text-sm">Preencha o formulário para receber um diagnóstico.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-500 mb-1">Nome Completo</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-3 rounded-lg bg-[#050a10] border border-white/10 text-white focus:ring-1 focus:ring-takana-highlight focus:border-takana-highlight outline-none transition-all placeholder-gray-700"
            placeholder="Seu nome"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-500 mb-1">E-mail Corporativo</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-3 rounded-lg bg-[#050a10] border border-white/10 text-white focus:ring-1 focus:ring-takana-highlight focus:border-takana-highlight outline-none transition-all placeholder-gray-700"
            placeholder="seu@email.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-500 mb-1">WhatsApp</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              className="w-full px-4 py-3 rounded-lg bg-[#050a10] border border-white/10 text-white focus:ring-1 focus:ring-takana-highlight focus:border-takana-highlight outline-none transition-all placeholder-gray-700"
              placeholder="(00) 00000-0000"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
           <div>
            <label htmlFor="company" className="block text-sm font-medium text-gray-500 mb-1">Empresa</label>
            <input
              type="text"
              id="company"
              name="company"
              className="w-full px-4 py-3 rounded-lg bg-[#050a10] border border-white/10 text-white focus:ring-1 focus:ring-takana-highlight focus:border-takana-highlight outline-none transition-all placeholder-gray-700"
              placeholder="Nome da empresa"
              value={formData.company}
              onChange={handleChange}
            />
          </div>
        </div>

        <Button type="submit" variant="highlight" fullWidth size="lg" className="mt-4">
          Solicitar Diagnóstico
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;