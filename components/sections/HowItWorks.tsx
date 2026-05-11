import { PROCESS_STEPS } from "@/lib/constants"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Card } from "@/components/ui/Card"

export function HowItWorks() {
  return (
    <section id="proses" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="text-center justify-center items-center flex flex-col mb-20">
          <SectionLabel className="bg-neo-blue text-neo-black">CARA KERJA KAMI</SectionLabel>
          <h2 className="font-display font-extrabold text-[clamp(1.8rem,4vw,3rem)] leading-tight text-neo-black mt-2">
            Proses Transparan, Hasil Maksimal.
          </h2>
        </div>

        <div className="space-y-12">
          {PROCESS_STEPS.map((step, i) => (
            <div 
              key={i} 
              className={`flex flex-col md:flex-row gap-8 items-center ${
                i % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="flex-1 w-full relative">
                <Card className="p-8 md:p-12 relative overflow-hidden bg-neo-yellow/10">
                  <div className="text-8xl font-display font-black text-neo-yellow/20 absolute -right-4 -bottom-4 select-none pointer-events-none">
                    {step.number}
                  </div>
                  <h3 className="font-display font-extrabold text-3xl md:text-4xl mb-4 text-neo-black relative z-10">
                    {step.title}
                  </h3>
                  <p className="text-lg md:text-xl font-medium text-gray-700 relative z-10">
                    {step.description}
                  </p>
                </Card>
              </div>
              
              <div className="hidden md:flex items-center justify-center w-24">
                {i < PROCESS_STEPS.length - 1 && (
                  <div className="w-1 h-32 bg-neo-black"></div>
                )}
              </div>
              
              <div className="flex-1 hidden md:block"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
