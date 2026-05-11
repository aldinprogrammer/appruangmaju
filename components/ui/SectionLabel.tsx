import * as React from "react"
import { cn } from "@/lib/utils"

export interface SectionLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function SectionLabel({ children, className, ...props }: SectionLabelProps) {
  return (
    <div 
      className={cn(
        "inline-block px-3 py-1 bg-neo-black text-white neo-border border-white text-xs font-bold uppercase tracking-widest mb-6",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
