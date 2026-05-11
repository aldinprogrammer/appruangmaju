"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ChevronDown } from "lucide-react"
import { FAQS, WA_DEFAULT_MESSAGE, WA_PHONE_NUMBER } from "@/lib/constants"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const waLink = `https://wa.me/${WA_PHONE_NUMBER}?text=${encodeURIComponent(WA_DEFAULT_MESSAGE)}`

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl relative z-10">
        
        <div className="text-center justify-center items-center flex flex-col mb-16">
          <SectionLabel className="bg-neo-blue text-neo-black">FAQ</SectionLabel>
          <h2 className="font-display font-extrabold text-[clamp(1.8rem,4vw,3rem)] leading-tight text-neo-black mt-2">
            Pertanyaan yang Sering Diajukan.
          </h2>
        </div>

        <div className="space-y-4 mb-12">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index

            return (
              <Card 
                key={index} 
                className="overflow-hidden transition-colors"
                style={{ backgroundColor: isOpen ? 'var(--color-neo-yellow)' : 'white' }}
              >
                <button
                  className="w-full p-6 text-left flex justify-between items-center focus:outline-none focus-visible:bg-black/5 rounded-none"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-lg pr-8">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0"
                  >
                    <ChevronDown className="w-6 h-6 stroke-neo-black stroke-2" />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="p-6 pt-0 font-medium text-neo-black/80 border-t-2 border-neo-black/10 mt-2">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            )
          })}
        </div>
        
        <div className="text-center p-8 bg-neo-black text-white neo-border">
          <h3 className="font-display font-bold text-2xl mb-4">Masih ada pertanyaan?</h3>
          <p className="text-gray-300 font-medium mb-6">Tim kami siap membantu menjawab semua pertanyaan Anda terkait prosedur, harga, dan hal teknis lainnya.</p>
          <Button asChild variant="default">
             <a href={waLink} target="_blank" rel="noopener noreferrer">
              Tanya via WhatsApp
            </a>
          </Button>
        </div>

      </div>
    </section>
  )
}
