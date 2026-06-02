import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

interface Project {
  id: number
  title: string
  category: 'Residencial' | 'Corporativo' | 'Detalhes'
  location: string
  image: string
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>('Todos')
  const whatsappUrl = 'https://wa.me/5511971344600'

  const categories = ['Todos', 'Residencial', 'Corporativo', 'Detalhes']

  const projects: Project[] = [
    {
      id: 1,
      title: 'Residência Anchieta',
      category: 'Residencial',
      location: 'Jardim do Mar, SBC',
      image: '/images/img_3.jpg'
    },
    {
      id: 2,
      title: 'Studio Odontológico Premium',
      category: 'Corporativo',
      location: 'Centro, SBC',
      image: '/images/img_4.jpg'
    },
    {
      id: 3,
      title: 'Cozinha Gourmet Quartzito',
      category: 'Detalhes',
      location: 'Nova Petrópolis, SBC',
      image: '/images/img_5.jpg'
    },
    {
      id: 4,
      title: 'Suíte Master Acácia',
      category: 'Residencial',
      location: 'Rudge Ramos, SBC',
      image: '/images/img_6.jpg'
    },
    {
      id: 5,
      title: 'Sede Executive Hub',
      category: 'Corporativo',
      location: 'Av. Kennedy, SBC',
      image: '/images/img_7.jpg'
    },
    {
      id: 6,
      title: 'Painel em Carvalho Flitado',
      category: 'Detalhes',
      location: 'Centro, SBC',
      image: '/images/img_8.jpg'
    }
  ]

  const filteredProjects = activeCategory === 'Todos'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <section id="portfolio" className="py-24 bg-[#FAF9F6] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="font-accent text-xs tracking-widest font-bold uppercase text-luxury-gold">
              Portfólio Curado
            </span>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-luxury-ebony mt-2 tracking-tight">
              Espaços Singulares Criados Sob Medida
            </h2>
          </div>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 md:gap-3 bg-luxury-sand/60 p-1.5 rounded-full border border-luxury-gold/5 w-fit">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full font-accent text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-luxury-ebony text-luxury-alabaster shadow-premium'
                    : 'text-luxury-charcoal/70 hover:text-luxury-ebony hover:bg-luxury-sand/80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                key={project.id}
                className="group relative h-[380px] rounded-3xl overflow-hidden shadow-premium border border-luxury-gold/5"
              >
                {/* Background Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                {/* Dark Subtle Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-ebony/80 via-luxury-ebony/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-luxury-alabaster">
                  <span className="font-accent text-[9px] tracking-widest font-bold uppercase text-luxury-gold mb-1">
                    {project.category}
                  </span>
                  <h3 className="font-heading font-bold text-lg md:text-xl tracking-wide mb-1">
                    {project.title}
                  </h3>
                  <p className="font-sans text-xs text-luxury-alabaster/60 mb-4">
                    {project.location}
                  </p>
                  
                  {/* Subtle Call to Action Hover Button */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-accent text-[10px] uppercase tracking-widest font-bold text-luxury-gold group-hover:text-luxury-alabaster transition-colors duration-300 w-fit"
                  >
                    Consultar Detalhes
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Call to Action Portfolio Bottom */}
        <div className="mt-16 text-center">
          <p className="font-sans text-sm text-luxury-charcoal/70 mb-4">
            Deseja um projeto exclusivo com as suas referências?
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-b-2 border-luxury-gold hover:border-luxury-ebony font-accent text-xs uppercase tracking-widest font-bold text-luxury-charcoal hover:text-luxury-ebony pb-1 transition-all duration-300"
          >
            Fale com a Designer
            <ArrowUpRight className="w-4 h-4 text-luxury-gold" />
          </a>
        </div>
      </div>
    </section>
  )
}
