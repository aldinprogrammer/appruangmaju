import { Globe, ShoppingCart, Building2, Settings, RefreshCw, Zap } from "lucide-react"
import { SERVICES } from "@/lib/constants"
import { Card } from "@/components/ui/Card"
import { SectionLabel } from "@/components/ui/SectionLabel"

const ICON_MAP: Record<string, React.ElementType> = {
  Globe,
  ShoppingCart,
  Building2,
  Settings,
  RefreshCw,
  Zap,
}

export function Services() {
  return (
    <section id="layanan" className="py-24 bg-neo-gray">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        
        <div className="mb-16">
          <SectionLabel>KEUNGGULAN KAMI</SectionLabel>
          <h2 className="font-display font-extrabold text-[clamp(1.8rem,4vw,3rem)] leading-tight max-w-2xl text-neo-black">
            Solusi Web UMKM Anti Ribet & Siap Jualan.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon]
            return (
              <Card key={i} className="p-8 group hover:bg-neo-black hover:text-white transition-colors duration-300">
                <div className="w-14 h-14 bg-neo-yellow neo-border flex items-center justify-center mb-6 group-hover:neo-border-white transition-colors">
                  <Icon className="w-6 h-6 text-neo-black" />
                </div>
                <h3 className="font-display font-bold text-2xl mb-4">
                  {service.title}
                </h3>
                <p className="font-medium text-gray-600 group-hover:text-gray-300 mb-8 border-b-2 border-transparent pb-4">
                  {service.description}
                </p>
                <a href="#kontak" className="inline-flex font-bold uppercase text-sm tracking-wider items-center gap-2 text-neo-blue">
                  Pelajari <span className="text-lg leading-none">&rarr;</span>
                </a>
              </Card>
            )
          })}
        </div>
        
      </div>
    </section>
  )
}
