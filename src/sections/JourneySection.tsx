import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSectionTheme } from '../animations/useSectionTheme'

gsap.registerPlugin(ScrollTrigger)

const stages = [
  {
    phase: 'Before Call',
    title: 'Know More Before You Answer',
    color: '#DAFF02',
    points: ['Smart caller context', 'Property timeline insight', 'Instant deal confidence'],
  },
  {
    phase: 'During Call',
    title: 'Capture and Coach in Real Time',
    color: '#685BC7',
    points: ['Live transcription', 'Automatic notes', 'In-call coaching nudges'],
    hasWaveform: true
  },
  {
    phase: 'After Call',
    title: 'Turn Every Call into Momentum',
    color: '#FE572A',
    points: ['CRM sync', 'Actionable summary', 'Follow-up plans generated'],
  },
]

export function JourneySection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const irisRef = useRef<HTMLDivElement | null>(null)
  const apertureRef = useRef<SVGSVGElement | null>(null)
  const orbsRef = useRef<HTMLDivElement | null>(null)
  const waveformRef = useRef<HTMLDivElement | null>(null)

  // Atmospheric shift to Deep Black on entrance
  useSectionTheme(sectionRef, '#0A0A0A')

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // 1. MASTER PINNED TIMELINE
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=400%',
          pin: true,
          scrub: 1.5, // Cinematic weight
        }
      })

      // 2. APERTURE ROTATION & SCALE
      tl.to(irisRef.current, { 
        rotation: 360, 
        scale: 1.2, 
        ease: 'none' 
      }, 0)

      // 3. BACKGROUND ORBS BLOOMING
      const orbs = gsap.utils.toArray<HTMLElement>('.liquid-orb')
      orbs.forEach((orb, i) => {
        const start = i * 1.3
        tl.fromTo(orb, 
          { scale: 0.5, opacity: 0, x: i % 2 === 0 ? -100 : 100 },
          { 
            scale: 2, 
            opacity: 0.5, 
            x: 0, 
            duration: 1.5, 
            ease: 'power2.inOut' 
          }, 
          start
        )
        // Pulse/Drift effect
        gsap.to(orb, {
          x: '+=30',
          y: '+=20',
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        })
      })

      // 4. STAGED CONTENT LIQUID TRANSITIONS
      const panels = gsap.utils.toArray<HTMLElement>('.luxury-panel')
      panels.forEach((panel, i) => {
        const stageStart = i * 1.5
        
        // Header Parallax Reveal
        const solid = panel.querySelector('.header-solid')
        const stroke = panel.querySelector('.header-stroke')
        tl.fromTo([solid, stroke], 
          { y: 100, opacity: 0, filter: 'blur(20px)' },
          { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.8, stagger: 0.1, ease: 'expo.out' },
          stageStart
        )
        // Parallax Offset for Stroke
        tl.to(stroke, { y: -30, ease: 'none' }, stageStart)

        // Cards Rise & Blur
        const cards = panel.querySelectorAll('.luxury-card')
        tl.fromTo(cards,
          { y: 60, opacity: 0, filter: 'blur(15px)' },
          { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1, stagger: 0.15, ease: 'power3.out' },
          stageStart + 0.3
        )

        // Waveform Activation (Phase 02 only)
        if (stages[i].hasWaveform) {
          const bars = waveformRef.current?.querySelectorAll('.waveform-bar')
          if (bars) {
            tl.fromTo(bars, 
              { scaleY: 0.2 },
              { scaleY: 1, duration: 0.5, stagger: 0.05, repeat: 1, yoyo: true, ease: 'sine.inOut' },
              stageStart + 0.5
            )
          }
        }

        // Dissolve Out (Liquid Fade)
        if (i < panels.length - 1) {
          tl.to(panel, { opacity: 0, filter: 'blur(30px)', y: -50, duration: 0.8 }, stageStart + 1.2)
        }
      })

    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen bg-[#0A0A0A] overflow-hidden">
      
      {/* 🔮 LIQUID BACKGROUND ORBS */}
      <div ref={orbsRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="liquid-orb absolute top-1/4 left-1/4 w-[40vw] h-[40vw] rounded-full bg-brand-neon/[0.15] blur-[140px]" />
        <div className="liquid-orb absolute top-1/2 right-1/4 w-[35vw] h-[35vw] rounded-full bg-brand-lavender/[0.15] blur-[120px]" />
        <div className="liquid-orb absolute bottom-1/4 left-1/3 w-[45vw] h-[45vw] rounded-full bg-brand-orange/[0.15] blur-[160px]" />
      </div>

      {/* 👁️ MECHANICAL APERTURE SYSTEM */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <div ref={irisRef} className="relative w-[320px] h-[320px] md:w-[600px] md:h-[600px] flex items-center justify-center">
          
          {/* Glass Morphism Blades (CSS for better blur support) */}
          <div className="absolute inset-0">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((rotation, i) => (
              <div
                key={i}
                className="absolute inset-0 bg-white/[0.03] backdrop-blur-[20px] border-l border-white/5"
                style={{ 
                  clipPath: 'polygon(50% 50%, 100% 0, 100% 50%)',
                  transform: `rotate(${rotation}deg)`
                }}
              />
            ))}
          </div>

          {/* Neural Waveform Center (Phase 02) */}
          <div ref={waveformRef} className="absolute inset-0 flex items-center justify-center gap-1 opacity-60">
             {Array.from({ length: 12 }).map((_, i) => (
               <div key={i} className="waveform-bar w-1 md:w-2 h-16 bg-brand-lavender rounded-full origin-center" />
             ))}
          </div>

          <div className="absolute inset-x-0 h-[1px] bg-white/5 top-1/2 -translate-y-1/2" />
          <div className="absolute inset-y-0 w-[1px] bg-white/5 left-1/2 -translate-x-1/2" />
        </div>
      </div>

      {/* 📜 NARRATIVE LAYERS */}
      <div className="relative z-20 mx-auto w-[92%] max-w-7xl h-screen flex items-center justify-center">
        {stages.map((stage, i) => (
          <div key={stage.phase} className="luxury-panel absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            
            {/* Parallax Editorial Heading */}
            <div className="relative mb-12">
               <span className="header-stroke absolute inset-0 -z-10 block font-figtree text-5xl font-black uppercase tracking-tighter text-transparent [webkit-text-stroke:1px_rgba(255,255,255,0.1)] blur-[2px] md:text-8xl">
                 {stage.title}
               </span>
               <h2 className="header-solid font-figtree text-5xl font-black uppercase tracking-tighter text-white md:text-8xl">
                 {stage.title}
               </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3 max-w-5xl">
              {stage.points.map((point) => (
                <div key={point} className="luxury-card group rounded-3xl border border-white/5 bg-white/[0.03] p-8 backdrop-blur-3xl transition-colors hover:bg-white/[0.05]">
                  <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-white/40">Technical Context</p>
                  <p className="font-figtree text-xl font-medium text-white/90 leading-tight">{point}</p>
                  <div className="mt-8 h-[1px] w-0 bg-white/20 transition-all duration-700 group-hover:w-full" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Subtle UI Markers */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-12 opacity-20">
         <div className="flex flex-col items-center gap-3">
           <div className="w-[1px] h-12 bg-white" />
           <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-white">Entry</span>
         </div>
         <div className="flex flex-col items-center gap-3">
           <div className="w-[1px] h-12 bg-white" />
           <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-white font-bold text-brand-neon">Neural</span>
         </div>
         <div className="flex flex-col items-center gap-3">
           <div className="w-[1px] h-12 bg-white" />
           <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-white">Insight</span>
         </div>
      </div>
    </section>
  )
}
