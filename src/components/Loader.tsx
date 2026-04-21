// import { useEffect, useRef } from 'react'
// import gsap from 'gsap'

// type LoaderProps = {
//   loading: boolean
//   onBootComplete: () => void
//   onDone: () => void
// }

// export function Loader({ loading, onBootComplete, onDone }: LoaderProps) {
//   const loaderRef = useRef<HTMLDivElement | null>(null)
//   const lineRef = useRef<HTMLDivElement | null>(null)
//   const counterRef = useRef<HTMLSpanElement | null>(null)
//   const stageRef = useRef<HTMLDivElement | null>(null)
//   const particleRefs = useRef<Array<HTMLDivElement | null>>([])
//   const bootMarkedRef = useRef(false)
//   const progressRef = useRef(0)

//   useEffect(() => {
//     const loader = loaderRef.current
//     const line = lineRef.current
//     const counter = counterRef.current
//     const stage = stageRef.current
//     if (!loader || !line || !counter || !stage) return

//     const particles = particleRefs.current.filter(Boolean) as HTMLDivElement[]
    
//     const ctx = gsap.context(() => {
//       const timeline = gsap.timeline({
//         paused: true,
//         defaults: { ease: 'expo.out' },
//         onComplete: () => {
//           onDone()
//           gsap.set(loader, { display: 'none' })
//         },
//       })

//       timeline
//         .set(loader, {
//           autoAlpha: 1,
//           display: 'flex',
//           scale: 1,
//           backgroundColor: '#0d0d0d',
//         })
//         .set(line, { scaleX: 0, transformOrigin: 'left center' })
//         .set(counter, { textContent: '0' })
//         .fromTo(
//           '.loader-title',
//           { scale: 0.8, opacity: 0, filter: 'blur(15px)' },
//           { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 1.2, ease: 'expo.out' }
//         )
//         .from('.loader-title-char', {
//           y: 70,
//           opacity: 0,
//           rotateX: -90,
//           stagger: 0.03,
//           duration: 1.4,
//           ease: 'expo.out',
//         }, '-=0.8')
//         .addLabel('progress')
//         .to(line, { scaleX: 1, duration: 2.5, ease: 'none' }, 'progress')
        
//       const exitTimeline = gsap.timeline({ paused: true })
//       exitTimeline
//         .to(
//           stage,
//           {
//             scale: 1.25,
//             opacity: 0,
//             filter: 'blur(30px)',
//             duration: 1.1,
//             ease: 'expo.inOut',
//           }
//         )
//         .to(
//           loader,
//           {
//             opacity: 0,
//             scale: 1.1,
//             duration: 1.2,
//             ease: 'expo.inOut',
//           },
//           '-=0.9'
//         )
//         .set(loader, { pointerEvents: 'none', display: 'none' })
//         .call(() => onDone())

//       // Initial intro
//       timeline.play()

//       // Progress Simulation
//       let targetProgress = 80
//       const updateProgress = () => {
//         if (progressRef.current < targetProgress) {
//           const increment = Math.random() * 0.4 + 0.1
//           progressRef.current = Math.min(targetProgress, progressRef.current + increment)
          
//           if (counter) {
//             counter.textContent = Math.round(progressRef.current).toString()
//           }
//           if (line) {
//             gsap.set(line, { scaleX: progressRef.current / 100 })
//           }

//           if (progressRef.current >= 95 && !bootMarkedRef.current) {
//             bootMarkedRef.current = true
//             onBootComplete()
//           }

//           if (progressRef.current < 100) {
//             requestAnimationFrame(updateProgress)
//           } else {
//             exitTimeline.play()
//           }
//         }
//       }

//       requestAnimationFrame(updateProgress)

//       const completeLoading = () => {
//         targetProgress = 100
//       }

//       // Check if already loaded or wait for load
//       if (document.readyState === 'complete') {
//         setTimeout(completeLoading, 2000) // Minimum duration for cinematic feel
//       } else {
//         window.addEventListener('load', completeLoading)
//       }

//       return () => {
//         window.removeEventListener('load', completeLoading)
//       }
//     }, loader)

//     particles.forEach((particle, index) => {
//       gsap.to(particle, {
//         x: gsap.utils.random(-80, 80),
//         y: gsap.utils.random(-120, 120),
//         scale: gsap.utils.random(0.5, 2.5),
//         duration: gsap.utils.random(2, 4),
//         delay: index * 0.02,
//         repeat: -1,
//         yoyo: true,
//         ease: 'sine.inOut',
//       })
//     })

//     return () => {
//       ctx.revert()
//       particles.forEach((particle) => gsap.killTweensOf(particle))
//     }
//   }, [onBootComplete, onDone])

//   return (
//     <div
//       ref={loaderRef}
//       className="fixed left-0 top-0 z-[9999] flex h-full w-full items-center justify-center overflow-hidden bg-[#0d0d0d]"
//     >
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute left-[-10%] top-[-10%] h-[40rem] w-[40rem] rounded-full bg-primary/25 blur-[120px]" />
//         <div className="absolute bottom-[-5%] right-[-5%] h-[45rem] w-[45rem] rounded-full bg-orange/20 blur-[130px]" />
//         <div className="hero-grain absolute inset-0 opacity-40" />
//       </div>

//       {Array.from({ length: 32 }).map((_, index) => (
//         <div
//           key={`loader-particle-${index}`}
//           ref={(node) => {
//             particleRefs.current[index] = node
//           }}
//           className="pointer-events-none absolute rounded-full"
//           style={{
//             left: `${gsap.utils.random(0, 100)}%`,
//             top: `${gsap.utils.random(0, 100)}%`,
//             width: `${gsap.utils.random(2, 6)}px`,
//             height: `${gsap.utils.random(2, 6)}px`,
//             opacity: gsap.utils.random(0.1, 0.4),
//             background: index % 2 === 0 ? '#daff02' : '#ffffff',
//             filter: 'blur(1px)',
//           }}
//         />
//       ))}

//       <div ref={stageRef} className="loader-stage relative z-10 w-[min(840px,92vw)]">
//         <h2 className="loader-title mb-10 text-center font-poppins text-6xl font-bold tracking-tighter text-white md:text-8xl">
//           {'AltoIntelligence'.split('').map((char, index) => (
//             <span
//               key={`loader-char-${index}`}
//               className={`loader-title-char inline-block ${index > 3 && index < 8 ? 'text-neon shadow-[0_0_30px_rgba(218,255,2,0.3)]' : ''}`}
//             >
//               {char}
//             </span>
//           ))}
//         </h2>
//         <div className="flex flex-col items-center">
//           <p className="mb-6 font-figtree text-xs font-black uppercase tracking-[0.4em] text-white/50">
//             INITIALIZING CORE <span ref={counterRef} className="ml-2 text-neon">0</span>%
//           </p>
//           <div className="h-[3px] w-full max-w-md overflow-hidden rounded-full bg-white/10">
//             <div
//               ref={lineRef}
//               className="h-full w-full bg-neon shadow-[0_0_35px_rgba(218,255,2,0.95)]"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

















// import { useEffect, useRef, useState } from 'react'
// import gsap from 'gsap'
// import { motion } from 'motion/react'

// type LoaderProps = {
//   loading: boolean
//   onBootComplete: () => void
//   onDone: () => void
// }

// export function Loader({ loading, onBootComplete, onDone }: LoaderProps) {
//   const loaderRef = useRef<HTMLDivElement | null>(null)
//   const counterRef = useRef<HTMLDivElement | null>(null)
//   const topPanelRef = useRef<HTMLDivElement | null>(null)
//   const bottomPanelRef = useRef<HTMLDivElement | null>(null)
//   const textRef = useRef<HTMLDivElement | null>(null)
//   const bootMarkedRef = useRef(false)
  
//   const [percent, setPercent] = useState(0)

//   useEffect(() => {
//     if (!loading) return

//     const ctx = gsap.context(() => {
//       const tl = gsap.timeline({
//         onComplete: () => {
//           // CINEMATIC EXIT SEQUENCE
//           gsap.timeline({
//             onComplete: () => onDone()
//           })
//           .to(textRef.current, { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" })
//           .to(counterRef.current, { opacity: 0, scale: 1.1, filter: "blur(20px)", duration: 0.8, ease: "power4.in" }, "-=0.3")
//           .to(topPanelRef.current, { yPercent: -100, duration: 1.2, ease: "expo.inOut" }, "-=0.2")
//           .to(bottomPanelRef.current, { yPercent: 100, duration: 1.2, ease: "expo.inOut" }, "<")
//           .set(loaderRef.current, { display: "none" })
//         }
//       })

//       // COUNTING ENGINE
//       const counter = { val: 0 }
//       tl.to(counter, {
//         val: 100,
//         duration: 3.5,
//         ease: "power4.inOut",
//         onUpdate: () => {
//           const current = Math.floor(counter.val)
//           setPercent(current)
          
//           // Trigger Boot Callback at 95%
//           if (current >= 95 && !bootMarkedRef.current) {
//             bootMarkedRef.current = true
//             onBootComplete()
//           }
//         }
//       })

//       // INITIAL REVEAL
//       tl.fromTo(counterRef.current, 
//         { opacity: 0, y: 50, scale: 0.9, filter: "blur(20px)" },
//         { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 1.5, ease: "expo.out" },
//         0
//       )
//       tl.fromTo(textRef.current,
//         { opacity: 0, letterSpacing: "1em" },
//         { opacity: 0.4, letterSpacing: "0.5em", duration: 2, ease: "power2.out" },
//         0.5
//       )

//     }, loaderRef)

//     return () => ctx.revert()
//   }, [loading, onBootComplete, onDone])

//   const formatNumber = (num: number) => num < 10 ? `0${num}` : num

//   return (
//     <div
//       ref={loaderRef}
//       className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden font-figtree"
//     >
//       {/* STEALTH SHUTTERS */}
//       <div ref={topPanelRef} className="absolute top-0 left-0 w-full h-1/2 bg-[#050505] z-0" />
//       <div ref={bottomPanelRef} className="absolute bottom-0 left-0 w-full h-1/2 bg-[#050505] z-0" />

//       {/* CENTER NARRATIVE */}
//       <div className="relative z-10 flex flex-col items-center">
//         <div ref={textRef} className="text-[#DAFF02] font-mono text-[9px] md:text-[10px] uppercase tracking-[0.5em] mb-4 font-black italic">
//           Neural Boot Sequence // Node: 0xF2A
//         </div>
        
//         <div 
//           ref={counterRef} 
//           className="text-white text-[25vw] md:text-[20vw] font-black leading-none tracking-tighter select-none flex items-start"
//         >
//           {formatNumber(percent)}
//           <span className="text-[5vw] mt-[3vw] ml-2 opacity-10">%</span>
//         </div>

//         {/* Neural Signal Bars */}
//         <div className="mt-8 flex gap-3">
//            {[0,1,2].map(i => (
//               <div key={i} className="w-1 h-10 bg-white/5 rounded-full overflow-hidden">
//                  <motion.div 
//                     initial={{ y: "100%" }}
//                     animate={{ y: "-100%" }}
//                     transition={{ duration: 1, repeat: Infinity, delay: i * 0.2, ease: "linear" }}
//                     className="w-full h-full bg-[#DAFF02]" 
//                  />
//               </div>
//            ))}
//         </div>
//       </div>

//       {/* ATMOSPHERIC NOISE OVERLAY */}
//       <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
//     </div>
//   )
// }
















import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

type LoaderProps = {
  onComplete: () => void
}

export function Loader({ onComplete }: LoaderProps) {
  const loaderRef = useRef<HTMLDivElement | null>(null)
  const curtainRef = useRef<HTMLDivElement | null>(null)
  const counterRef = useRef<HTMLDivElement | null>(null)
  const charRefs = useRef<Array<HTMLSpanElement | null>>([])
  const progressLineRef = useRef<HTMLDivElement | null>(null)
  const [percent, setPercent] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // THE LUXURY OMAYA EXIT (Vertical Curtain Reveal)
          const exitTl = gsap.timeline({
            onComplete: () => onComplete()
          })

          exitTl.to(counterRef.current, { 
            y: -100, 
            opacity: 0, 
            duration: 1, 
            ease: "expo.in" 
          })
          .to(progressLineRef.current, {
            scaleX: 0,
            duration: 0.8,
            ease: "expo.in"
          }, "-=0.8")
          .to(curtainRef.current, {
            yPercent: -100,
            duration: 1.5,
            ease: "expo.inOut"
          }, "-=0.3")
          .set(loaderRef.current, { display: "none" })
        }
      })

      // RHYTHMIC COUNTING ENGINE
      const counterObj = { val: 0 }
      tl.to(counterObj, {
        val: 100,
        duration: 3.5,
        ease: "power2.inOut",
        onUpdate: () => {
          const current = Math.floor(counterObj.val)
          setPercent(current)
        }
      })

      // ARCHITECTURAL ENTRANCE (Skewed Typography Reveal)
      tl.fromTo(charRefs.current, 
        { y: 200, skewY: 10 },
        { y: 0, skewY: 0, stagger: 0.05, duration: 1.5, ease: "expo.out" },
        0
      )
      
      tl.fromTo(progressLineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 4, ease: "power2.inOut" },
        0
      )

    }, loaderRef)

    return () => ctx.revert()
  }, [onComplete])

  const formatNumber = (num: number) => num < 10 ? `0${num}` : num

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-transparent"
    >
      {/* OMAYA CURTAIN (Obsidian Architectural Layer) */}
      <div 
        ref={curtainRef} 
        className="absolute inset-0 bg-[#0A0A0A] z-0" 
      />

      {/* CONTENT LAYER */}
      <div className="relative z-10 flex flex-col items-center w-full px-12 md:px-24">
        
        {/* SKEWED TYPOGRAPHY COUNTER */}
        <div 
          ref={counterRef} 
          className="relative flex items-end overflow-hidden mb-12"
        >
          <div className="flex font-figtree font-black text-white text-[25vw] md:text-[18vw] leading-none tracking-tighter select-none">
            {formatNumber(percent).toString().split('').map((char, i) => (
              <span 
                key={i} 
                ref={el => charRefs.current[i] = el}
                className="inline-block transition-all duration-75"
              >
                {char}
              </span>
            ))}
          </div>
          <span className="text-[#DAFF02] font-mono text-[5vw] mb-[3vw] ml-4 opacity-40 font-black">%</span>
        </div>

        {/* MINIMALIST PROGRESS LINE */}
        <div className="w-full max-w-5xl h-[1px] bg-white/5 relative overflow-hidden">
           <div 
             ref={progressLineRef}
             className="absolute top-0 left-0 h-full w-full bg-[#DAFF02] origin-left"
           />
        </div>

        {/* METADATA ACCENTS */}
        <div className="mt-12 flex justify-between w-full max-w-5xl text-white/20 font-mono text-[9px] uppercase tracking-[0.5em] font-medium italic">
           <span>Digital Core Initialization</span>
           <span className="text-[#DAFF02]/30 animate-pulse">Running Sequence: AI.O_v4</span>
        </div>
      </div>

      {/* LUXURY TEXTURE (Grid & Grain Overlay) */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none z-20" style={{ backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
    </div>
  )
}