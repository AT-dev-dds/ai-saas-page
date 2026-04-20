import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SectionHeading } from '../components/SectionHeading'
import { useSectionTheme } from '../animations/useSectionTheme'

gsap.registerPlugin(ScrollTrigger)

const process = [
  { step: '01', title: 'We map your system', copy: 'Connect your inbound workflows and define your ideal call outcomes.' },
  { step: '02', title: 'Go live in days', copy: 'AI assistant is trained on scripts, FAQs and objection handling patterns.' },
  { step: '03', title: 'Scale with confidence', copy: 'Get call summaries, missed-opportunity alerts and coaching loops continuously.' },
]

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const lineRef = useRef<SVGPathElement | null>(null)
  const stepsRef = useRef<Array<HTMLDivElement | null>>([])
  useSectionTheme(sectionRef, '#f3f2ff')

  useLayoutEffect(() => {
    const section = sectionRef.current
    const path = lineRef.current
    if (!section || !path) return

    const length = path.getTotalLength()
    path.style.strokeDasharray = `${length}`
    path.style.strokeDashoffset = `${length}`
    const stepNodes = stepsRef.current.filter(Boolean) as HTMLDivElement[]

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
          end: 'bottom 55%',
          scrub: true,
        },
      })

      gsap.from(stepNodes, {
        opacity: 0,
        y: 35,
        stagger: 0.16,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 68%',
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="story-section">
      <div className="mx-auto w-[92%] max-w-7xl">
        <SectionHeading
          eyebrow="Launch process"
          title="Set up around your agency in three steps"
          description="A clean onboarding arc, designed to go from setup to value in days."
        />

        <svg viewBox="0 0 1200 140" className="my-10 w-full" fill="none">
          <path
            ref={lineRef}
            d="M20 90 C 260 20, 430 130, 620 80 C 830 30, 980 110, 1180 70"
            stroke="#685BC7"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>

        <div className="grid gap-4 md:grid-cols-3">
          {process.map((item, index) => (
            <article
              key={item.step}
              ref={(node) => {
                stepsRef.current[index] = node as HTMLDivElement | null
              }}
              className="story-card p-6"
            >
              <p className="mb-3 font-figtree text-sm font-semibold tracking-[0.2em] text-primary">
                {item.step}
              </p>
              <h3 className="mb-3 font-poppins text-2xl font-semibold text-dark">{item.title}</h3>
              <p className="text-sm leading-relaxed text-dark/75">{item.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
