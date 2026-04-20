import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.2,
    })

    lenis.on('scroll', ScrollTrigger.update)
    
    // Refresh ScrollTrigger after a short delay to ensure everything is settled
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 100)

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      clearTimeout(timer)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])
}
