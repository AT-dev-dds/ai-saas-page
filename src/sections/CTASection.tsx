import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export function CTASection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const tunnelRef = useRef<HTMLDivElement | null>(null)
  const headingRef = useRef<HTMLHeadingElement | null>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const tunnel = tunnelRef.current
    const heading = headingRef.current
    if (!section || !tunnel || !heading) return

    const ctx = gsap.context(() => {
      // 1. THE ARCHITECTURAL HORIZON: Hyper-Tunnel Parallax
      gsap.to(tunnel, {
        yPercent: 30,
        scale: 1.2,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      })

      // 2. EDITORIAL MASK REVEAL (HEADING)
      gsap.from('.cta-monolith-line', {
        y: '100%',
        rotate: 5,
        opacity: 0,
        stagger: 0.2,
        duration: 1.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%'
        }
      })

      // 3. BACKGROUND THEME SYNC
      ScrollTrigger.create({
        trigger: section,
        start: 'top 50%',
        onEnter: () => gsap.to('body', { backgroundColor: '#050505', duration: 1 }),
        onLeaveBack: () => gsap.to('body', { backgroundColor: '#050505', duration: 1 })
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#050505]"
    >
      {/* THE HYPER-TUNNEL (Monolith Atmosphere) */}
      <div 
        ref={tunnelRef}
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.06]"
      >
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_80%)] z-10" />
         <div className="flex flex-col gap-10 translate-y-[-10%]">
            {[...Array(6)].map((_, i) => (
               <div 
                 key={i} 
                 className="w-[200vw] h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent rotate-[-5deg]" 
                 style={{ opacity: 1 - i * 0.15 }}
               />
            ))}
         </div>
         <div className="absolute inset-0 bg-[#050505] opacity-20 mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      <div className="container relative z-10 mx-auto px-6 text-center">
        <div className="space-y-24">
          
          {/* THE MONOLITH HEADING */}
          <h2 
            ref={headingRef}
            className="font-figtree text-[12vw] leading-[0.75] font-black uppercase tracking-tighter text-white select-none italic"
          >
            <div className="overflow-hidden">
               <span className="cta-monolith-line block">Ready to</span>
            </div>
            <div className="overflow-hidden">
               <span className="cta-monolith-line block text-stroke-white opacity-20">Synchronize</span>
            </div>
            <div className="overflow-hidden">
               <span className="cta-monolith-line block text-brand-neon">Intelligence?</span>
            </div>
          </h2>

          {/* THE MAGNETIC IGNITION (BUTTON) */}
          <div className="flex flex-col items-center gap-12">
             <motion.button
               whileHover={{ scale: 1.1, backgroundColor: 'rgba(218,255,2,1)', color: '#050505' }}
               whileTap={{ scale: 0.95 }}
               className="group relative flex h-48 w-48 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-3xl transition-all duration-700 shadow-2xl"
             >
                <div className="absolute inset-0 rounded-full bg-brand-neon opacity-0 group-hover:opacity-20 blur-[40px] transition-opacity duration-700" />
                <ArrowRight className="h-12 w-12 group-hover:translate-x-2 transition-transform duration-500" strokeWidth={1.5} />
                
                {/* Orbital Text Ring */}
                <div className="absolute inset-[-20px] animate-spin-slow pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity">
                   <svg viewBox="0 0 100 100" className="w-full h-full">
                      <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                      <text className="font-mono text-[7px] uppercase tracking-[0.2em] fill-white">
                         <textPath href="#circlePath">Activate Neural Sync // Secure Access // Initiate Protocol //</textPath>
                      </text>
                   </svg>
                </div>
             </motion.button>

             <span className="font-mono text-[9px] uppercase tracking-[0.6em] text-white/20 animate-pulse">Encryption // Handshake Ready</span>
          </div>

        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .text-stroke-white {
          -webkit-text-stroke: 1px rgba(255,255,255,0.2);
          color: transparent;
        }
        .animate-spin-slow {
          animation: spin 15s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}} />
    </section>
  )
}

