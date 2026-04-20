import { useLayoutEffect } from 'react'
import type { MutableRefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useSectionTheme(
  sectionRef: MutableRefObject<HTMLElement | null>,
  color: string,
) {
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => {
        gsap.to(':root', { duration: 0.7, '--color-bg': color, ease: 'power3.out' })
      },
      onEnterBack: () => {
        gsap.to(':root', { duration: 0.7, '--color-bg': color, ease: 'power3.out' })
      },
    })

    return () => {
      trigger.kill()
    }
  }, [color, sectionRef])
}
