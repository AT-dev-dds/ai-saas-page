import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HeroSection } from './sections/HeroSection'

import { JourneySection } from './sections/JourneySection'
import { TestimonialSection } from './sections/TestimonialSection'
import { ProcessSection } from './sections/ProcessSection'
import { CTASection } from './sections/CTASection'
import { Loader } from './components/Loader'
import { Cursor } from './components/Cursor'
import { useSmoothScroll } from './animations/useSmoothScroll'
import { useSplitTextReveal } from './animations/useSplitTextReveal'

import { FeatureListSection } from './sections/FeatureListSection'
import { DashboardSection } from './sections/DashboardSection'

function App() {
  const [loading, setLoading] = useState(true)
  const [isLoaded, setIsLoaded] = useState(false)
  const [heroSettled, setHeroSettled] = useState(false)
  const mainRef = useRef<HTMLElement | null>(null)
  const heroEntryRef = useRef<HTMLDivElement | null>(null)

  useSmoothScroll()
  useSplitTextReveal()

useEffect(() => {
  const heroEntry = heroEntryRef.current
  if (!heroEntry) return

  gsap.set(heroEntry, {
    opacity: 0,
    visibility: 'hidden',
    scale: 1.08,
    filter: 'blur(10px)',
    transformOrigin: 'center center',
  })
}, [])

  useEffect(() => {
    document.body.style.overflow = heroSettled ? 'auto' : 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [heroSettled])

  useEffect(() => {
    const heroEntry = heroEntryRef.current
    if (!heroEntry || loading || !isLoaded || heroSettled) return

    const timeline = gsap.timeline({
      defaults: { ease: 'expo.out' },
      onComplete: () => {
        gsap.set(heroEntry, {
          opacity: 1,
          visibility: 'visible',
          filter: 'blur(0px)',
          scale: 1,
          clearProps: 'transform',
        })
        heroEntry.classList.add('hero-ready')
        setHeroSettled(true)
      },
    })

    timeline.fromTo(
      heroEntry,
      {
        opacity: 0,
        visibility: 'visible',
        scale: 1.05,
        filter: 'blur(10px)',
      },
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 1.2,
        ease: 'expo.out',
      }
    )

    return () => {
      timeline.kill()
    }
  }, [loading, isLoaded, heroSettled])

  const handleBootComplete = useCallback(() => {
    setIsLoaded(true)
  }, [])

  const handleLoaderDone = useCallback(() => {
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!heroSettled) return
    ScrollTrigger.refresh()
  }, [heroSettled])

  return (
    <>
      <div className="noise-overlay" />
      <Loader
        loading={loading}
        onBootComplete={handleBootComplete}
        onDone={handleLoaderDone}
      />
      <Cursor />
      <main ref={mainRef} className="relative">
        <div className="lens-surface" />
        <div ref={heroEntryRef} className="hero-entry">
          <HeroSection />
        </div>
        <div className="next-section">
          <FeatureListSection/>
          <DashboardSection/>
          <JourneySection />
          <TestimonialSection />
          <ProcessSection />
          <CTASection />
        </div>
      </main>
    </>
  )
}

export default App
