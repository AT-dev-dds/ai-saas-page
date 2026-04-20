// import { useLayoutEffect, useRef } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'

// gsap.registerPlugin(ScrollTrigger)

// const modules = [
//   {
//     id: 'intel',
//     title: 'Main Intelligence Dashboard',
//     description: 'See your call performance clearly, with a complete view across your agency, all in one central dashboard.',
//     image: 'file:///home/dds/.gemini/antigravity/brain/4478839d-1ce0-4d95-87ce-7721ceaea00e/dashboard_intel_bg_1776676437177.png',
//   },
//   {
//     id: 'analytics',
//     title: 'AI Analytics Dashboard',
//     description: 'Understand what your calls are telling you. AI turns conversations into insights, making trends, performance & missed opportunities immediately visible.',
//     image: 'file:///home/dds/.gemini/antigravity/brain/4478839d-1ce0-4d95-87ce-7721ceaea00e/dashboard_analytics_bg_1776676494557.png',
//   },
//   {
//     id: 'coaching',
//     title: 'Leaderboards & Coaching',
//     description: 'See top performers and improve team quality. Identify leaders and coach your team with data-driven insights.',
//     image: 'file:///home/dds/.gemini/antigravity/brain/4478839d-1ce0-4d95-87ce-7721ceaea00e/dashboard_leaderboard_bg_1776676542281.png',
//   },
// ]

// export function DashboardSection() {
//   const sectionRef = useRef<HTMLElement | null>(null)
//   const columnsRef = useRef<Array<HTMLDivElement | null>>([])
//   const badgeRef = useRef<HTMLDivElement | null>(null)

//   useLayoutEffect(() => {
//     const section = sectionRef.current
//     const columns = columnsRef.current.filter(Boolean) as HTMLDivElement[]
//     const badge = badgeRef.current
//     if (!section || columns.length === 0 || !badge) return

//     const ctx = gsap.context(() => {
//       // Entry Animation
//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: section,
//           start: 'top 80%',
//           toggleActions: 'play none none reverse',
//         },
//       })

//       tl.fromTo(
//         badge,
//         { y: -20, opacity: 0 },
//         { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' }
//       )
//       .fromTo(
//         columns,
//         { y: 80, opacity: 0 },
//         {
//           y: 0,
//           opacity: 1,
//           duration: 1.2,
//           stagger: 0.15,
//           ease: 'expo.out',
//         },
//         '-=0.4'
//       )
//       .fromTo(
//         '.dashboard-bg',
//         { scale: 1.1, opacity: 0 },
//         { scale: 1, opacity: 1, duration: 1.5, stagger: 0.1, ease: 'power2.out' },
//         '-=1'
//       )

//       // Section Fade In over Hero
//       gsap.fromTo(
//         section,
//         { opacity: 0 },
//         {
//           opacity: 1,
//           duration: 1,
//           scrollTrigger: {
//             trigger: section,
//             start: 'top bottom',
//             end: 'top top',
//             scrub: true,
//           },
//         }
//       )
//     }, section)

//     return () => ctx.revert()
//   }, [])

//   return (
//     <section ref={sectionRef} className="relative min-h-screen w-full py-32 mt-32 bg-[#0d0d0d] overflow-hidden">
//       <div ref={badgeRef} className="dashboard-badge">
//         <div className="dot" />
//         <span>The Intelligence Layer</span>
//       </div>

//       <div className="dashboard-container">
//         {modules.map((module, index) => (
//           <div
//             key={module.id}
//             ref={(node) => {
//               columnsRef.current[index] = node
//             }}
//             className="dashboard-column group"
//             data-cursor="explore"
//           >
//             <img
//               src={module.image}
//               alt={module.title}
//               className="dashboard-bg"
//             />
//             <div className="dashboard-overlay" />
            
//             <div className="dashboard-content">
//               <h3 className="mb-4 font-poppins text-2xl font-bold uppercase tracking-wider text-white md:text-3xl lg:text-4xl">
//                 {module.title}
//               </h3>
//               <p className="mx-auto max-w-sm font-figtree text-sm leading-relaxed text-white/70 md:text-base">
//                 {module.description}
//               </p>
//             </div>

//             <div className="explore-hint">Explore Module</div>
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// }



import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// const modules = [
//   {
//     id: 'intel',
//     title: 'Main Intelligence Dashboard',
//     description: 'See your call performance clearly, with a complete view across your agency, all in one central dashboard.',
//     image: 'file:///home/dds/.gemini/antigravity/brain/4478839d-1ce0-4d95-87ce-7721ceaea00e/dashboard_intel_bg_1776676437177.png',
//     accent: '#DAFF02', // Neon green
//     rotation: -2,
//   },
//   {
//     id: 'analytics',
//     title: 'AI Analytics Dashboard',
//     description: 'Understand what your calls are telling you. AI turns conversations into insights, making trends & missed opportunities immediately visible.',
//     image: 'file:///home/dds/.gemini/antigravity/brain/4478839d-1ce0-4d95-87ce-7721ceaea00e/dashboard_analytics_bg_1776676494557.png',
//     accent: '#685BC7', // Lavender
//     rotation: 3,
//   },
//   {
//     id: 'coaching',
//     title: 'Leaderboards & Coaching',
//     description: 'See top performers and improve team quality. Identify leaders and coach your team with data-driven insights.',
//     image: 'file:///home/dds/.gemini/antigravity/brain/4478839d-1ce0-4d95-87ce-7721ceaea00e/dashboard_leaderboard_bg_1776676542281.png',
//     accent: '#FE572A', // Vibes Orange
//     rotation: -1,
//   },
// ]

const modules = [
  {
    id: 'intel',
    title: 'Main Intelligence Dashboard',
    description: 'See your call performance clearly, with a complete view across your agency, all in one central dashboard.',
    image: 'https://media.canva.com/v2/image-resize/format:PNG/height:912/quality:100/uri:ifs%3A%2F%2FM%2Fb57a47fa-f58c-4b27-91f8-44ab52ca6099/watermark:F/width:1600?csig=AAAAAAAAAAAAAAAAAAAAAEjXzsu4Ccbj2YkAIsqQeWA1W0EMMQg1HgsEyXGjeGXS&exp=1776698578&osig=AAAAAAAAAAAAAAAAAAAAAAml0ED7JZYG0lUxhCPE3H_kUgsPngsWy2dVvAoZNgab&signer=media-rpc&x-canva-quality=screen_3x',
    accent: '#DAFF02', // Neon green
    rotation: -2,
  },
  {
    id: 'analytics',
    title: 'AI Analytics Dashboard',
    description: 'Understand what your calls are telling you. AI turns conversations into insights, making trends & missed opportunities immediately visible.',
    image: 'https://media.canva.com/v2/image-resize/format:PNG/height:912/quality:100/uri:ifs%3A%2F%2FM%2F69f9e226-e97b-4126-9560-d8c8f2c89967/watermark:F/width:1600?csig=AAAAAAAAAAAAAAAAAAAAAGpHWLPhMhPuKFY6SV5xAxggl1MJaXRgup0ZnLz-QI8P&exp=1776698923&osig=AAAAAAAAAAAAAAAAAAAAAKxLDRnehMcKRT274HqL0V3BXZU0ESVos2xU3Xt-HtjN&signer=media-rpc&x-canva-quality=screen_3x',
    accent: '#685BC7', // Lavender
    rotation: 3,
  },
  {
    id: 'coaching',
    title: 'Leaderboards & Coaching',
    description: 'See top performers and improve team quality. Identify leaders and coach your team with data-driven insights.',
    image: 'https://media.canva.com/v2/image-resize/format:PNG/height:912/quality:100/uri:ifs%3A%2F%2FM%2Fc5204e00-5c01-4209-a6f4-f3f06cbbdc73/watermark:F/width:1600?csig=AAAAAAAAAAAAAAAAAAAAAEKp8Un8UJTtruT0CeNaAAg2Fmpqz6opd_j_uBvV4SZO&exp=1776701671&osig=AAAAAAAAAAAAAAAAAAAAAI778_QUXP0NK95xQ76YjikcdGsdJPTAgz3L8sNq_68j&signer=media-rpc&x-canva-quality=screen_3x',
    accent: '#FE572A', // Vibes Orange
    rotation: -1,
  },
]

export function DashboardSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const headlineRef = useRef<HTMLHeadingElement | null>(null)
  const cardsRef = useRef<Array<HTMLDivElement | null>>([])
  const decorativeShapesRef = useRef<Array<HTMLDivElement | null>>([])

  useLayoutEffect(() => {
    const section = sectionRef.current
    const headline = headlineRef.current
    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[]
    const shapes = decorativeShapesRef.current.filter(Boolean) as HTMLDivElement[]
    
    if (!section || cards.length === 0) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })

      // 1. Headline drops in with a snap
      if (headline) {
        tl.fromTo(
          headline,
          { y: 50, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }
        )
      }

      // 2. Decorative background shapes pop in
      if (shapes.length > 0) {
        tl.fromTo(
          shapes,
          { scale: 0, opacity: 0, rotation: -45 },
          { scale: 1, opacity: 1, rotation: 0, duration: 1, stagger: 0.1, ease: 'back.out(2)' },
          '-=0.4'
        )
      }

      // 3. The cards snap into place with staggered overlapping motion
      tl.fromTo(
        cards,
        { 
          y: 150, 
          scale: 0.8, 
          opacity: 0,
          rotation: (index) => modules[index].rotation * 2 // Exaggerate starting rotation
        },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          rotation: (index) => modules[index].rotation, // Settle into slight tilt
          duration: 1.2,
          stagger: 0.2,
          ease: 'back.out(1.4)', // The "spring" effect from the video
        },
        '-=0.8'
      )
      
      // 4. Parallax effect on the images inside the cards
      cards.forEach((card) => {
        const img = card.querySelector('img')
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.2 },
            { 
              scale: 1, 
              duration: 1.5, 
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              }
            }
          )
        }
      })

    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full py-32 bg-[#2A2A2A] overflow-hidden">
      
      {/* Decorative Background Elements (Like the video's stars/circles) */}
      <div 
        ref={(el) => { decorativeShapesRef.current[0] = el }}
        className="absolute top-20 right-10 w-48 h-48 rounded-full bg-[#DAFF02] opacity-80 mix-blend-screen"
      />
      <div 
        ref={(el) => { decorativeShapesRef.current[1] = el }}
        className="absolute bottom-40 left-10 w-64 h-64 bg-[#FE572A] opacity-80 rotate-12"
        style={{ clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)' }}
      />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Huge, bold, uppercase headline matching the video style */}
        <h2 
          ref={headlineRef}
          className="font-poppins text-5xl md:text-7xl font-bold text-[#FAFAF9] uppercase tracking-tighter mb-24 max-w-4xl leading-none"
        >
          The Intelligence <br/>
          <span className="text-[#DAFF02]">Speaks For Itself.</span>
        </h2>

        {/* Masonry/Scattered Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative">
          {modules.map((module, index) => {
            // Calculate staggered grid columns to create the overlapping look
            const colSpans = [
              "md:col-span-8 md:col-start-1 z-10", // Large left
              "md:col-span-6 md:col-start-7 -mt-24 z-20", // Overlapping right
              "md:col-span-8 md:col-start-3 -mt-16 z-30", // Centered bottom overlap
            ]

            return (
              <div
                key={module.id}
                ref={(node) => { cardsRef.current[index] = node }}
                className={`group relative ${colSpans[index]} transform-gpu transition-transform hover:z-50`}
              >
                {/* Brutalist Card Wrapper with thick border and sharp drop shadow */}
                <div 
                  className="bg-[#FAFAF9] border-4 border-[#2A2A2A] rounded-xl overflow-hidden shadow-[12px_12px_0px_0px_rgba(104,91,199,1)]"
                  style={{ boxShadow: `12px 12px 0px 0px ${module.accent}` }}
                >
                  
                  {/* Top Bar (Browser/Window mock style often seen in this aesthetic) */}
                  <div className="border-b-4 border-[#2A2A2A] p-4 flex items-center gap-2 bg-white">
                    <div className="w-4 h-4 rounded-full border-2 border-[#2A2A2A] bg-[#FE572A]" />
                    <div className="w-4 h-4 rounded-full border-2 border-[#2A2A2A] bg-[#DAFF02]" />
                    <div className="w-4 h-4 rounded-full border-2 border-[#2A2A2A] bg-[#685BC7]" />
                  </div>

                  <div className="p-8 md:p-10 relative overflow-hidden">
                    {/* Content */}
                    <div className="relative z-10">
                      <h3 className="font-poppins text-3xl md:text-5xl font-black uppercase text-[#2A2A2A] leading-tight mb-4 mix-blend-difference">
                        {module.title}
                      </h3>
                      <p className="font-figtree text-lg font-medium text-[#2A2A2A]/80 max-w-md">
                        {module.description}
                      </p>
                    </div>

                    {/* Image Container */}
                    <div className="mt-8 relative h-64 md:h-80 w-full rounded-lg border-4 border-[#2A2A2A] overflow-hidden bg-[#2A2A2A]">
                      <img
                        src={module.image}
                        alt={module.title}
                        className="w-full h-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
                      />
                    </div>
                  </div>

                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}