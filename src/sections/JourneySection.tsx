import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SectionHeading } from '../components/SectionHeading'
import { useSectionTheme } from '../animations/useSectionTheme'

gsap.registerPlugin(ScrollTrigger)

const stages = [
  {
    phase: 'Before Call',
    title: 'Know More Before You Answer',
    points: ['Smart caller context', 'Property timeline insight', 'Instant deal confidence'],
  },
  {
    phase: 'During Call',
    title: 'Capture and Coach in Real Time',
    points: ['Live transcription', 'Automatic notes', 'In-call coaching nudges'],
  },
  {
    phase: 'After Call',
    title: 'Turn Every Call into Momentum',
    points: ['CRM sync', 'Actionable summary', 'Follow-up plans generated'],
  },
]

export function JourneySection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  useSectionTheme(sectionRef, '#fff4ef')

  useLayoutEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      const panels = gsap.utils.toArray<HTMLElement>('.journey-panel')
      const tween = gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          start: 'top top',
          end: () => `+=${track.offsetWidth}`,
          scrub: 1.2,
        },
      })

      gsap.from('.journey-card', {
        opacity: 0,
        y: 50,
        rotate: 3,
        stagger: 0.14,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
        },
      })

      return () => {
        tween.kill()
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} className="story-section overflow-hidden">
      <div className="mx-auto mb-12 w-[92%] max-w-7xl">
        <SectionHeading
          eyebrow="Journey storytelling"
          title="Before Call. During Call. After Call."
          description="A pinned horizontal narrative that keeps every stage connected, smooth and contextual."
        />
      </div>

      <div ref={trackRef} className="journey-track flex w-full flex-col md:h-[62vh] md:w-[300vw] md:flex-row">
        {stages.map((stage) => (
          <article key={stage.phase} className="journey-panel flex w-full items-center px-[4vw] md:w-screen">
            <div className="story-card journey-card w-full p-8 md:p-10">
              <p className="mb-3 font-figtree text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                {stage.phase}
              </p>
              <h3 className="mb-6 max-w-2xl font-poppins text-4xl font-semibold leading-[1.1] md:text-5xl">
                {stage.title}
              </h3>
              <div className="grid gap-4 md:grid-cols-3">
                {stage.points.map((point) => (
                  <div key={point} className="rounded-xl border border-dark/10 bg-white/70 p-4">
                    <p className="font-inter text-base text-dark/80">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
