import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useSplitTextReveal() {
  useLayoutEffect(() => {
    const headings = Array.from(document.querySelectorAll<HTMLElement>('.split-heading'))

    headings.forEach((heading) => {
      if (heading.dataset.split === 'done') return
      const text = heading.textContent ?? ''
      heading.innerHTML = text
        .split('')
        .map((char) =>
          char === ' ' ? ' ' : `<span class="split-char" aria-hidden="true">${char}</span>`,
        )
        .join('')
      heading.dataset.split = 'done'
    })

    const chars = gsap.utils.toArray<HTMLElement>('.split-char')
    if (chars.length === 0) return

    const animation = gsap.from(chars, {
      opacity: 0,
      y: 22,
      rotate: 1.5,
      stagger: 0.008,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: chars[0],
        start: 'top 85%',
      },
    })

    return () => {
      animation.kill()
    }
  }, [])
}
