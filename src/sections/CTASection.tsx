import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MagneticButton } from '../components/MagneticButton'
import { useSectionTheme } from '../animations/useSectionTheme'

gsap.registerPlugin(ScrollTrigger)

export function CTASection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const handRef = useRef<HTMLDivElement | null>(null)
  const buttonRef = useRef<HTMLDivElement | null>(null)
  useSectionTheme(sectionRef, '#fafaf9')

  useLayoutEffect(() => {
    const section = sectionRef.current
    const hand = handRef.current
    const buttonWrap = buttonRef.current
    if (!section || !hand || !buttonWrap) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        hand,
        { xPercent: -100, opacity: 0 },
        {
          xPercent: 0,
          opacity: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 45%',
            scrub: true,
          },
        },
      )

      gsap.to(buttonWrap, {
        scale: 1.04,
        repeat: -1,
        yoyo: true,
        duration: 1.2,
        ease: 'sine.inOut',
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="story-section pb-24">
      <div className="mx-auto w-[92%] max-w-7xl">
        <div className="story-card relative overflow-hidden rounded-[2rem] border border-primary/20 bg-gradient-to-br from-dark via-primary to-orange px-6 py-14 text-white md:px-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(218,255,2,0.2),transparent_45%)]" />
          <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="mb-3 font-figtree text-xs uppercase tracking-[0.2em] text-white/80">
                Ready to transform your call flow
              </p>
              <h2 className="mb-4 max-w-2xl font-poppins text-4xl font-semibold leading-[1.06] md:text-6xl">
                Build your AI reception layer in under 7 days.
              </h2>
              <p className="max-w-xl text-white/85">
                Plug into your existing CRM and start converting more opportunities with less admin.
              </p>
            </div>
            <div ref={buttonRef}>
              <MagneticButton className="border-transparent" label="Start Free Strategy Call" />
            </div>
          </div>

          <div
            ref={handRef}
            className="pointer-events-none absolute -bottom-4 left-8 hidden h-24 w-24 rotate-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-4xl md:flex"
          >
            {'->'}
          </div>
        </div>
      </div>
    </section>
  )
}
