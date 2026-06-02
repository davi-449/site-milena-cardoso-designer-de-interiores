import React from 'react'
import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

export default function Testimonials() {
  const whatsappUrl = 'https://wa.me/5511971344600'
  const studioImg = '/images/img_9.jpg'

  return (
    <section id="estudio" className="py-24 bg-[#FAF9F6] relative overflow-hidden">
      {/* Decorative Blur Ambient */}
      <div className="absolute bottom-0 right-0 w-[30vw] h-[30vw] rounded-full bg-[#C5A880]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Philosophy and Image (7 cols on desktop) */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="font-accent text-xs tracking-widest font-bold uppercase text-luxury-gold">
                Filosofia do Estúdio
              </span>
              <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-luxury-ebony mt-2 tracking-tight">
                Espaços Que Refletem Sua Alma & Legado
              </h2>
            </div>
            
            <p className="font-sans text-sm text-luxury-charcoal/70 leading-relaxed max-w-xl">
              Acreditamos que o design de interiores de luxo vai além da estética visual pura. Trata-se de planejar a ergonomia perfeita, a harmonia térmica e acústica, e a escolha consciente de materiais nobres que envelhecem com elegância. Cada projeto assinado por Milena Cardoso é exclusivo e irreproduzível.
            </p>

            <div className="relative rounded-3xl overflow-hidden shadow-floating group h-[300px] max-w-xl">
              <img 
                src={studioImg} 
                alt="Processo criativo de design de interiores premium" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
              />
              <div className="absolute inset-0 bg-luxury-ebony/20" />
            </div>
          </div>

          {/* Right Side: Google Review Focus (5 cols on desktop) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="bg-luxury-sand/55 p-8 md:p-10 rounded-[32px] border border-luxury-gold/15 relative shadow-premium flex flex-col justify-between h-full"
            >
              {/* Gold Quote Icon */}
              <div className="absolute -top-5 right-10 w-10 h-10 rounded-full bg-luxury-gold flex items-center justify-center text-luxury-alabaster shadow-premium">
                <Quote className="w-4 h-4 fill-current" />
              </div>

              <div>
                {/* Stars and Rating */}
                <div className="flex items-center gap-1 text-[#F2C94C] mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-current stroke-none" />
                  ))}
                  <span className="font-accent text-xs font-bold text-luxury-ebony ml-2">5.0 / 5</span>
                </div>

                {/* Testimonial Quote */}
                <p className="font-sans text-sm italic text-luxury-charcoal/90 leading-relaxed mb-6">
                  "A Milena é uma profissional simplesmente impecável! Desde o primeiro atendimento até o detalhamento final das plantas executivas, ela captou perfeitamente nossa essência e entregou um apartamento maravilhoso no centro de SBC. Super recomendada!"
                </p>

                {/* Author Info */}
                <div>
                  <h4 className="font-heading text-sm font-extrabold text-luxury-ebony">
                    Bianca M.
                  </h4>
                  <p className="font-accent text-[10px] text-luxury-gold font-bold uppercase tracking-wider">
                    Cliente Residencial • Centro, SBC
                  </p>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="border-t border-luxury-gold/10 mt-8 pt-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="font-accent text-[9px] text-luxury-charcoal/60 uppercase tracking-widest font-semibold">
                    Avaliação Verificada via Google Maps
                  </span>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-accent text-[10px] font-bold text-luxury-ebony hover:text-luxury-gold transition-colors underline underline-offset-4"
                >
                  Conhecer Mais
                </a>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
