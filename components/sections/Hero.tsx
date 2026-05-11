"use client"

import { motion } from "motion/react"
import { ArrowDown } from "lucide-react"
import { WA_DEFAULT_MESSAGE, WA_PHONE_NUMBER } from "@/lib/constants"
import { Button } from "@/components/ui/Button"

export function Hero() {
  const waLink = `https://wa.me/${WA_PHONE_NUMBER}?text=${encodeURIComponent(WA_DEFAULT_MESSAGE)}`

  return (
    <section className="relative min-h-[100svh] bg-neo-black text-white pt-32 pb-20 flex items-center overflow-hidden bg-grid-white">
      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-neo-blue rounded-full filter blur-[150px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-neo-yellow rounded-full filter blur-[120px] opacity-10 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block bg-neo-yellow text-neo-black px-3 py-1 font-bold uppercase tracking-widest text-xs mb-8 neo-border">
              Jasa Pembuatan Website Profesional
            </div>
          </motion.div>
          
          <motion.h1 
            className="font-display font-extrabold leading-[1.1] mb-6 tracking-tight text-[clamp(2.5rem,6vw,5rem)]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Website UMKM Cepat,  <br className="hidden md:block" />
            Mudah & <span className="text-neo-yellow">Siap Pakai.</span>
          </motion.h1>
          
          <motion.p 
            className="text-gray-300 text-lg md:text-xl max-w-2xl mb-10 font-medium leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Gratis hosting, anti ribet, aman & super cepat. Kami rancang khusus untuk meledakkan konversi iklan & pesanan WhatsApp bisnis Anda.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href={waLink} target="_blank" rel="noopener noreferrer">
                Bikin Web Sekarang &rarr;
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
              <a href="#harga">Lihat Paket Promo</a>
            </Button>
          </motion.div>
          
          <motion.div 
            className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-bold tracking-widest uppercase"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-neo-yellow flex items-center justify-center text-neo-black">✓</div>
              100% Anti Ribet
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-neo-yellow flex items-center justify-center text-neo-black">✓</div>
              Skor PageSpeed 90+
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-neo-yellow flex items-center justify-center text-neo-black">✓</div>
              Integrasi WhatsApp
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown className="w-8 h-8 opacity-50" />
      </motion.div>
    </section>
  )
}
