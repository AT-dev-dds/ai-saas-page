import { useRef } from 'react'
import type { MouseEvent } from 'react'

type MagneticButtonProps = {
  label: string
  className?: string
}

export function MagneticButton({ label, className = '' }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null)

  const handleMove = (event: MouseEvent<HTMLButtonElement>) => {
    const element = buttonRef.current
    if (!element || window.innerWidth < 768) return

    const box = element.getBoundingClientRect()
    const moveX = event.clientX - (box.left + box.width / 2)
    const moveY = event.clientY - (box.top + box.height / 2)
    const damp = 0.18
    element.style.transform = `translate(${moveX * damp}px, ${moveY * damp}px) scale(1.02)`
  }

  const handleLeave = () => {
    const element = buttonRef.current
    if (!element) return
    element.style.transform = 'translate(0px, 0px) scale(1)'
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`magnetic-btn rounded-full border border-dark/15 bg-neon px-7 py-3 font-figtree text-sm font-semibold uppercase tracking-[0.16em] text-dark shadow-[0_12px_30px_rgba(218,255,2,0.3)] ${className}`}
    >
      {label}
    </button>
  )
}
