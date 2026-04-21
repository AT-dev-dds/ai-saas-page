import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function Cursor() {  
  const dotRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring || window.matchMedia('(pointer: coarse)').matches) return

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' })
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' })
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' })
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' })

    const mouseMove = (event: MouseEvent) => {
      moveDotX(event.clientX)
      moveDotY(event.clientY)
      moveRingX(event.clientX)
      moveRingY(event.clientY)
    }

    const interactiveEnter = (target: EventTarget | null) => {
      const element = target as HTMLElement | null
      if (!element) return
      
      const cursorType = element.getAttribute('data-cursor')
      const isButton = element.tagName.toLowerCase() === 'button'
      const isLink = element.tagName.toLowerCase() === 'a'
      const isExplore = cursorType === 'explore'
      const isView = cursorType === 'view'
      const isRead = cursorType === 'read'
      const isSpecial = isExplore || isView || isRead

      gsap.to(ring, {
        scale: isSpecial ? 4.8 : (isButton ? 1.9 : 1.6),
        borderColor: isLink ? '#fe572a' : '#daff02',
        borderWidth: isSpecial ? '1.5px' : '1px',
        backgroundColor: isSpecial ? 'rgba(218,255,2,0.1)' : 'transparent',
        boxShadow: isLink
          ? '0 0 20px rgba(254,87,42,0.45)'
          : (isSpecial ? '0 0 35px rgba(218,255,2,0.3)' : '0 0 26px rgba(218,255,2,0.6)'),
        duration: 0.4,
        ease: 'back.out(1.7)',
        opacity: 1,
      })

      if (isSpecial) {
        const text = isExplore ? 'Explore' : (isView ? 'View' : 'Read')
        const textEl = document.querySelector('.cursor-text')
        if (textEl) textEl.textContent = text
        gsap.to('.cursor-text', { opacity: 1, scale: 1, duration: 0.3 })
      }

      gsap.to(dot, {
        scale: isSpecial ? 0 : (isButton ? 1.15 : 0.75),
        backgroundColor: isLink ? '#fe572a' : '#daff02',
        duration: 0.2,
        opacity: isSpecial ? 0 : 1,
      })
    }

    const interactiveLeave = () => {
      gsap.to(ring, {
        scale: 1,
        opacity: 0.35,
        borderColor: '#685bc7',
        borderWidth: '1px',
        backgroundColor: 'transparent',
        boxShadow: '0 0 14px rgba(104,91,199,0.32)',
        duration: 0.3,
        ease: 'power3.out',
      })
      gsap.to('.cursor-text', { opacity: 0, scale: 0.5, duration: 0.2 })
      gsap.to(dot, { scale: 1, opacity: 1, duration: 0.2, ease: 'power3.out' })
    }

    const mouseOver = (event: Event) => {
      const target = event.target as HTMLElement | null
      if (!target) return
      const interactive = target.closest('button, a, [data-cursor="interactive"], [data-cursor="explore"]')
      if (interactive) interactiveEnter(interactive)
    }
    const mouseOut = (event: Event) => {
      const target = event.target as HTMLElement | null
      if (!target) return
      const interactive = target.closest('button, a, [data-cursor="explore"], [data-cursor="view"], [data-cursor="read"]')
      if (interactive) interactiveLeave()
    }

    window.addEventListener('mousemove', mouseMove)
    document.addEventListener('mouseover', mouseOver)
    document.addEventListener('mouseout', mouseOut)

    return () => {
      window.removeEventListener('mousemove', mouseMove)
      document.removeEventListener('mouseover', mouseOver)
      document.removeEventListener('mouseout', mouseOut)
    }
  }, [])

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null
  }

  return (
    <>
      <div 
        ref={ringRef} 
        className="custom-cursor-ring fixed left-0 top-0 z-[100] hidden md:flex items-center justify-center opacity-35 pointer-events-none"
      >
        <span className="cursor-text absolute font-figtree text-[10px] font-bold uppercase tracking-widest text-brand-neon opacity-0 scale-50">
          Explore
        </span>
      </div>
      <div 
        ref={dotRef} 
        className="custom-cursor-dot fixed left-0 top-0 z-[101] hidden md:block opacity-1 pointer-events-none" 
      />
    </>
  )
}
