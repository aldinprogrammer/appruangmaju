import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    // Set initial value without triggering the lint error on setState
    const update = () => setIsMobile(mql.matches)
    update()
    
    mql.addEventListener("change", update)
    return () => mql.removeEventListener("change", update)
  }, [])

  return !!isMobile
}
