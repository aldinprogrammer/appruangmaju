"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS, WA_DEFAULT_MESSAGE, WA_PHONE_NUMBER } from "@/lib/constants"
import { Button } from "@/components/ui/Button"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const waLink = `https://wa.me/${WA_PHONE_NUMBER}?text=${encodeURIComponent(WA_DEFAULT_MESSAGE)}`

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white border-b-2 border-neo-black h-20 flex items-center">
      <div className="container mx-auto px-4 md:px-6 w-full max-w-7xl flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="font-display font-bold text-2xl tracking-tighter hover:scale-105 transition-transform">
          RuangMaju.
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href}
                  className="font-bold text-sm uppercase tracking-wider hover:text-neo-yellow hover:underline decoration-neo-black decoration-2 underline-offset-4 transition-all"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          
          <Button asChild>
            <a href={waLink} target="_blank" rel="noopener noreferrer">
              Konsultasi Gratis
            </a>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 neo-border bg-neo-yellow neo-shadow-sm active:translate-y-1 active:shadow-none transition-all"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="absolute top-20 left-0 right-0 bg-white border-b-2 border-neo-black overflow-hidden md:hidden shadow-xl"
          >
            <div className="flex flex-col p-6 gap-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-display font-bold text-xl uppercase border-b-2 border-transparent pb-2 hover:border-neo-black transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Button asChild className="w-full mt-4">
                <a href={waLink} target="_blank" rel="noopener noreferrer">
                  Konsultasi Gratis
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
