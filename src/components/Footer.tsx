import React from 'react'
import { ArrowUp, MapPin, Phone, Mail, Instagram, Compass } from 'lucide-react'

export default function Footer() {
  const whatsappUrl = 'https://wa.me/5511971344600'
  const mapsUrl = 'https://maps.google.com/?q=-23.71404,-46.547306'

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-luxury-ebony text-luxury-alabaster border-t border-white/5 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-luxury-gold/25 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 pb-12">
        {/* Col 1: Brand & Identity (5 cols) */}
        <div className="md:col-span-5 space-y-6">
          <a href="#" className="flex flex-col w-fit">
            <span className="font-heading font-extrabold text-lg md:text-xl tracking-[0.25em] text-luxury-alabaster">
              MILENA CARDOSO
            </span>
            <span className="text-[9px] md:text-[10px] tracking-[0.4em] font-accent font-medium text-luxury-gold uppercase -mt-0.5">
              Design de Interiores
            </span>
          </a>
          <p className="font-sans text-xs text-luxury-alabaster/60 leading-relaxed max-w-sm">
            Criando projetos residenciais e comerciais exclusivos de alto padrão no Centro de São Bernardo do Campo. Unimos minimalismo estético com conforto e excelência executiva.
          </p>
          <div className="flex items-center gap-3">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-luxury-gold flex items-center justify-center text-luxury-alabaster hover:text-luxury-ebony transition-all duration-300 border border-white/10"
              aria-label="Acessar Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              href={mapsUrl}
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-luxury-gold flex items-center justify-center text-luxury-alabaster hover:text-luxury-ebony transition-all duration-300 border border-white/10"
              aria-label="Acessar Google Maps"
            >
              <Compass className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: Navigation Links (3 cols) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-accent text-[10px] uppercase font-bold tracking-widest text-luxury-gold">
            Links Rápidos
          </h4>
          <ul className="space-y-2.5 font-sans text-xs text-luxury-alabaster/60">
            <li>
              <a href="#portfolio" className="hover:text-luxury-gold transition-colors">Nosso Portfólio</a>
            </li>
            <li>
              <a href="#estudio" className="hover:text-luxury-gold transition-colors">O Estúdio</a>
            </li>
            <li>
              <a href="#metodo" className="hover:text-luxury-gold transition-colors">Nosso Método</a>
            </li>
            <li>
              <a href="#localizacao" className="hover:text-luxury-gold transition-colors">Bento Localização</a>
            </li>
          </ul>
        </div>

        {/* Col 3: Contact & Maps (4 cols) */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="font-accent text-[10px] uppercase font-bold tracking-widest text-luxury-gold">
            Informações do Estúdio
          </h4>
          <ul className="space-y-3 font-sans text-xs text-luxury-alabaster/60">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
              <span>
                R. Silva Jardim, 187 • Sala 173<br />
                Centro • São Bernardo do Campo - SP<br />
                CEP 09715-090
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-luxury-gold shrink-0" />
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-luxury-gold transition-colors">
                +55 (11) 97134-4600
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-luxury-gold shrink-0" />
              <a href="mailto:contato@milenacardoso.com.br" className="hover:text-luxury-gold transition-colors">
                contato@milenacardoso.com.br
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom Rights */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/5 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-sans text-[10px] text-luxury-alabaster/40 text-center sm:text-left">
          &copy; 2026 Milena Cardoso Designer de Interiores. Todos os direitos reservados.
        </p>
        
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 bg-white/5 hover:bg-luxury-gold text-luxury-alabaster hover:text-luxury-ebony px-4 py-2 rounded-full font-accent text-[10px] uppercase tracking-wider font-semibold transition-all duration-300 border border-white/10"
        >
          Voltar ao Topo
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  )
}
