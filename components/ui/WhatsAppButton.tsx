"use client"

import { MessageCircle } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { useEffect, useState } from "react"
import { WA_DEFAULT_MESSAGE, WA_PHONE_NUMBER } from "@/lib/constants"
import { cn } from "@/lib/utils"

export function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Show after 2 seconds
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 2000)

    // Hide if nearing bottom / footer to prevent overlap, but actually 
    // the system instructions say "Hide when user is on #kontak section"
    const handleScroll = () => {
      const kontakSection = document.getElementById("kontak")
      if (kontakSection) {
        const rect = kontakSection.getBoundingClientRect()
        // If kontak section is visible in viewport
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          setIsVisible(false)
        } else {
          setIsVisible(true)
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const waLink = `https://wa.me/${WA_PHONE_NUMBER}?text=${encodeURIComponent(WA_DEFAULT_MESSAGE)}`

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group"
        >
          {/* Tooltip */}
          <div className="absolute right-full mr-4 bg-white text-neo-black neo-border px-3 py-2 text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none neo-shadow-sm">
            Chat Kami
          </div>
          
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center justify-center w-16 h-16 rounded-full bg-[#25D366] text-white neo-border neo-shadow-sm neo-shadow-hover",
              "before:absolute before:inset-0 before:rounded-full before:bg-[#25D366] before:animate-ping before:opacity-20 before:-z-10"
            )}
            aria-label="Chat via WhatsApp"
          >
            <MessageCircle className="w-8 h-8" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
