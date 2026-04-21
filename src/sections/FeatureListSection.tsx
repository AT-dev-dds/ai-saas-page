


import  { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FEATURE_DATA = [
  { title: 'Intelligence Dashboard', sub: 'Complete visibility across your agency in one central command center.' },
  { title: 'AI Analytics', sub: 'Neural insights that turn every conversation into growth opportunities.' },
  { title: 'Leaderboards', sub: 'Transparent performance tracking to inspire your top performers.' },
  { title: 'Coaching System', sub: 'Automated, data-driven feedback designed to elevate team quality.' },
];

export const FeatureListSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<Array<HTMLDivElement | null>>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = itemsRef.current.filter(Boolean) as HTMLDivElement[];
      if (!items.length) return;

      // 1. SET INITIAL STATE (Hidden in Depth)
      gsap.set(items, { 
        opacity: 0, 
        z: -1500, // Deep in 3D space
        scale: 0.3,
        transformPerspective: 2000 // Enables 3D perspective
      });

      // 2. MASTER MOTION TIMELINE (The Dive)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top", 
          end: `+=${items.length * 150}%`, // Timeline length based on card count
          pin: true, // Freeze screen during dive
          scrub: 1.2, // Adds cinematic smooth catch-up
        }
      });

      items.forEach((item, i) => {
        const isLast = i === items.length - 1;
        const title = item.querySelector('h2');
        const sub = item.querySelector('p');

        // Card Entrance Phase
        tl.to(item, {
          opacity: 1,
          z: 0, // Moves to foreground
          scale: 1,
          duration: 1,
          ease: "power2.out" // Heavy weighted ease
        }, i === 0 ? 0 : "-=0.6") // Start slightly before previous card finishes

        // Internal Text Stagger (Text reveals after card is focused)
        .from([title, sub], {
            y: 40,
            opacity: 0,
            stagger: 0.15,
            duration: 0.8,
            ease: "expo.out"
        }, "<")

        // Card Recede Phase (Don't recede the last card)
        if (!isLast) {
          tl.to(item, {
            opacity: 0,
            z: 800, // Flies past camera
            scale: 1.8,
            filter: "blur(15px)", // Motion blur effect
            duration: 1,
            ease: "power2.in"
          }, "+=0.5"); // Hold focused state briefly before flying away
        }
      });

      // 3. BACKGROUND THEME SHIFT
      // Gradually shift background to match the orange accent during the dive
      tl.to(containerRef.current, {
        backgroundColor: "#2A2A2A", // Dark Gray from palette
        duration: items.length,
        ease: "none"
      }, 0);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="features"
      ref={containerRef}
      className="relative h-screen w-screen overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: '#2A2A2A', fontFamily: 'Inter, sans-serif' }}
    >
      {/* NOISE & GRAIN OVERLAY */}
      <div className="pointer-events-none absolute inset-0 z-50 opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* 3D CONTENT WRAPPER */}
      <div className="relative z-10 w-full max-w-7xl h-[60vh] flex items-center justify-center">
        {FEATURE_DATA.map((feature, idx) => (
          <div 
            key={idx}
            ref={(el) => (itemsRef.current[idx] = el)}
            className="feature-card absolute flex flex-col items-center justify-center text-center p-12 md:p-20 border border-white/5 rounded-[40px] shadow-2xl backdrop-blur-sm"
            style={{ 
                width: '100%',
                maxWidth: '900px',
                backgroundColor: 'rgba(255, 255, 255, 0.01)', // Very subtle glassmorphism
            }}
          >
            {/* NUMBER INDICATOR */}
            <span className="block text-sm font-bold tracking-[0.3em] uppercase mb-6" style={{ color: '#685BC7' }}>
                PHASE_0{idx + 1}
            </span>

            {/* MAIN TITLE (Lime Accent) */}
            <h2 
                className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-none"
                style={{ 
                    fontFamily: 'Figtree, sans-serif',
                    color: '#FE572A ', 
                    textShadow: '0 0 30px rgba(218, 255, 2, 0.2)'
                }}
            >
              {feature.title}
            </h2>

            {/* SUBTEXT (White) */}
            <p 
                className="text-lg md:text-2xl font-light max-w-2xl leading-relaxed"
                style={{ color: '#FAFAF9', opacity: 0.9 }}
            >
              {feature.sub}
            </p>

            {/* BOTTOM DECORATION */}
            <div className="mt-16 w-32 h-1 rounded-full" style={{ backgroundColor: '#FE572A' }} />
          </div>
        ))}
      </div>
    </section>
  );
};