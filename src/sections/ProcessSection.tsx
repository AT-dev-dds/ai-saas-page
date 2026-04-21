import React, { useLayoutEffect, useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Settings2, Rocket, Shield } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const cinematicPhases = [
  {
    id: 'integration',
    num: '01',
    phaseName: 'INTEGRATION PHASE',
    title: 'Tailored Architecture',
    description: 'We handle the deep configuration tailored to your internal CRM architecture and proprietary workflows. Every logic path is mapped for absolute precision.',
    accent: '#685BC7',
    icon: '⚙'
  },
  {
    id: 'deployment',
    num: '02',
    phaseName: 'DEPLOYMENT PHASE',
    title: 'Seamless Activation',
    description: 'Go live in days. Predictive testing and seamless migration ensure your team is guided through the transition with zero friction.',
    accent: '#DAFF02',
    icon: '⚡'
  },
  {
    id: 'evolution',
    num: '03',
    phaseName: 'EVOLUTION PHASE',
    title: 'Persistent Support',
    description: '24/7 Neural Support. Continuous system optimization and feature evolution so you can focus exclusively on scaling your core agency operations.',
    accent: '#FE572A',
    icon: '🛡'
  }
]

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const horizontalRef = useRef<HTMLDivElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const container = containerRef.current
    const horizontal = horizontalRef.current
    const background = backgroundRef.current
    if (!container || !horizontal || !background) return

    const ctx = gsap.context(() => {
      // 1. PINNED HORIZONTAL SCROLL
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: () => `+=${horizontal.offsetWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        }
      })

      tl.to(horizontal, {
        x: () => -(horizontal.scrollWidth - window.innerWidth),
        ease: 'none'
      })

      // 2. THEME TRIGGER (Dark Persistence)
      ScrollTrigger.create({
        trigger: container,
        start: 'top 40%',
        onEnter: () => gsap.to('body', { backgroundColor: '#050505', duration: 1 }),
        onLeaveBack: () => gsap.to('body', { backgroundColor: '#FAFAF9', duration: 1 }),
      })

    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      ref={containerRef} 
      className="relative w-full overflow-hidden bg-[#050505] border-t border-white/[0.03]"
    >
      {/* ATMOSPHERIC BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div ref={backgroundRef} className="absolute inset-0 bg-[#050505] opacity-90" />
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
        
        {/* Parallax Depth Particles */}
        <div className="absolute top-1/4 right-1/4 w-[50vw] h-[50vw] rounded-full bg-brand-lavender/5 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-[40vw] h-[40vw] rounded-full bg-brand-neon/5 blur-[100px]" />
      </div>

      {/* HORIZONTAL EXPEDITION */}
      <div className="relative h-screen flex items-center">
        <div 
          ref={horizontalRef} 
          className="flex flex-nowrap h-full"
        >
          {/* INTRO FRAME */}
          <div className="min-w-[100vw] h-full flex flex-col items-center justify-center px-12 md:px-24">
             <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="text-center"
             >
                <div className="mb-12 flex justify-center">
                  <div className="px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl">
                    <span className="font-mono text-[10px] uppercase tracking-[0.8em] text-white/40">Neural Deployment Protocol</span>
                  </div>
                </div>
                <h2 className="font-figtree font-black text-6xl md:text-[8vw] lg:text-[10vw] text-white leading-none tracking-tighter uppercase whitespace-nowrap">
                   The <span className="text-stroke-white">Process</span> In-Depth.
                </h2>
                <div className="mt-16 flex flex-col items-center gap-6">
                   <div className="w-[1px] h-20 bg-gradient-to-b from-white/20 to-transparent" />
                   <span className="text-white/20 font-mono text-[9px] uppercase tracking-[0.5em] animate-pulse">Initiate Sequence</span>
                </div>
             </motion.div>
          </div>

          {/* PHASE FRAMES */}
          {cinematicPhases.map((phase) => (
            <div 
              key={phase.id} 
              className="min-w-[100vw] h-full flex items-center justify-center px-12 lg:px-24 border-l border-white/[0.03]"
            >
              <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-20 lg:gap-32 items-center">
                
                {/* Visual Anchor (MATCHING JOURNEY STYLE) */}
                <div className="relative aspect-square flex items-center justify-center group">
                  <div className="absolute inset-0 bg-white/[0.02] rounded-full blur-[80px] group-hover:bg-white/[0.05] transition-colors duration-1000" />
                  <span className="text-white font-figtree font-black text-[25vw] lg:text-[18vw] leading-none select-none opacity-[0.03] absolute transition-all duration-700 group-hover:opacity-[0.06] group-hover:scale-110">
                     {phase.icon}
                  </span>
                  <div className="relative z-10 text-white flex flex-col items-center">
                      <span className="font-mono text-[11vw] lg:text-[8vw] font-black leading-none" style={{ color: phase.accent }}>
                        {phase.num}
                      </span>
                      <div className="w-full h-[1px] bg-white/10 mt-4 overflow-hidden">
                         <div className="w-full h-full bg-white origin-left animate-neural-scan" style={{ backgroundColor: phase.accent }} />
                      </div>
                  </div>
                </div>

                {/* Content Frame */}
                <div className="space-y-12">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-[2px]" style={{ backgroundColor: phase.accent }} />
                       <span className="font-mono text-[10px] uppercase tracking-[0.5em] text-white/40 italic">
                         {phase.phaseName}
                       </span>
                    </div>
                    <h2 className="text-white font-figtree font-black text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.85] uppercase">
                       {phase.title.split(' ').map((word, i) => (
                         <span key={i} className={i % 2 !== 0 ? 'text-stroke-white block' : 'block'}>
                           {word}
                         </span>
                       ))}
                    </h2>
                  </div>

                  <p className="max-w-lg text-white/30 text-lg md:text-2xl font-light leading-relaxed">
                    {phase.description}
                  </p>

                  <div className="pt-8">
                     <button className="flex items-center gap-8 group">
                        <span className="w-16 h-16 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                           <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
                        </span>
                        <span className="text-white/40 font-mono text-[10px] uppercase tracking-[0.5em] group-hover:text-white transition-colors">Phase Protocols</span>
                     </button>
                  </div>
                </div>

              </div>
            </div>
          ))}

          {/* OUTRO FRAME (CLEANED UP - REMOVED STATS) */}
          <div className="min-w-[100vw] h-full flex flex-col items-center justify-center px-12 md:px-24">
             <div className="text-center space-y-12">
                <h3 className="text-white font-figtree font-black text-6xl md:text-[8vw] uppercase leading-none tracking-tighter">
                   Protocol <span className="italic text-brand-neon">Finalized.</span>
                </h3>
                <p className="text-white/20 font-mono text-xs uppercase tracking-[0.5em] max-w-lg mx-auto">
                   Your integration architecture is verified and ready for live synchronization.
                </p>
                <div className="pt-12">
                   <div className="w-16 h-16 mx-auto rounded-full border border-white/10 flex items-center justify-center animate-bounce">
                      <ArrowRight className="text-white/40 rotate-90" />
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .text-stroke-white {
          -webkit-text-stroke: 1px rgba(255,255,255,0.15);
          color: transparent;
        }
        @keyframes neural-scan {
          0% { transform: scaleX(0); transform-origin: left; }
          45% { transform: scaleX(1); transform-origin: left; }
          55% { transform: scaleX(1); transform-origin: right; }
          100% { transform: scaleX(0); transform-origin: right; }
        }
        .animate-neural-scan {
          animation: neural-scan 3s cubic-bezier(0.85, 0, 0.15, 1) infinite;
        }
      `}} />
    </section>
  )
}


