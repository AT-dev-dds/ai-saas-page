import { useLayoutEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface HeroSectionProps {
  onEntryComplete?: () => void
  isLoaded?: boolean
}

export function HeroSection({ onEntryComplete, isLoaded }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const heroStageRef = useRef<HTMLDivElement | null>(null)
  const subheadingRef = useRef<HTMLParagraphElement | null>(null)
  const textBlockRef = useRef<HTMLDivElement | null>(null)
  const imageRef = useRef<HTMLDivElement | null>(null)
  const ctaRef = useRef<HTMLButtonElement | null>(null)
  const orbRef = useRef<HTMLDivElement | null>(null)
  const portalRingRef = useRef<HTMLDivElement | null>(null)
  const vignetteRef = useRef<HTMLDivElement | null>(null)
  const blobOneRef = useRef<HTMLDivElement | null>(null)
  const blobTwoRef = useRef<HTMLDivElement | null>(null)
  const blobThreeRef = useRef<HTMLDivElement | null>(null)
  const particleRefs = useRef<Array<HTMLDivElement | null>>([])

  useLayoutEffect(() => {
    const section = sectionRef.current
    const stage = heroStageRef.current
    const subheading = subheadingRef.current
    const textBlock = textBlockRef.current
    const image = imageRef.current
    const cta = ctaRef.current
    const orb = orbRef.current
    const portalRing = portalRingRef.current
    const vignette = vignetteRef.current
    const blobOne = blobOneRef.current
    const blobTwo = blobTwoRef.current
    const blobThree = blobThreeRef.current
    if (
      !section ||
      !stage ||
      !subheading ||
      !textBlock ||
      !image ||
      !cta ||
      !orb ||
      !portalRing ||
      !vignette ||
      !blobOne ||
      !blobTwo ||
      !blobThree
    ) {
      return
    }

    const ctx = gsap.context(() => {
      const headingWords = gsap.utils.toArray<HTMLElement>('.hero-headline-word')
      const particles = particleRefs.current.filter(Boolean) as HTMLDivElement[]
      const nextSection = document.querySelector('.next-section')

      const intro = gsap.timeline({ 
        defaults: { ease: 'expo.out' },
        onComplete: () => {
          if (onEntryComplete) onEntryComplete()
        }
      })
      intro
        .fromTo(orb, { scale: 0, opacity: 0.24 }, { scale: 1.3, opacity: 1, duration: 1.1 })
        .from(
          headingWords,
          {
            y: 100,
            opacity: 0,
            stagger: 0.03,
            duration: 0.8,
            ease: 'expo.out',
          },
          '-=0.45',
        )
        .from(
          subheading,
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: 'expo.out',
          },
          '+=0.1',
        )
        .from(
          image,
          {
            scale: 1.1,
            y: 35,
            opacity: 0,
            duration: 1.2,
            ease: 'expo.out',
          },
          '-=0.6',
        )
        .from(
          cta,
          {
            y: 18,
            scale: 0.88,
            opacity: 0,
            duration: 0.6,
            ease: 'expo.out',
          },
          '-=0.35',
        )

      // Scroll Zoom Effect (Scale down and blur as we scroll)
      gsap.to(stage, {
        scale: 0.8,
        opacity: 0.1,
        filter: 'blur(10px)',
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to(image, {
        y: -16,
        repeat: -1,
        yoyo: true,
        duration: 3.6,
        ease: 'sine.inOut',
      })

      particles.forEach((particle, index) => {
        gsap.to(particle, {
          x: gsap.utils.random(-42, 42),
          y: gsap.utils.random(-80, 65),
          duration: gsap.utils.random(3.8, 7.4),
          delay: index * 0.08,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })

      gsap.to(blobOne, {
        xPercent: 12,
        yPercent: -8,
        duration: 8.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(blobTwo, {
        xPercent: -10,
        yPercent: 8,
        duration: 10.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(blobThree, {
        xPercent: 6,
        yPercent: 10,
        duration: 9.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(cta, {
        boxShadow: '0 0 0 rgba(218,255,2,0), 0 0 38px rgba(218,255,2,0.45)',
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, section)

    return () => ctx.revert()
  }, [])

  const handleParallax = (event: MouseEvent<HTMLElement>) => {
    const section = sectionRef.current
    const image = imageRef.current
    if (!section || !image || window.innerWidth < 768) return
    const box = section.getBoundingClientRect()
    const x = (event.clientX - (box.left + box.width / 2)) / box.width
    const y = (event.clientY - (box.top + box.height / 2)) / box.height
    gsap.to(image, {
      x: x * 26,
      y: y * 18,
      duration: 0.6,
      ease: 'power3.out',
    })
  }

  const handleParallaxLeave = () => {
    const image = imageRef.current
    if (!image) return
    gsap.to(image, { x: 0, y: 0, duration: 0.8, ease: 'expo.out' })
  }

  const handleMagneticMove = (event: MouseEvent<HTMLButtonElement>) => {
    const button = ctaRef.current
    if (!button || window.innerWidth < 768) return
    const box = button.getBoundingClientRect()
    const deltaX = event.clientX - (box.left + box.width / 2)
    const deltaY = event.clientY - (box.top + box.height / 2)
    gsap.to(button, {
      x: deltaX * 0.22,
      y: deltaY * 0.22,
      scale: 1.07,
      boxShadow: '0 22px 45px rgba(218,255,2,0.38), 0 0 24px rgba(104,91,199,0.32)',
      duration: 0.32,
      ease: 'power4.out',
    })
  }

  const handleMagneticLeave = () => {
    const button = ctaRef.current
    if (!button) return
    gsap.to(button, {
      x: 0,
      y: 0,
      scale: 1,
      boxShadow: '0 12px 30px rgba(218,255,2,0.3)',
      duration: 0.5,
      ease: 'expo.out',
    })
  }

  const headingText = 'AI Phone System For High Velocity Teams'

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleParallax}
      onMouseLeave={handleParallaxLeave}
      className="relative min-h-screen overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#1f1f21]">
        <div
          ref={blobOneRef}
          className="absolute left-[-10%] top-[-15%] h-[32rem] w-[32rem] rounded-full bg-[#685BC7]/75 blur-[46px]"
        />
        <div
          ref={blobTwoRef}
          className="absolute right-[-8%] top-[18%] h-[28rem] w-[28rem] rounded-full bg-[#FE572A]/70 blur-[42px]"
        />
        <div
          ref={blobThreeRef}
          className="absolute bottom-[-20%] left-[28%] h-[34rem] w-[34rem] rounded-full bg-[#DAFF02]/30 blur-[54px]"
        />
        <div className="hero-grain absolute inset-0 opacity-30" />
        <div
          ref={vignetteRef}
          className="absolute inset-0 opacity-10"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(104,91,199,0) 30%, rgba(12,12,16,0.58) 100%)',
          }}
        />
      </div>

      {Array.from({ length: 18 }).map((_, index) => (
        <div
          key={`particle-${index}`}
          ref={(node) => {
            particleRefs.current[index] = node
          }}
          className="pointer-events-none absolute rounded-full"
          style={{
            left: `${8 + ((index * 13) % 86)}%`,
            top: `${10 + ((index * 17) % 70)}%`,
            width: `${4 + (index % 4)}px`,
            height: `${4 + (index % 4)}px`,
            opacity: 0.32 + ((index % 5) * 0.07),
            background:
              index % 3 === 0 ? 'rgba(218,255,2,0.85)' : index % 2 === 0 ? 'rgba(255,255,255,0.75)' : 'rgba(104,91,199,0.9)',
          }}
        />
      ))}

      <div
        ref={orbRef}
        className="absolute left-1/2 top-[45%] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/45 blur-[100px]"
      />
      <div
        ref={portalRingRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[48rem] w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-neon/20 opacity-0 mix-blend-screen"
      />

      <div ref={heroStageRef} className="relative flex min-h-screen items-center pt-[5vh]">
        <div className="hero-content mx-auto grid w-[92%] max-w-7xl items-center gap-10 py-24 md:grid-cols-2">
          <div ref={textBlockRef} className="text-white">
            <p className="mb-5 inline-flex rounded-full border border-white/30 bg-white/10 px-3 py-1 font-figtree text-xs font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-md">
            AI Calling Platform
            </p>
            <h1 className="mb-6 max-w-3xl font-poppins text-5xl font-semibold leading-[0.96] tracking-tight md:text-7xl">
              {headingText.split(' ').map((word) => (
                <span key={word} className="mr-[0.32em] inline-block overflow-hidden align-top">
                  <span className="hero-headline-word inline-block">{word}</span>
                </span>
              ))}
            </h1>
            <p ref={subheadingRef} className="mb-8 max-w-xl font-inter text-base leading-relaxed text-white/80 md:text-lg">
              Capture, analyze and activate every call with a cinematic intelligence layer that
              keeps your team one step ahead.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                ref={ctaRef}
                type="button"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                data-cursor="interactive"
                className="rounded-full border border-white/20 bg-neon px-8 py-3 font-figtree text-sm font-semibold uppercase tracking-[0.14em] text-dark backdrop-blur-md shadow-[0_12px_30px_rgba(218,255,2,0.3)]"
              >
                Book a Demo
              </button>
            </div>
          </div>

          <div ref={imageRef} className="relative">
            <div className="absolute -inset-4 rounded-[2rem] border border-neon/30 bg-neon/10 blur-xl" />
            <div className="relative overflow-hidden rounded-[1.6rem] border border-white/20 bg-white/[0.05] p-3 backdrop-blur-[20px]">
              <div className="rounded-[1.1rem] bg-gradient-to-br from-dark via-primary to-orange p-7 text-white">
                <div className="mb-7 flex items-center justify-between">
                  <p className="font-figtree text-xs uppercase tracking-[0.18em] text-white/70">
                    Intelligence View
                  </p>
                  <p className="rounded-full border border-white/25 bg-white/12 px-3 py-1 font-inter text-xs">
                    Live
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/15 bg-white/12 p-4 backdrop-blur-md">
                    <p className="font-figtree text-[11px] uppercase tracking-[0.15em] text-white/70">
                      Calls Closed
                    </p>
                    <p className="mt-2 font-poppins text-3xl font-semibold">1,842</p>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-white/12 p-4 backdrop-blur-md">
                    <p className="font-figtree text-[11px] uppercase tracking-[0.15em] text-white/70">
                      Missed This Week
                    </p>
                    <p className="mt-2 font-poppins text-3xl font-semibold">2</p>
                  </div>
                </div>
                <div className="mt-4 rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
                  <p className="font-inter text-sm text-white/85">
                    "New valuation call detected. Follow-up generated and synced to CRM in 3
                    seconds."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
