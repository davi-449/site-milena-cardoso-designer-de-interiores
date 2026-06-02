import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, Compass } from 'lucide-react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'O Estúdio', href: '#estudio' },
    { name: 'Nosso Método', href: '#metodo' },
    { name: 'Localização', href: '#localizacao' }
  ]

  const whatsappUrl = 'https://wa.me/5511971344600'

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'py-4 bg-luxury-alabaster/80 backdrop-blur-md border-b border-luxury-gold/10 shadow-premium' 
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col group select-none">
            <span className="font-heading font-extrabold text-lg md:text-xl tracking-[0.25em] text-luxury-ebony group-hover:text-luxury-gold transition-colors duration-300">
              MILENA CARDOSO
            </span>
            <span className="text-[9px] md:text-[10px] tracking-[0.4em] font-accent font-medium text-luxury-gold uppercase -mt-0.5">
              Design de Interiores
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-accent text-sm text-luxury-charcoal/80 hover:text-luxury-ebony transition-colors duration-300 relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-luxury-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-luxury-ebony hover:bg-luxury-gold text-luxury-alabaster hover:text-luxury-ebony px-6 py-2.5 rounded-full font-accent text-xs uppercase tracking-widest font-semibold shadow-premium hover:shadow-floating transition-all duration-300 border border-luxury-ebony hover:border-luxury-gold"
            >
              Falar Conosco
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-luxury-ebony hover:text-luxury-gold transition-colors"
            aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[68px] left-0 right-0 z-40 md:hidden bg-luxury-alabaster border-b border-luxury-gold/15 shadow-premium"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-heading text-lg font-semibold text-luxury-ebony hover:text-luxury-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-luxury-ebony hover:bg-luxury-gold text-luxury-alabaster hover:text-luxury-ebony py-3.5 rounded-full font-accent text-xs uppercase tracking-widest font-semibold transition-all duration-300 border border-luxury-ebony"
              >
                Falar Conosco
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
