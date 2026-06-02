import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Compass, CheckCircle2 } from 'lucide-react'

export default function BentoLocal() {
  const latitude = -23.71404
  const longitude = -46.547306
  const mapUrl = `https://maps.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`
  const whatsappUrl = 'https://wa.me/5511971344600'
  const materialsImg = '/images/img_1.jpg'

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
    }
  }

  return (
    <section id="localizacao" className="py-24 bg-[#F4F2EE] relative overflow-hidden">
      {/* Background Decorative Details */}
      <div className="absolute top-1/2 left-0 w-[30vw] h-[30vw] rounded-full bg-luxury-gold/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-12 text-center lg:text-left">
          <span className="font-accent text-xs tracking-widest font-bold uppercase text-luxury-gold">
            Boutique Studio
          </span>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-luxury-ebony mt-2 tracking-tight">
            Presença & Exclusividade Local
          </h2>
          <p className="font-sans text-sm text-luxury-charcoal/60 max-w-xl mt-3">
            Atendimento presencial personalizado no coração de São Bernardo do Campo. Visite nosso estúdio ou agende uma reunião em sua residência.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px] md:auto-rows-[230px] lg:auto-rows-[220px]">
          
          {/* Card 1: Google Maps IFrame (Rule-compliant) */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden shadow-premium bg-luxury-alabaster border border-luxury-gold/10 relative"
          >
            <iframe 
              className="w-full h-full rounded-2xl shadow-xl border-0 min-h-[300px]" 
              loading="lazy" 
              src={mapUrl}
              title="Milena Cardoso - Localização no Google Maps"
              allowFullScreen
            />
          </motion.div>

          {/* Card 2: Sales Pitch (Dominance Copy) */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="md:col-span-1 md:row-span-2 bg-luxury-ebony text-luxury-alabaster p-8 rounded-3xl flex flex-col justify-between shadow-floating relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-36 h-36 rounded-full bg-luxury-gold/10 blur-2xl pointer-events-none" />
            
            <div>
              <div className="w-8 h-8 rounded-full bg-luxury-gold/20 flex items-center justify-center text-luxury-gold mb-6">
                <Compass className="w-4 h-4" />
              </div>
              <h3 className="font-heading font-bold text-xl lg:text-2xl tracking-tight leading-snug mb-4">
                Por que a Milena Cardoso domina o mercado em São Bernardo do Campo
              </h3>
              <ul className="space-y-3 font-sans text-xs text-luxury-alabaster/70">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-luxury-gold shrink-0 mt-0.5" />
                  <span><strong>Proximidade Real:</strong> Localizada no Centro de SBC, facilitando o acompanhamento de obras semanais.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-luxury-gold shrink-0 mt-0.5" />
                  <span><strong>Rede de Fornecedores:</strong> Parcerias de elite com as melhores marcenarias e marmorarias do ABC Paulista.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-luxury-gold shrink-0 mt-0.5" />
                  <span><strong>Selo de Qualidade:</strong> Projetos com padrão internacional e soluções arquitetônicas sob medida.</span>
                </li>
              </ul>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center bg-luxury-gold hover:bg-luxury-goldDark text-luxury-ebony px-5 py-3 rounded-xl font-accent text-[11px] uppercase tracking-wider font-bold transition-all duration-300 w-full"
            >
              Iniciar Meu Projeto
            </a>
          </motion.div>

          {/* Card 3: Address and Contact Details */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="md:col-span-1 bg-luxury-alabaster p-6 rounded-3xl border border-luxury-gold/10 flex flex-col justify-between shadow-premium"
          >
            <div>
              <span className="font-accent text-[9px] tracking-widest font-semibold uppercase text-luxury-gold">Endereço</span>
              <div className="flex items-start gap-2.5 mt-2">
                <MapPin className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                <p className="font-sans text-xs text-luxury-charcoal leading-relaxed">
                  R. Silva Jardim, 187 • Sala 173<br />
                  Centro • São Bernardo do Campo - SP<br />
                  CEP 09715-090
                </p>
              </div>
            </div>
            <div className="border-t border-luxury-gold/10 pt-4 flex items-center justify-between">
              <span className="font-accent text-[10px] text-luxury-charcoal/60">Agende sua visita</span>
              <a 
                href={whatsappUrl} 
                className="font-accent text-xs font-bold text-luxury-gold hover:text-luxury-goldDark flex items-center gap-1 transition-colors"
              >
                Como chegar →
              </a>
            </div>
          </motion.div>

          {/* Card 4: Operating Hours */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="md:col-span-1 bg-luxury-alabaster p-6 rounded-3xl border border-luxury-gold/10 flex flex-col justify-between shadow-premium"
          >
            <div>
              <span className="font-accent text-[9px] tracking-widest font-semibold uppercase text-luxury-gold">Atendimento</span>
              <div className="flex items-start gap-2.5 mt-2">
                <Clock className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-sans text-xs text-luxury-charcoal font-semibold">Segunda a Sexta-feira</p>
                  <p className="font-sans text-xs text-luxury-charcoal/70">09:00 às 18:00 (Com hora marcada)</p>
                  <p className="font-sans text-xs text-luxury-charcoal font-semibold mt-2">Sábados</p>
                  <p className="font-sans text-xs text-luxury-charcoal/70">09:00 às 13:00</p>
                </div>
              </div>
            </div>
            <div className="border-t border-luxury-gold/10 pt-4 flex items-center justify-between">
              <span className="font-accent text-[10px] text-luxury-charcoal/60">WhatsApp</span>
              <a 
                href="tel:+5511971344600" 
                className="font-sans text-xs font-bold text-luxury-charcoal hover:text-luxury-gold"
              >
                +55 (11) 97134-4600
              </a>
            </div>
          </motion.div>

          {/* Card 5: Textures image accent (Rule-compliant) */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="md:col-span-1 rounded-3xl overflow-hidden shadow-premium relative group border border-luxury-gold/10"
          >
            <img 
              src={materialsImg} 
              alt="Amostras de tecidos e madeiras premium" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-ebony/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="font-accent text-[8px] tracking-widest font-semibold uppercase text-luxury-gold">Curadoria</span>
              <p className="font-heading text-xs font-bold text-luxury-alabaster tracking-wide">Amostras e Acabamentos Nobres</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
