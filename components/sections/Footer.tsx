import Link from "next/link"
import { NAV_LINKS, WA_DEFAULT_MESSAGE, WA_PHONE_NUMBER } from "@/lib/constants"
import { Github, Twitter, Linkedin, Instagram } from "lucide-react"

export function Footer() {
  const waLink = `https://wa.me/${WA_PHONE_NUMBER}?text=${encodeURIComponent(WA_DEFAULT_MESSAGE)}`

  return (
    <footer className="bg-white border-t-4 border-neo-black overflow-hidden relative">
      <div className="absolute inset-0 bg-grid-white opacity-50 z-0"></div>
      
      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          <div className="lg:col-span-1">
            <Link href="/" className="font-display font-black text-3xl tracking-tighter mb-6 block w-max">
              RuangMaju.
            </Link>
            <p className="font-medium text-gray-600 mb-8 max-w-sm">
              Agensi Digital Spesialis Jasa Pembuatan Website UMKM Anti Ribet, Aman, Kecepatan Tinggi & Harga Bersahabat.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-neo-yellow neo-border text-neo-black flex items-center justify-center neo-shadow-sm neo-shadow-hover" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-neo-black text-neo-yellow neo-border flex items-center justify-center neo-shadow-sm neo-shadow-hover" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white neo-border text-neo-black flex items-center justify-center neo-shadow-sm neo-shadow-hover" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-extrabold text-lg mb-6 uppercase tracking-widest text-neo-black">
              Layanan
            </h4>
            <ul className="space-y-4 font-medium text-gray-600">
              <li><Link href="#layanan" className="hover:text-neo-yellow hover:underline decoration-2 decoration-neo-black transition-all">Landing Page</Link></li>
              <li><Link href="#layanan" className="hover:text-neo-yellow hover:underline decoration-2 decoration-neo-black transition-all">Toko Online / E-Commerce</Link></li>
              <li><Link href="#layanan" className="hover:text-neo-yellow hover:underline decoration-2 decoration-neo-black transition-all">Company Profile</Link></li>
              <li><Link href="#layanan" className="hover:text-neo-yellow hover:underline decoration-2 decoration-neo-black transition-all">Redesign Website</Link></li>
              <li><Link href="#layanan" className="hover:text-neo-yellow hover:underline decoration-2 decoration-neo-black transition-all">Optimasi SEO</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-extrabold text-lg mb-6 uppercase tracking-widest text-neo-black">
              Perusahaan
            </h4>
            <ul className="space-y-4 font-medium text-gray-600">
              <li><Link href="#" className="hover:text-neo-yellow hover:underline decoration-2 decoration-neo-black transition-all">Tentang Kami</Link></li>
              <li><Link href="#portfolio" className="hover:text-neo-yellow hover:underline decoration-2 decoration-neo-black transition-all">Portfolio</Link></li>
              <li><Link href="#" className="hover:text-neo-yellow hover:underline decoration-2 decoration-neo-black transition-all">Karir</Link></li>
              <li><Link href="#kontak" className="hover:text-neo-yellow hover:underline decoration-2 decoration-neo-black transition-all">Hubungi Kami</Link></li>
              <li><Link href="#" className="hover:text-neo-yellow hover:underline decoration-2 decoration-neo-black transition-all">Kebijakan Privasi</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-extrabold text-lg mb-6 uppercase tracking-widest text-neo-black">
              Kontak
            </h4>
            <ul className="space-y-6 font-medium text-gray-600">
              <li>
                <div className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-1">Email</div>
                <a href="mailto:hello@webcraft.id" className="hover:text-neo-black hover:underline decoration-2 decoration-neo-yellow transition-all">hello@ruangmaju.net</a>
              </li>
              <li>
                <div className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-1">WhatsApp</div>
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="hover:text-neo-black hover:underline decoration-2 decoration-neo-yellow transition-all">{WA_PHONE_NUMBER.replace(/62/, "+62 ")}</a>
              </li>
              <li>
                <div className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-1">Alamat</div>
                <p>Jl. Mangga 2, Pasir Putih,<br/>Kec. Sawangan, Kota Depok, 16519</p>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="pt-8 border-t-2 border-neo-black flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-medium text-sm text-gray-500">
            &copy; {new Date().getFullYear()}RuangMaju. All rights reserved.
          </p>
          <div className="bg-neo-black text-white neo-border border-white px-4 py-2 font-bold text-xs uppercase tracking-widest inline-flex items-center gap-2">
            Made with heart.
          </div>
        </div>
      </div>
    </footer>
  )
}
