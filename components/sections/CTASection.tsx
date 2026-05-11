import { WA_DEFAULT_MESSAGE, WA_PHONE_NUMBER } from "@/lib/constants"
import { Button } from "@/components/ui/Button"

export function CTASection() {
  const waLink = `https://wa.me/${WA_PHONE_NUMBER}?text=${encodeURIComponent(WA_DEFAULT_MESSAGE)}`

  return (
    <section id="kontak" className="py-24 bg-neo-black text-white text-center relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-neo-blue filter blur-[100px] opacity-20" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-neo-yellow filter blur-[100px] opacity-20" />
      
      <div className="container mx-auto px-4 md:px-6 max-w-4xl relative z-10">
        <h2 className="font-display font-extrabold text-[clamp(2rem,5vw,4rem)] leading-tight mb-8">
          Siap Punya Website Paling Gacor untuk Bisnis Anda?
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 font-medium mb-12 max-w-2xl mx-auto">
          Diskon khusus bulan ini + Gratis Hosting 1 Tahun. Pesan sekarang, terima beres, anti ribet!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button asChild size="lg" className="w-full sm:w-auto text-lg hover:scale-105 transition-transform duration-300">
            <a href={waLink} target="_blank" rel="noopener noreferrer">
              Chat WhatsApp Sekarang
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto text-lg transition-transform duration-300 hover:scale-105">
             <a href="#harga">Lihat Paket Harga</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
