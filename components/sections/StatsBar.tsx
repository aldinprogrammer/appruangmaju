import { STATS } from "@/lib/constants"

export function StatsBar() {
  return (
    <section className="bg-white border-y-4 border-neo-black">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x-0 md:divide-x-4 divide-y-4 md:divide-y-0 divide-neo-black">
          {STATS.map((stat, i) => (
            <div 
              key={i} 
              className={`p-8 md:p-12 text-center ${
                i % 2 === 0 && i !== 0 ? 'border-t-4 md:border-t-0 border-neo-black' : ''
              }`}
            >
              <h3 className="font-display font-extrabold text-[clamp(2.5rem,4vw,3.5rem)] text-neo-black mb-2 leading-none">
                {stat.value}
              </h3>
              <p className="font-bold text-sm text-gray-500 uppercase tracking-widest">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
