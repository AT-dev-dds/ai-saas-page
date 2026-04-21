import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import gsap from 'gsap';

const navItems = [
  { name: 'Home', path: '#home' },
  { name: 'Features', path: '#features' },
  { name: 'Dashboard', path: '#dashboard' },
  { name: 'Benefits', path: '#benefits' },
  { name: 'Our Process', path: '#process' },
  { name: 'Testimonials', path: '#testimonials' },
];

function MagneticLink({ children, href, onClick, className }: { children: React.ReactNode, href: string, onClick: () => void, className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const box = ref.current!.getBoundingClientRect();
    const centerX = box.left + box.width / 2;
    const centerY = box.top + box.height / 2;
    gsap.to(ref.current, {
      x: (clientX - centerX) * 0.2,
      y: (clientY - centerY) * 0.2,
      duration: 0.4,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = () => {
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.4, ease: "elastic.out(1, 0.3)" });
  };

  return (
    <a 
      ref={ref} 
      href={href} 
      onClick={(e) => { 
        // e.preventDefault(); // Don't prevent default so CSS smooth scroll works
        onClick(); 
      }} 
      onMouseMove={handleMouseMove} 
      onMouseLeave={handleMouseLeave} 
      className={className}
    >
      {children}
    </a>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const bgRef = useRef<HTMLDivElement>(null);

  const toggleMenu = useCallback(() => setIsOpen((prev) => !prev), []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo(bgRef.current, 
        { scale: 0, borderRadius: "100%", opacity: 0 },
        { scale: 1, borderRadius: "0%", opacity: 1, duration: 1.2, ease: "expo.inOut" }
      );
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] pointer-events-none">
      <div className="absolute top-8 right-8 z-[110] pointer-events-auto">
        <motion.button 
          onClick={toggleMenu} 
          className="relative w-24 h-24 flex items-center justify-center focus:outline-none group bg-white/5 backdrop-blur-md rounded-full border border-white/10" 
          whileHover={{ scale: 1.1 }} 
          whileTap={{ scale: 0.9 }}
        >
          <div className="relative w-16 h-16 flex items-center justify-center">
             {[0, 1, 2, 3].map((i) => (
                <motion.div 
                  key={i} 
                  className={`absolute rounded-full border-2 transition-colors duration-500 ${isOpen ? 'border-brand-neon' : 'border-brand-neon'}`} 
                  animate={{ 
                    width: isOpen ? "0%" : `${(4 - i) * 25}%`, 
                    height: isOpen ? "0%" : `${(4 - i) * 25}%`, 
                    rotate: isOpen ? 180 : 0 
                  }} 
                  transition={{ duration: 0.6, delay: i * 0.05, ease: "circInOut" }} 
                />
             ))}
             <AnimatePresence>
               {isOpen ? (
                 <motion.div 
                   initial={{ opacity: 0, scale: 0 }} 
                   animate={{ opacity: 1, scale: 1 }} 
                   exit={{ opacity: 0, scale: 0 }} 
                   className="text-brand-white"
                 >
                   <X size={32} />
                 </motion.div>
               ) : (
                 <div className="w-2 h-2 bg-brand-neon rounded-full shadow-[0_0_15px_#daff02]" />
               )}
             </AnimatePresence>
          </div>
          {!isOpen && (
            <motion.span 
              className="absolute -bottom-2 text-[10px] font-figtree font-black uppercase tracking-[0.4em] text-brand-neon" 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
            >
              Menu
            </motion.span>
          )}
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="fixed inset-0 w-screen h-screen z-[100] flex items-center justify-center overflow-hidden pointer-events-auto" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "circIn" } }}
          >
            <div 
              ref={bgRef} 
              className="absolute inset-0 bg-brand-black origin-top-right transform-gpu" 
              style={{ 
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`, 
                backgroundBlendMode: 'overlay', 
                opacity: 0.98 
              }} 
            />
            
            <div className="relative w-full h-full flex flex-col justify-center px-8 lg:px-24">
               <div className="grid grid-cols-1 lg:grid-cols-2 h-full items-center">
                  <div className="flex flex-col gap-1 max-h-[85vh] overflow-y-auto no-scrollbar py-12 pr-8">
                    {navItems.map((item, index) => (
                      <motion.div 
                        key={item.name} 
                        initial={{ x: -100, opacity: 0 }} 
                        animate={{ x: 0, opacity: 1 }} 
                        transition={{ delay: 0.4 + index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <MagneticLink href={item.path} onClick={toggleMenu} className="group inline-block py-1">
                          <span className="font-figtree font-black text-4xl sm:text-6xl md:text-7xl lg:text-[clamp(2.5rem,8vh,6vw)] xl:text-[clamp(3rem,10vh,8vw)] uppercase tracking-tighter leading-[0.85] text-brand-white transition-all duration-500 group-hover:text-brand-neon group-hover:italic whitespace-nowrap">
                            {item.name}
                          </span>
                        </MagneticLink>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="hidden lg:flex flex-col items-end justify-center gap-12">
                     <motion.div 
                       className="relative w-[30vw] h-[30vw] flex items-center justify-center opacity-20" 
                       initial={{ scale: 0.5, opacity: 0 }} 
                       animate={{ scale: 1, opacity: 0.1 }} 
                       transition={{ delay: 0.8, duration: 1.5 }}
                     >
                        {[0,1,2,3,4,5].map((i) => (
                          <div 
                            key={i} 
                            className="absolute rounded-full border border-brand-white" 
                            style={{ 
                              width: `${(6-i) * 16.66}%`, 
                              height: `${(6-i) * 16.66}%`, 
                              animation: `pulse ${4 + i}s infinite alternate ease-in-out` 
                            }} 
                          />
                        ))}
                     </motion.div>
                     <motion.div 
                       className="text-right space-y-4" 
                       initial={{ opacity: 0, y: 20 }} 
                       animate={{ opacity: 1, y: 0 }} 
                       transition={{ delay: 1.2 }}
                     >
                        <p className="text-brand-white/40 font-mono text-xs uppercase tracking-widest leading-relaxed">
                          Circular Target <br/> Navigation Layer
                        </p>
                        <h4 className="text-brand-neon font-figtree font-black text-2xl uppercase tracking-tighter">
                          Innovation // 2026
                        </h4>
                     </motion.div>
                  </div>
               </div>
            </div>
            
            <motion.div 
              className="absolute bottom-12 left-12 right-12 flex justify-between items-end border-t border-brand-white/10 pt-8" 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 1.5 }}
            >
               <div className="flex gap-8">
                  <span className="text-brand-white/40 text-[10px] uppercase tracking-widest hover:text-brand-neon cursor-pointer transition-colors">Privacy Policy</span>
                  <span className="text-brand-white/40 text-[10px] uppercase tracking-widest hover:text-brand-neon cursor-pointer transition-colors">Terms of Service</span>
               </div>
               <span className="text-brand-neon font-black text-xs uppercase tracking-widest">
                 01 // Estate Agency Pro
               </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <style dangerouslySetInnerHTML={{ __html: `@keyframes pulse { from { transform: scale(0.95); border-color: rgba(255,255,255,0.1); } to { transform: scale(1.05); border-color: rgba(255,255,255,0.4); } }` }} />
    </nav>
  );
}
