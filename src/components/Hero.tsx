import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Star, Shield, Award, MapPin } from 'lucide-react'

export default function Hero() {
  const whatsappUrl = 'https://wa.me/5511971344600'
  const heroImageSrc = '/images/img_2.jpg'

  // Text Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  }

  return (
    <section className="relative w-full h-screen min-h-[620px] max-h-[900px] flex items-center bg-[#FAF9F6] overflow-hidden pt-16 lg:pt-20">
      {/* Structural Ambient Lights */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full bg-[#C5A880]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] rounded-full bg-[#C5A880]/3 blur-[100px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center h-full">
        {/* Left Column: Sniper Copy Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center h-full z-10 py-4"
        >
          {/* Tag Local Exclusiva */}
          <motion.div 
            variants={itemVariants} 
            className="inline-flex items-center gap-2 border border-luxury-gold/20 bg-luxury-sand/40 py-1.5 px-3.5 rounded-full w-fit mb-4"
          >
            <MapPin className="w-3.5 h-3.5 text-luxury-gold" />
            <span className="font-accent text-[10px] tracking-widest font-semibold uppercase text-luxury-goldDark">
              Centro • São Bernardo do Campo
            </span>
          </motion.div>

          {/* H1: Restricted in size (max text-5xl on desktop) and containing local copy */}
          <motion.h1 
            variants={itemVariants}
            className="font-heading font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.1] tracking-tight text-luxury-ebony mb-4"
          >
            A única Designer de Interiores da <span className="text-luxury-gold">Rua Silva Jardim</span> que entrega Padrão Europeu em <span className="underline decoration-luxury-gold/40 underline-offset-4">São Bernardo do Campo</span>
          </motion.h1>

          {/* Subtle maximum height copy */}
          <motion.p 
            variants={itemVariants}
            className="font-sans text-sm md:text-base text-luxury-charcoal/70 max-w-lg mb-6 leading-relaxed"
          >
            Projetos residenciais e corporativos de altíssimo padrão sob medida. Unimos sofisticação minimalista, funcionalidade arquitetônica e curadoria de materiais nobres para transformar sua propriedade em uma obra prima.
          </motion.p>

          {/* Action CTAs */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6"
          >
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 bg-luxury-ebony hover:bg-luxury-gold text-luxury-alabaster hover:text-luxury-ebony px-7 py-3.5 rounded-full font-accent text-xs uppercase tracking-widest font-semibold shadow-premium hover:shadow-floating transition-all duration-300 border border-luxury-ebony hover:border-luxury-gold"
            >
              Agendar Visita Exclusiva
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            
            <a
              href="#portfolio"
              className="flex items-center justify-center gap-2 border border-luxury-charcoal/10 hover:border-luxury-ebony bg-transparent hover:bg-luxury-sand/20 text-luxury-charcoal hover:text-luxury-ebony px-7 py-3.5 rounded-full font-accent text-xs uppercase tracking-widest font-semibold transition-all duration-300"
            >
              Ver Portfólio
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 gap-4 border-t border-luxury-gold/10 pt-5 max-w-md"
          >
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-luxury-gold shrink-0" />
              <span className="font-accent text-[11px] font-medium text-luxury-charcoal/80">Projetos Autorais Exclusivos</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-luxury-gold shrink-0" />
              <span className="font-accent text-[11px] font-medium text-luxury-charcoal/80">Acompanhamento Premium</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Hero Showcase Media with Apple Glassmorphic Google Maps Rating Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="relative h-[42vh] lg:h-[65vh] w-full flex items-center justify-center z-10 py-2 lg:py-0"
        >
          {/* Architectural Framing Elements */}
          <div className="absolute inset-0 border border-luxury-gold/20 rounded-[32px] translate-x-2 translate-y-2 pointer-events-none" />
          
          <div className="relative w-full h-full rounded-[30px] overflow-hidden shadow-floating group">
            {/* Real high quality image placeholder (URL structure exact copy as requested) */}
            <img 
              src={heroImageSrc} 
              alt="Milena Cardoso Design de Interiores SBC" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            
            {/* Premium Subtle Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-ebony/35 via-transparent to-transparent pointer-events-none" />

            {/* Apple Liquid Glassmorphism Review Card */}
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card absolute bottom-5 left-5 right-5 sm:left-6 sm:right-auto sm:max-w-[320px] p-4 rounded-2xl flex flex-col gap-1.5 pointer-events-auto border border-luxury-alabaster/40 shadow-floating"
            >
              <div className="flex items-center gap-1 text-[#F2C94C]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current stroke-none" />
                ))}
                <span className="font-accent text-xs font-bold text-luxury-ebony ml-1">5.0</span>
              </div>
              <p className="font-sans text-xs text-luxury-charcoal/90 leading-tight">
                ⭐ <strong>5.0 (Baseado em 1 avaliação no Google)</strong>
              </p>
              <p className="font-accent text-[9px] text-luxury-charcoal/60 uppercase tracking-wider font-semibold">
                Milena Cardoso Designer de Interiores
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
