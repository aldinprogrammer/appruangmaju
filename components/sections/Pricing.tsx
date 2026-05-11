import { Check } from "lucide-react"
import { PRICING, WA_DEFAULT_MESSAGE, WA_PHONE_NUMBER } from "@/lib/constants"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"

export function Pricing() {
  const waLink = `https://wa.me/${WA_PHONE_NUMBER}?text=${encodeURIComponent(WA_DEFAULT_MESSAGE)}`

  return (
    <section id="harga" className="py-24 bg-neo-gray">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="text-center justify-center items-center flex flex-col mb-16">
          <SectionLabel>PAKET & HARGA</SectionLabel>
          <h2 className="font-display font-extrabold text-[clamp(1.8rem,4vw,3rem)] leading-tight text-neo-black mt-2 max-w-2xl">
            Investasi Terjangkau untuk Hasil Menjanjikan.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 items-start">
          {PRICING.map((tier) => (
            <Card 
              key={tier.id} 
              className={`relative flex flex-col p-8 ${
                tier.popular 
                  ? 'bg-neo-yellow lg:-mt-8 lg:mb-8 neo-shadow' 
                  : 'bg-white neo-shadow-sm hover:neo-shadow transition-shadow'
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-neo-black text-white px-3 py-1 font-bold text-xs uppercase tracking-widest neo-border border-white">
                  TERPOPULER
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="font-display font-extrabold text-2xl mb-2">{tier.title}</h3>
                <p className={`font-medium ${tier.popular ? 'text-neo-black/80' : 'text-gray-500'} mb-6 min-h-[48px]`}>
                  {tier.description}
                </p>
                <div className="font-display font-black text-4xl whitespace-nowrap">
                  {tier.price}
                </div>
              </div>

              <ul className="mb-10 flex-1 space-y-4">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 ${tier.popular ? 'text-neo-black' : 'text-neo-blue'}`} strokeWidth={3} />
                    <span className="font-medium text-sm lg:text-base leading-tight">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button 
                asChild
                variant={tier.popular ? 'primary' : 'default'}
                className="w-full mt-auto"
              >
                <a href={waLink} target="_blank" rel="noopener noreferrer">
                  Pilih Paket
                </a>
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
