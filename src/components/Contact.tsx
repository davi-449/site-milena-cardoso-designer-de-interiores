import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, HelpCircle, ChevronDown } from 'lucide-react'
import confetti from 'canvas-confetti'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    propertyType: 'Residencial',
    message: ''
  })
  
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Confetti effect to trigger the "WOW" factor
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C5A880', '#151617', '#FAF9F6']
    })

    // Construct WhatsApp Link
    const baseMessage = `Olá Milena Cardoso, gostaria de solicitar um orçamento exclusivo de Interiores.
• Nome: ${formData.name}
• Telefone: ${formData.phone}
• Tipo de Imóvel: ${formData.propertyType}
• Mensagem: ${formData.message}`

    const encodedMessage = encodeURIComponent(baseMessage)
    const whatsappUrl = `https://wa.me/5511971344600?text=${encodedMessage}`

    // Redirect after a brief delay for user to see the confetti
    setTimeout(() => {
      window.open(whatsappUrl, '_blank')
    }, 1200)
  }

  const faqs = [
    {
      question: 'Qual é o valor médio investido nos projetos?',
      answer: 'Os projetos são desenhados de forma 100% personalizada. Os valores variam conforme o tamanho da propriedade e o nível de personalização e marcenaria envolvidos. Entre em contato para receber uma estimativa inicial.'
    },
    {
      question: 'Como funciona o acompanhamento de obras?',
      answer: 'Realizamos visitas técnicas programadas à obra para esclarecer dúvidas dos fornecedores e conferir a fidelidade das medidas, garantindo que o que foi projetado em 3D seja executado na realidade.'
    },
    {
      question: 'Vocês atendem fora de São Bernardo do Campo?',
      answer: 'Atendemos presencialmente em todo o ABC Paulista e na região metropolitana de São Paulo. Para outras localidades ou projetos internacionais, desenvolvemos o formato online.'
    }
  ]

  return (
    <section id="contato" className="py-24 bg-[#F4F2EE] relative overflow-hidden">
      {/* Decorative radial gradients */}
      <div className="absolute top-0 left-1/4 w-[35vw] h-[35vw] rounded-full bg-luxury-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Side: Contact Information & FAQ (5 cols) */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <span className="font-accent text-xs tracking-widest font-bold uppercase text-luxury-gold">
                Atendimento Personalizado
              </span>
              <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-luxury-ebony mt-2 tracking-tight">
                Vamos Criar Algo Extraordinário Juntos
              </h2>
              <p className="font-sans text-sm text-luxury-charcoal/60 mt-4 leading-relaxed">
                Preencha o formulário para direcionar seu atendimento ou entre em contato diretamente pelos canais oficiais de suporte.
              </p>
            </div>

            {/* Contacts details */}
            <div className="space-y-4 font-sans text-sm">
              <div className="flex items-center gap-4 bg-luxury-alabaster/80 p-4 rounded-2xl border border-luxury-gold/10">
                <div className="w-10 h-10 rounded-xl bg-luxury-sand flex items-center justify-center text-luxury-gold">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-accent font-bold text-luxury-gold">Telefone & WhatsApp</p>
                  <a href="https://wa.me/5511971344600" className="text-luxury-ebony hover:text-luxury-gold font-semibold transition-colors">
                    +55 (11) 97134-4600
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-luxury-alabaster/80 p-4 rounded-2xl border border-luxury-gold/10">
                <div className="w-10 h-10 rounded-xl bg-luxury-sand flex items-center justify-center text-luxury-gold">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-accent font-bold text-luxury-gold">E-mail Corporativo</p>
                  <a href="mailto:contato@milenacardoso.com.br" className="text-luxury-ebony hover:text-luxury-gold font-semibold transition-colors">
                    contato@milenacardoso.com.br
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-luxury-alabaster/80 p-4 rounded-2xl border border-luxury-gold/10">
                <div className="w-10 h-10 rounded-xl bg-luxury-sand flex items-center justify-center text-luxury-gold">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-accent font-bold text-luxury-gold">Boutique Studio</p>
                  <p className="text-luxury-ebony font-semibold">
                    Centro, São Bernardo do Campo - SP
                  </p>
                </div>
              </div>
            </div>

            {/* Elegant FAQ list */}
            <div className="pt-6 border-t border-luxury-gold/10 space-y-4">
              <h3 className="font-heading font-bold text-lg text-luxury-ebony flex items-center gap-2 mb-4">
                <HelpCircle className="w-5 h-5 text-luxury-gold" />
                Dúvidas Frequentes
              </h3>
              
              {faqs.map((faq, i) => (
                <div 
                  key={i} 
                  className="bg-luxury-alabaster/60 rounded-2xl border border-luxury-gold/5 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-luxury-sand/20 transition-colors"
                  >
                    <span className="font-accent text-xs uppercase tracking-wider font-semibold text-luxury-charcoal">
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-luxury-gold transition-transform duration-300 ${activeFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {activeFaq === i && (
                    <div className="px-6 pb-4 font-sans text-xs text-luxury-charcoal/70 leading-relaxed border-t border-luxury-gold/5 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Interactive Form Container (7 cols) */}
          <div className="lg:col-span-7 bg-luxury-alabaster p-8 md:p-10 rounded-[32px] border border-luxury-gold/15 shadow-floating">
            <h3 className="font-heading font-bold text-xl text-luxury-ebony mb-2">
              Solicitar Briefing Inicial
            </h3>
            <p className="font-sans text-xs text-luxury-charcoal/60 mb-8">
              Preencha os campos abaixo e entraremos em contato via WhatsApp em minutos.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block font-accent text-[10px] uppercase font-bold text-luxury-gold mb-2">
                    Seu Nome Completo *
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Ex: Roberto Albuquerque"
                    className="w-full bg-[#FAF9F6] border border-luxury-gold/20 rounded-xl px-4 py-3.5 text-xs text-luxury-ebony focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block font-accent text-[10px] uppercase font-bold text-luxury-gold mb-2">
                    WhatsApp para Contato *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Ex: (11) 97134-4600"
                    className="w-full bg-[#FAF9F6] border border-luxury-gold/20 rounded-xl px-4 py-3.5 text-xs text-luxury-ebony focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="propertyType" className="block font-accent text-[10px] uppercase font-bold text-luxury-gold mb-2">
                  Tipo de Projeto *
                </label>
                <select
                  name="propertyType"
                  id="propertyType"
                  value={formData.propertyType}
                  onChange={handleInputChange}
                  className="w-full bg-[#FAF9F6] border border-luxury-gold/20 rounded-xl px-4 py-3.5 text-xs text-luxury-charcoal focus:outline-none focus:border-luxury-gold transition-all appearance-none cursor-pointer"
                >
                  <option value="Residencial">Apartamento / Casa Residencial de Alto Padrão</option>
                  <option value="Corporativo">Escritório / Consultório Comercial</option>
                  <option value="Boutique">Loja / Espaço Comercial Boutique</option>
                  <option value="Outros">Outros Projetos Especiais</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block font-accent text-[10px] uppercase font-bold text-luxury-gold mb-2">
                  Nos conte sobre o seu imóvel *
                  <span className="text-[9px] text-luxury-charcoal/40 lowercase ml-1">(metragem, cômodos, estilo preferido)</span>
                </label>
                <textarea
                  name="message"
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Ex: Tenho uma cobertura de 150m² no Centro de SBC e gostaria de reformar a área social com integração gourmet e design minimalista."
                  className="w-full bg-[#FAF9F6] border border-luxury-gold/20 rounded-xl px-4 py-3.5 text-xs text-luxury-ebony focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold transition-all resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full flex items-center justify-center gap-2 bg-luxury-ebony hover:bg-luxury-gold text-luxury-alabaster hover:text-luxury-ebony py-4 rounded-xl font-accent text-xs uppercase tracking-widest font-bold transition-all duration-300 border border-luxury-ebony hover:border-luxury-gold shadow-premium"
              >
                Solicitar Meu Briefing no WhatsApp
                <Send className="w-3.5 h-3.5" />
              </motion.button>

              <p className="text-center text-[9px] text-luxury-charcoal/40 font-sans">
                Ao clicar você será direcionado para o WhatsApp pessoal de Milena Cardoso para conclusão do agendamento.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}
