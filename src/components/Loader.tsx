import { useEffect, useRef } from 'react'
import gsap from 'gsap'

type LoaderProps = {
  loading: boolean
  onBootComplete: () => void
  onDone: () => void
}

export function Loader({ loading, onBootComplete, onDone }: LoaderProps) {
  const loaderRef = useRef<HTMLDivElement | null>(null)
  const lineRef = useRef<HTMLDivElement | null>(null)
  const counterRef = useRef<HTMLSpanElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const particleRefs = useRef<Array<HTMLDivElement | null>>([])
  const bootMarkedRef = useRef(false)
  const progressRef = useRef(0)

  useEffect(() => {
    const loader = loaderRef.current
    const line = lineRef.current
    const counter = counterRef.current
    const stage = stageRef.current
    if (!loader || !line || !counter || !stage) return

    const particles = particleRefs.current.filter(Boolean) as HTMLDivElement[]
    
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        paused: true,
        defaults: { ease: 'expo.out' },
        onComplete: () => {
          onDone()
          gsap.set(loader, { display: 'none' })
        },
      })

      timeline
        .set(loader, {
          autoAlpha: 1,
          display: 'flex',
          scale: 1,
          backgroundColor: '#0d0d0d',
        })
        .set(line, { scaleX: 0, transformOrigin: 'left center' })
        .set(counter, { textContent: '0' })
        .fromTo(
          '.loader-title',
          { scale: 0.8, opacity: 0, filter: 'blur(15px)' },
          { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 1.2, ease: 'expo.out' }
        )
        .from('.loader-title-char', {
          y: 70,
          opacity: 0,
          rotateX: -90,
          stagger: 0.03,
          duration: 1.4,
          ease: 'expo.out',
        }, '-=0.8')
        .addLabel('progress')
        .to(line, { scaleX: 1, duration: 2.5, ease: 'none' }, 'progress')
        
      const exitTimeline = gsap.timeline({ paused: true })
      exitTimeline
        .to(
          stage,
          {
            scale: 1.25,
            opacity: 0,
            filter: 'blur(30px)',
            duration: 1.1,
            ease: 'expo.inOut',
          }
        )
        .to(
          loader,
          {
            opacity: 0,
            scale: 1.1,
            duration: 1.2,
            ease: 'expo.inOut',
          },
          '-=0.9'
        )
        .set(loader, { pointerEvents: 'none', display: 'none' })
        .call(() => onDone())

      // Initial intro
      timeline.play()

      // Progress Simulation
      let targetProgress = 80
      const updateProgress = () => {
        if (progressRef.current < targetProgress) {
          const increment = Math.random() * 0.4 + 0.1
          progressRef.current = Math.min(targetProgress, progressRef.current + increment)
          
          if (counter) {
            counter.textContent = Math.round(progressRef.current).toString()
          }
          if (line) {
            gsap.set(line, { scaleX: progressRef.current / 100 })
          }

          if (progressRef.current >= 95 && !bootMarkedRef.current) {
            bootMarkedRef.current = true
            onBootComplete()
          }

          if (progressRef.current < 100) {
            requestAnimationFrame(updateProgress)
          } else {
            exitTimeline.play()
          }
        }
      }

      requestAnimationFrame(updateProgress)

      const completeLoading = () => {
        targetProgress = 100
      }

      // Check if already loaded or wait for load
      if (document.readyState === 'complete') {
        setTimeout(completeLoading, 2000) // Minimum duration for cinematic feel
      } else {
        window.addEventListener('load', completeLoading)
      }

      return () => {
        window.removeEventListener('load', completeLoading)
      }
    }, loader)

    particles.forEach((particle, index) => {
      gsap.to(particle, {
        x: gsap.utils.random(-80, 80),
        y: gsap.utils.random(-120, 120),
        scale: gsap.utils.random(0.5, 2.5),
        duration: gsap.utils.random(2, 4),
        delay: index * 0.02,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    })

    return () => {
      ctx.revert()
      particles.forEach((particle) => gsap.killTweensOf(particle))
    }
  }, [onBootComplete, onDone])

  return (
    <div
      ref={loaderRef}
      className="fixed left-0 top-0 z-[9999] flex h-full w-full items-center justify-center overflow-hidden bg-[#0d0d0d]"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-[-10%] h-[40rem] w-[40rem] rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute bottom-[-5%] right-[-5%] h-[45rem] w-[45rem] rounded-full bg-orange/20 blur-[130px]" />
        <div className="hero-grain absolute inset-0 opacity-40" />
      </div>

      {Array.from({ length: 32 }).map((_, index) => (
        <div
          key={`loader-particle-${index}`}
          ref={(node) => {
            particleRefs.current[index] = node
          }}
          className="pointer-events-none absolute rounded-full"
          style={{
            left: `${gsap.utils.random(0, 100)}%`,
            top: `${gsap.utils.random(0, 100)}%`,
            width: `${gsap.utils.random(2, 6)}px`,
            height: `${gsap.utils.random(2, 6)}px`,
            opacity: gsap.utils.random(0.1, 0.4),
            background: index % 2 === 0 ? '#daff02' : '#ffffff',
            filter: 'blur(1px)',
          }}
        />
      ))}

      <div ref={stageRef} className="loader-stage relative z-10 w-[min(840px,92vw)]">
        <h2 className="loader-title mb-10 text-center font-poppins text-6xl font-bold tracking-tighter text-white md:text-8xl">
          {'AltoIntelligence'.split('').map((char, index) => (
            <span
              key={`loader-char-${index}`}
              className={`loader-title-char inline-block ${index > 3 && index < 8 ? 'text-neon shadow-[0_0_30px_rgba(218,255,2,0.3)]' : ''}`}
            >
              {char}
            </span>
          ))}
        </h2>
        <div className="flex flex-col items-center">
          <p className="mb-6 font-figtree text-xs font-black uppercase tracking-[0.4em] text-white/50">
            INITIALIZING CORE <span ref={counterRef} className="ml-2 text-neon">0</span>%
          </p>
          <div className="h-[3px] w-full max-w-md overflow-hidden rounded-full bg-white/10">
            <div
              ref={lineRef}
              className="h-full w-full bg-neon shadow-[0_0_35px_rgba(218,255,2,0.95)]"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
