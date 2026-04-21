import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Instagram, Linkedin, Twitter, ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null)
  const magneticHeaderRef = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    const footer = footerRef.current
    if (!footer) return

    // 1. CINEMATIC UNVEIL REVEAL
    gsap.fromTo(footer, 
      { yPercent: -50, scale: 0.95, opacity: 0 },
      { 
        yPercent: 0, 
        scale: 1, 
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: footer,
          start: "top bottom",
          end: "bottom bottom",
          scrub: true
        }
      }
    )

    // 2. MAGNETIC HEADER TILT
    const handleMove = (e: MouseEvent) => {
      const el = magneticHeaderRef.current
      if (!el) return
      const { left, top, width, height } = el.getBoundingClientRect()
      const x = (e.clientX - (left + width / 2)) * 0.05
      const y = (e.clientY - (top + height / 2)) * 0.05
      gsap.to(el, { x, y, rotateX: -y * 0.5, rotateY: x * 0.5, duration: 0.6, ease: "power2.out" })
    }

    const handleLeave = () => {
      gsap.to(magneticHeaderRef.current, { x: 0, y: 0, rotateX: 0, rotateY: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" })
    }

    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <footer 
      ref={footerRef}
      className="relative w-full bg-brand-black text-brand-white pt-32 pb-12 overflow-hidden z-0"
    >
      {/* Narrative Ambient Glow Orbs */}
      <div className="absolute top-0 left-1/4 w-[30vw] h-[30vw] bg-brand-lavender/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[25vw] h-[25vw] bg-brand-orange/10 blur-[100px] pointer-events-none" />

      <div className="mx-auto w-[92%] max-w-7xl relative z-10">
        
        {/* MAGNETIC CONNECT HEADER */}
        <div className="mb-24 flex flex-col items-center">
          <div 
            ref={magneticHeaderRef}
            className="cursor-pointer group flex flex-col items-center"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.6em] text-white/40 mb-6 transition-colors group-hover:text-brand-neon">Ready to evolve?</p>
            <h2 className="font-figtree text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-none text-center">
              Ready to <br/> <span className="text-stroke text-white/5 group-hover:text-white transition-colors duration-700">Connect?</span>
            </h2>
          </div>
        </div>

        {/* BENTO CONTACT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          
          {/* Inquiry Block */}
          <div className="group rounded-[2rem] border border-white/5 bg-white/[0.02] p-10 backdrop-blur-xl transition-all hover:bg-white/[0.04]">
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/30 mb-8">Inquiries</p>
            <a href="mailto:hello@neuralflow.ai" className="block font-figtree text-2xl md:text-3xl font-medium mb-2 hover:text-brand-neon transition-colors">
              hello@neuralflow.ai
            </a>
            <div className="flex items-center gap-2 text-white/20 group-hover:text-brand-neon transition-colors">
              <span className="text-xs font-mono uppercase tracking-widest">Send brief</span>
              <ArrowUpRight size={14} />
            </div>
          </div>

          {/* Support Block */}
          <div className="group rounded-[2rem] border border-white/5 bg-white/[0.02] p-10 backdrop-blur-xl transition-all hover:bg-white/[0.04]">
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/30 mb-8">Support</p>
            <a href="tel:+15550123456" className="block font-figtree text-2xl md:text-3xl font-medium mb-2 transition-colors">
              +1 (555) 012-3456
            </a>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/20">Mon—Fri 9AM-6PM</p>
          </div>

          {/* Follow Block */}
          <div className="rounded-[2rem] border border-white/5 bg-white/[0.02] p-10 backdrop-blur-xl flex flex-col justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/30">Follow</p>
            <div className="flex items-center gap-6 mt-8">
              <a href="#" className="p-4 rounded-full border border-white/10 hover:border-brand-neon hover:text-brand-neon transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-4 rounded-full border border-white/10 hover:border-brand-neon hover:text-brand-neon transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-4 rounded-full border border-white/10 hover:border-brand-neon hover:text-brand-neon transition-all">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* LEGAL BOTTOM RAIL */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Copyright Signature */}
          <div className="flex flex-col gap-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
              © 2026 // BEYOND COMMUNICATION
            </p>
            <p className="text-[10px] font-mono text-white/10 uppercase tracking-widest">NeuralFlow Narrative Engine v1.02</p>
          </div>

          {/* Policies */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            <a href="#" className="font-mono text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="font-mono text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors">Cookie Policy</a>
            <a href="#" className="font-mono text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors">Data Protection</a>
            <a href="#" className="font-mono text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors">Terms of Service</a>
          </div>

          {/* Time Marker */}
          <div className="hidden lg:flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-brand-neon animate-pulse" />
             <span className="font-mono text-[10px] uppercase tracking-widest text-brand-neon">System Active</span>
          </div>
        </div>

      </div>
    </footer>
  )
}
