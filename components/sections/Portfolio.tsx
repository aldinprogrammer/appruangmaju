import Image from "next/image"
import { PORTFOLIO } from "@/lib/constants"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-neo-black text-white">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <SectionLabel className="bg-neo-yellow text-neo-black border-neo-black">KARYA TERBAIK KAMI</SectionLabel>
            <h2 className="font-display font-extrabold text-[clamp(1.8rem,4vw,3rem)] leading-tight text-white mt-2 max-w-2xl">
              Portfolio yang Bicara Sendiri.
            </h2>
          </div>
          <Button variant="outline" className="shrink-0">
            Lihat Semua Portfolio &rarr;
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO.map((item) => (
            <Card key={item.id} className="overflow-hidden group p-0 bg-neo-black border-2 border-white neo-shadow-none hover:shadow-[6px_6px_0px_#00E5FF] transition-shadow">
              <div className="relative aspect-video w-full overflow-hidden border-b-2 border-white">
                <Image 
                  src={item.image} 
                  alt={item.client} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 text-white">
                <div className="inline-block px-2 py-1 bg-white text-neo-black text-[10px] font-bold uppercase tracking-widest mb-4">
                  {item.industry}
                </div>
                <h3 className="font-display font-bold text-2xl mb-2">{item.client}</h3>
                <p className="font-mono text-sm text-neo-blue mb-6">
                  &gt; {item.metric}
                </p>
                <a 
                  href={item.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex font-bold uppercase text-sm tracking-widest items-center gap-2 hover:text-neo-yellow transition-colors"
                >
                  Lihat Detail <span className="text-lg leading-none">&rarr;</span>
                </a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
