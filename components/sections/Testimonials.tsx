import { TESTIMONIALS } from "@/lib/constants"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Card } from "@/components/ui/Card"
import { Star } from "lucide-react"

export function Testimonials() {
  return (
    <section className="py-24 bg-white bg-grid-white" style={{ backgroundSize: '40px 40px', backgroundImage: 'linear-gradient(to right, rgba(10, 10, 10, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(10, 10, 10, 0.05) 1px, transparent 1px)' }}>
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="text-center justify-center items-center flex flex-col mb-16">
          <SectionLabel>KATA KLIEN KAMI</SectionLabel>
          <h2 className="font-display font-extrabold text-[clamp(1.8rem,4vw,3rem)] leading-tight text-neo-black mt-2">
            Dipercaya oleh Bisnis Berkembang.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, i) => (
            <Card key={i} className="p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 mb-6 text-neo-black">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 fill-neo-yellow stroke-neo-black stroke-2" />
                  ))}
                </div>
                <p className="font-medium text-lg leading-relaxed text-neo-black mb-8">
                  &quot;{testimonial.quote}&quot;
                </p>
              </div>
              <div className="flex items-center gap-4 mt-auto pt-6 border-t-2 border-neo-black border-dashed">
                <div className="w-12 h-12 bg-neo-blue neo-border rounded-full flex items-center justify-center font-display font-bold text-lg">
                  {testimonial.initials}
                </div>
                <div>
                  <h4 className="font-bold text-neo-black leading-none mb-1">{testimonial.name}</h4>
                  <p className="font-medium text-sm text-gray-500">{testimonial.company}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
