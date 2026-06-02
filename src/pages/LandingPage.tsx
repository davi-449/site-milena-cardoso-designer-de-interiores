import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import BentoLocal from '../components/BentoLocal'
import Portfolio from '../components/Portfolio'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-[#FAF9F6] text-[#151617] font-sans antialiased overflow-x-hidden">
      {/* Premium Glass-like Sticky Header */}
      <Navbar />

      {/* Hero: Viewport-restricted with rating card */}
      <Hero />

      {/* Bento Grid: Local map and aggressive local copywriting */}
      <BentoLocal />

      {/* Portfolio: Clean real images filterable grid */}
      <Portfolio />

      {/* Timeline: Interactive architectural workflow process */}
      <Process />

      {/* Review & Philosophy: Real maps review rating validation */}
      <Testimonials />

      {/* Conversion: Contact form routing details directly to WhatsApp */}
      <Contact />

      {/* Footer: Detailed directions, links, and operational timings */}
      <Footer />
    </div>
  )
}
