import React from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, LayoutTemplate, Settings2, Sparkles, Compass } from 'lucide-react'

export default function Process() {
  const steps = [
    {
      number: '01',
      icon: MessageSquare,
      title: 'Briefing Exclusivo',
      description: 'Reunião imersiva presencial em nosso estúdio ou em seu espaço para compreendermos suas necessidades, referências estéticas e aspirações de estilo de vida.'
    },
    {
      number: '02',
      icon: LayoutTemplate,
      title: 'Estudo Preliminar & 3D',
      description: 'Estudos de layout e renderizações tridimensionais fotorrealistas. Você visualizará com precisão cirúrgica a volumetria, iluminação e texturas antes da execução.'
    },
    {
      number: '03',
      icon: Settings2,
      title: 'Detalhamento Executivo',
      description: 'Desenho de plantas técnicas de marcenaria, marmoraria, paginação de pisos e iluminação, assegurando precisão absoluta para a execução por construtores.'
    },
    {
      number: '04',
      icon: Compass,
      title: 'Curadoria & Acompanhamento',
      description: 'Escolha refinada de mobiliários, obras de arte, acabamentos de tecido e visitas técnicas periódicas à obra para garantir a fidelidade do projeto.'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  }

  return (
    <section id="metodo" className="py-24 bg-[#F4F2EE] relative overflow-hidden">
      {/* Structural ambient details */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full bg-luxury-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-accent text-xs tracking-widest font-bold uppercase text-luxury-gold">
            Método de Assinatura
          </span>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-luxury-ebony mt-2 tracking-tight">
            Como Transformamos Seu Espaço em uma Obra Prima
          </h2>
          <p className="font-sans text-sm text-luxury-charcoal/60 max-w-xl mx-auto mt-4">
            Uma jornada de criação tranquila, organizada e de alta qualidade do conceito inicial até a entrega das chaves.
          </p>
        </div>

        {/* Timeline Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step, index) => {
            const IconComponent = step.icon
            return (
              <motion.div
                key={step.number}
                variants={cardVariants}
                className="relative bg-luxury-alabaster rounded-3xl p-8 border border-luxury-gold/15 shadow-premium hover:shadow-floating transition-all duration-300 group"
              >
                {/* Connector Line for Desktop */}
                {index < 3 && (
                  <div className="hidden lg:block absolute top-10 -right-4 w-8 h-[1px] bg-luxury-gold/30 z-10" />
                )}

                {/* Step Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-2xl bg-luxury-sand flex items-center justify-center text-luxury-gold border border-luxury-gold/5 transition-transform duration-300 group-hover:scale-110">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="font-heading text-2xl font-black text-luxury-gold/30 select-none group-hover:text-luxury-gold transition-colors duration-300">
                    {step.number}
                  </span>
                </div>

                {/* Step Body */}
                <h3 className="font-heading font-bold text-base text-luxury-ebony mb-3 tracking-wide">
                  {step.title}
                </h3>
                <p className="font-sans text-xs text-luxury-charcoal/70 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
