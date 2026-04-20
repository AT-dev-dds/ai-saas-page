

// import { useLayoutEffect, useRef } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'

// gsap.registerPlugin(ScrollTrigger)

// const TESTIMONIALS = [
//   {
//     agency: 'The Stow Brothers',
//     quote: 'The new software is so smart and feels like we are so much more advanced now.',
//     stars: 5,
//   },
//   {
//     agency: 'Grey & Co',
//     quote: 'Super innovative with the AI integration & makes life a lot easier when looking back the details of previous calls.',
//     stars: 5,
//   },
//   {
//     agency: 'Hunters',
//     quote: "Cases, files & property history pop up straight away. We've reduced missed follow-ups & AI summaries make notes effortless.",
//     stars: 5,
//   },
//   {
//     agency: 'Next Agency',
//     quote: "Integrating this into our workflow has been a total game changer for our property management team.",
//     stars: 5,
//   }
// ]

// export function TestimonialSection() {
//   const sectionRef = useRef<HTMLElement | null>(null)
//   const sliderRef = useRef<HTMLDivElement | null>(null)
//   const cardsRef = useRef<Array<HTMLDivElement | null>>([])

//   useLayoutEffect(() => {
//     const section = sectionRef.current
//     const slider = sliderRef.current
//     if (!section || !slider) return

//     const ctx = gsap.context(() => {
//       // 1. Calculate the distance to scroll horizontally
//       // We move the slider to the left by its total width minus the screen width
//       const totalWidth = slider.scrollWidth
//       const windowWidth = window.innerWidth
//       const scrollDistance = totalWidth - windowWidth

//       // 2. The "Charging" Horizontal Scroll Logic
//       gsap.to(slider, {
//         x: -scrollDistance,
//         ease: 'none', // Critical for smooth scroll-linked movement
//         scrollTrigger: {
//           trigger: section,
//           pin: true,        // Pins the section in place
//           scrub: 1,         // Smoothly links animation to scroll position
//           start: 'top top', // Starts when the top of section hits top of viewport
//           end: () => `+=${scrollDistance}`, // Length of scroll matches distance
//           invalidateOnRefresh: true, // Recalculates on window resize
//         },
//       })

//       // 3. Card "Charging" Effect (Scale and Fade)
//       cardsRef.current.forEach((card) => {
//         if (!card) return
//         gsap.fromTo(card, 
//           { scale: 0.8, opacity: 0.5 },
//           {
//             scale: 1,
//             opacity: 1,
//             ease: 'power2.out',
//             scrollTrigger: {
//               trigger: card,
//               containerAnimation: gsap.getProperty(slider, "x") as any, // Link to horizontal movement
//               start: 'left 80%',
//               end: 'left 50%',
//               scrub: true,
//             }
//           }
//         )
//       })
//     }, section)

//     return () => ctx.revert()
//   }, [])

//   return (
//     <section 
//       ref={sectionRef} 
//       className="testimonial-wrapper" 
//       style={{ overflow: 'hidden', background: '#fff' }}
//     >
//       <div className="section-header" style={{ padding: '80px 5vw 40px' }}>
//         <h2 style={{ fontSize: '3rem', fontWeight: 'bold' }}>
//           What Estate Agencies <br/> Are Seeing
//         </h2>
//       </div>

//       <div 
//         ref={sliderRef} 
//         className="testimonial-slider"
//         style={{ 
//           display: 'flex', 
//           gap: '40px', 
//           padding: '0 5vw 100px',
//           width: 'max-content' // Important to keep cards in a single line
//         }}
//       >
//         {TESTIMONIALS.map((t, i) => (
//           <div
//             key={i}
//             ref={(el) => (cardsRef.current[i] = el)}
//             className="testimonial-card"
//             style={{
//               width: '400px',
//               padding: '40px',
//               border: '1px solid #e5e7eb',
//               borderRadius: '16px',
//               backgroundColor: '#fff',
//               flexShrink: 0,
//               boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
//             }}
//           >
//             <div className="stars" style={{ display: 'flex', marginBottom: '20px' }}>
//               {Array.from({ length: t.stars }).map((_, idx) => (
//                 <span key={idx} style={{ color: '#FFD700', fontSize: '20px' }}>★</span>
//               ))}
//             </div>
            
//             <p style={{ fontSize: '1.25rem', lineHeight: '1.6', marginBottom: '30px', color: '#374151' }}>
//               "{t.quote}"
//             </p>

//             <div className="meta">
//               <span style={{ fontWeight: 'bold', color: '#111827' }}>{t.agency}</span>
//             </div>
//           </div>
//         ))}
//         {/* Placeholder for the "Quote" card seen in your image */}
//         <div
//           className="testimonial-card"
//           style={{
//             width: '400px',
//             padding: '40px',
//             border: '1px solid #e5e7eb',
//             borderRadius: '16px',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             backgroundColor: '#f9fafb',
//             flexShrink: 0
//           }}
//         >
//           <span style={{ color: '#9ca3af', fontSize: '1.5rem' }}>Quote</span>
//         </div>
//       </div>
//     </section>
//   )
// }









// import { useLayoutEffect, useRef } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// gsap.registerPlugin(ScrollTrigger);

// export const TestimonialSection = () => {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const topHalfRef = useRef<HTMLDivElement>(null);
//   const bottomHalfRef = useRef<HTMLDivElement>(null);
//   const innerContentRef = useRef<HTMLDivElement>(null);

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: containerRef.current,
//           start: "top top",
//           end: "+=300%", 
//           pin: true,
//           scrub: 1,
//         }
//       });

//       // 1. PIXEL-PERFECT SPLIT
//       tl.to(topHalfRef.current, { yPercent: -100, ease: "power2.inOut" }, 0)
//         .to(bottomHalfRef.current, { yPercent: 100, ease: "power2.inOut" }, 0)

//       // 2. BACKGROUND REVEAL (Expanding from center)
//       .fromTo(innerContentRef.current, 
//         { clipPath: 'inset(50% 0% 50% 0%)' },
//         { clipPath: 'inset(0% 0% 0% 0%)', ease: "power2.inOut" }, 
//         0
//       )

//       // 3. INTERNAL CONTENT STAGGER (Fade & Rise)
//       .from(".reveal-item", {
//         y: 50,
//         opacity: 0,
//         stagger: 0.1,
//         duration: 1,
//         ease: "power3.out"
//       }, "-=0.5")

//       // 4. SIDE IMAGES (Sliding from edges)
//       .from(".side-img-left", { xPercent: -100, opacity: 0 }, "<")
//       .from(".side-img-right", { xPercent: 100, opacity: 0 }, "<")

//       // 5. STATS REVEAL (Anchored at bottom)
//       .from(".stat-reveal", {
//         y: 100,
//         opacity: 0,
//         duration: 0.8,
//         ease: "back.out(1.2)"
//       }, "-=0.3");

//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section ref={containerRef} className="relative h-screen w-screen bg-white overflow-hidden font-sans">
      
//       {/* --- THE BLACK VOID (Revealed Content) --- */}
//       <div 
//         ref={innerContentRef}
//         className="absolute inset-0 bg-[#050505] z-10 flex flex-col justify-between py-16 px-10"
//         style={{ clipPath: 'inset(50% 0% 50% 0%)' }}
//       >
//         {/* Top & Middle Content */}
//         <div className="flex flex-col items-center text-center mt-12">
//           <span className="reveal-item text-[#DAFF02] font-mono tracking-[0.4em] text-sm mb-6 uppercase">
//             Charging
//           </span>
//           <h2 className="reveal-item text-white text-5xl md:text-7xl font-bold max-w-5xl leading-[1.1] tracking-tight mb-12">
//             Charging With Convenience <br/> & Available Anywhere <br/> With electricity.
//           </h2>
          
//           <button className="reveal-item px-10 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-110 transition-transform duration-300">
//             Explore more
//           </button>
//         </div>

//         {/* Bottom Content (Fixed overlap by separating into a bottom-anchored div) */}
//         <div className="stat-reveal flex flex-col items-center mb-4">
//           <h3 className="text-white text-7xl md:text-9xl font-black leading-none m-0">10K+</h3>
//           <p className="text-zinc-500 tracking-[0.3em] font-bold text-[10px] md:text-xs mt-4 uppercase">
//             Charging Stations Worldwide
//           </p>
//         </div>

//         {/* Floating Side Images */}
//         <div className="side-img-left absolute left-8 top-1/2 -translate-y-1/2 w-[20vw] aspect-[3/4] rounded-3xl overflow-hidden border border-white/10 hidden xl:block">
//           <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1000" className="w-full h-full object-cover" alt="Charger" />
//         </div>
//         <div className="side-img-right absolute right-8 top-1/2 -translate-y-1/2 w-[20vw] aspect-[3/4] rounded-3xl overflow-hidden border border-white/10 hidden xl:block">
//           <img src="https://images.unsplash.com/photo-1560179734-9f217a1a500b?q=80&w=1000" className="w-full h-full object-cover shadow-2xl" alt="Station" />
//         </div>
//       </div>

//       {/* --- THE BIG TEXT (Foreground Gate) --- */}
//       <div className="absolute inset-0 z-20 pointer-events-none flex flex-col">
//         {/* Top Half of Text */}
//         <div ref={topHalfRef} className="relative h-1/2 w-full overflow-hidden bg-white flex items-end justify-center">
//           <h1 className="text-[18vw] font-[900] leading-[0.75] text-black m-0 translate-y-[50%]">
//             Testimonials
//           </h1>
//         </div>

//         {/* Bottom Half of Text */}
//         <div ref={bottomHalfRef} className="relative h-1/2 w-full overflow-hidden bg-white flex items-start justify-center">
//           <h1 className="text-[18vw] font-[900] leading-[0.75] text-black m-0 -translate-y-[50%]">
//             Testimonials
//           </h1>
//         </div>
//       </div>
//     </section>
//   );
// };















import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const TestimonialSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const topGateRef = useRef<HTMLDivElement>(null);
  const bottomGateRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=300%", 
          pin: true,
          scrub: 1.2,
        }
      });

      // 1. THE CLEAN SPLIT (Zero Ghosting)
      tl.to(topGateRef.current, { yPercent: -105, ease: "power2.inOut" }, 0)
        .to(bottomGateRef.current, { yPercent: 105, ease: "power2.inOut" }, 0)

      // 2. INNER CONTENT REVEAL
      .fromTo(contentRef.current, 
        { opacity: 0, scale: 0.9, filter: "blur(10px)" },
        { opacity: 1, scale: 1, filter: "blur(0px)", ease: "power2.out" }, 
        0.2
      )

      // 3. SIDE IMAGES SLIDE (Parallax)
      .from(".img-left", { x: -100, opacity: 0, ease: "power2.out" }, 0.3)
      .from(".img-right", { x: 100, opacity: 0, ease: "power2.out" }, 0.3)

      // 4. TEXT ELEMENTS STAGGER
      .from(".reveal-text", {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: "power3.out"
      }, "-=0.5")

      // 5. BOTTOM UI (10K+ & Dot)
      .from(".bottom-ui", {
        y: 50,
        opacity: 0,
        duration: 1
      }, "-=0.8");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-screen bg-[#0A0A0A] overflow-hidden font-sans">
      
      {/* --- REVEALED BLACK VOID --- */}
      <div 
        ref={contentRef}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6"
      >
        {/* BACKGROUND NOISE OVERLAY */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        {/* TOP LABEL */}
        <span className="reveal-text text-[#DAFF02] font-bold tracking-[0.4em] text-[10px] md:text-xs uppercase mb-8">
          Testimonials
        </span>

        {/* MAIN HEADLINE */}
        <h2 className="reveal-text text-white text-center text-4xl md:text-7xl font-bold max-w-5xl leading-[1.1] mb-12">
          Charging With Convenience <br/> & <br/> Available Anywhere With electricity.
        </h2>

        {/* EXPLORE BUTTON */}
        <button className="reveal-text px-10 py-3.5 bg-white text-black rounded-full font-bold text-sm hover:scale-105 transition-transform active:scale-95 mb-16">
          Explore more
        </button>

        {/* STATS SECTION */}
        <div className="bottom-ui flex flex-col items-center">
          <h3 className="text-white text-7xl md:text-[10rem] font-black leading-none m-0 tracking-tighter">
            10K+
          </h3>
          <p className="text-zinc-500 tracking-[0.3em] font-bold text-[10px] uppercase mt-2">
            Charging Stations Worldwide
          </p>
        </div>

        {/* SIDE IMAGES (Aspect Ratios matched to image) */}
        <div className="img-left absolute left-10 top-1/2 -translate-y-1/2 w-[22vw] aspect-[4/5] rounded-[32px] overflow-hidden border border-white/5 hidden xl:block shadow-2xl">
          <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1000" className="w-full h-full object-cover" alt="EV" />
        </div>
        <div className="img-right absolute right-10 top-1/2 -translate-y-1/2 w-[22vw] aspect-[4/5] rounded-[32px] overflow-hidden border border-white/5 hidden xl:block shadow-2xl">
          <img src="https://images.unsplash.com/photo-1619330091138-81827d001f4f?q=80&w=1000" className="w-full h-full object-cover opacity-80" alt="Stations" />
        </div>

        {/* SPARKLE ICON (Bottom Right) */}
        <div className="absolute bottom-10 right-10 opacity-40">
           <svg width="40" height="40" viewBox="0 0 24 24" fill="white"><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/></svg>
        </div>

        {/* BOTTOM CENTER DOT */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <div className="w-2 h-2 bg-[#DAFF02] rounded-full shadow-[0_0_10px_#DAFF02]" />
            <div className="w-[1px] h-4 bg-gradient-to-b from-[#DAFF02] to-transparent" />
        </div>
      </div>

      {/* --- THE FOREGROUND "CHARGING" GATE --- */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {/* Top Half */}
        <div 
          ref={topGateRef} 
          className="absolute top-0 left-0 w-full h-1/2 bg-white overflow-hidden flex items-end justify-center"
        >
          <h1 className="text-[18vw] font-black leading-[0.7] text-black translate-y-[50%] tracking-tighter">
            Testimonials
          </h1>
        </div>

        {/* Bottom Half */}
        <div 
          ref={bottomGateRef} 
          className="absolute bottom-0 left-0 w-full h-1/2 bg-white overflow-hidden flex items-start justify-center"
        >
          <h1 className="text-[18vw] font-black leading-[0.7] text-black -translate-y-[50%] tracking-tighter">
            Testimonials
          </h1>
        </div>
      </div>
    </section>
  );
};