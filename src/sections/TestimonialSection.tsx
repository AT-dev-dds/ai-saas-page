import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/**
 * TestimonialSection component featuring a "Charging" gate split reveal animation.
 * Updated with estate agency specific testimonials while preserving the opening style.
 */
export const TestimonialSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const topGateRef = useRef<HTMLDivElement>(null);
  const bottomGateRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const testimonials = [
    {
      name: "The Stow Brothers",
      quote: "The new software is so smart and feels like we are so much more advanced now.",
      stars: 5
    },
    {
      name: "Grey & Co",
      quote: "Super innovative with the AI integration & makes life a lot easier when looking back the details of previous calls.",
      stars: 5
    },
    {
      name: "Hunters",
      quote: "Cases, files & property history pop up straight away. We've reduced missed follow-ups & AI summaries make notes effortless.",
      stars: 5
    }
  ];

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

      // 1. THE CLEAN SPLIT (Strictly preserved)
      tl.to(topGateRef.current, { yPercent: -105, ease: "power2.inOut" }, 0)
        .to(bottomGateRef.current, { yPercent: 105, ease: "power2.inOut" }, 0)

      // 2. INNER CONTENT REVEAL
      .fromTo(contentRef.current, 
        { opacity: 0, scale: 0.9, filter: "blur(10px)" },
        { opacity: 1, scale: 1, filter: "blur(0px)", ease: "power2.out" }, 
        0.2
      )

      // 3. TEXT ELEMENTS STAGGER
      .from(".reveal-text", {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: "power3.out"
      }, "-=0.5")

      // 4. TESTIMONIAL CARDS STAGGER
      .from(".testimonial-card", {
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out"
      }, "-=0.3")

      // 5. FEATURED QUOTE REVEAL
      .from(".featured-quote", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out"
      }, "-=0.5");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="testimonials" ref={containerRef} className="relative h-screen w-screen bg-[#050505] overflow-hidden">
      
      {/* --- REVEALED CONTENT --- */}
      <div 
        ref={contentRef}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 max-w-7xl mx-auto"
      >
        {/* BACKGROUND NOISE OVERLAY */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        {/* TOP LABEL */}
        <span className="reveal-text text-[#DAFF02] font-mono tracking-[0.5em] text-[10px] md:text-xs uppercase mb-8 font-black">
          Success Stories
        </span>

        {/* MAIN HEADLINE */}
        <h2 className="reveal-text text-white text-center text-4xl md:text-6xl font-bold max-w-4xl leading-[1.1] mb-16 tracking-tight">
          What Estate Agencies <br/> Are Seeing
        </h2>

        {/* TESTIMONIALS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-20 relative z-20">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl flex flex-col items-start justify-between min-h-[280px]">
              <div className="flex gap-1 mb-6">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#DAFF02] text-[#DAFF02]" />
                ))}
              </div>
              <p className="text-white/90 text-lg leading-relaxed mb-8 italic">
                "{t.quote}"
              </p>
              <span className="text-[#DAFF02] font-bold text-sm uppercase tracking-widest">
                {t.name}
              </span>
            </div>
          ))}
        </div>

        {/* FEATURED QUOTE / SUMMARY */}
        <div className="featured-quote text-center max-w-3xl translate-y-10">
           <p className="text-zinc-500 font-medium italic text-lg md:text-xl leading-relaxed">
             "Our mission is to deliver the most advanced, effortless AI experience <br/> for high-velocity agency teams."
           </p>
        </div>

        {/* BOTTOM DECORATION */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-20">
            <div className="w-2 h-2 bg-[#DAFF02] rounded-full shadow-[0_0_10px_#DAFF02]" />
        </div>
      </div>

      {/* --- THE FOREGROUND "CHARGING" GATE (STRICTLY PRESERVED) --- */}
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