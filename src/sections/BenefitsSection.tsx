import { motion, useScroll } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { 
  CalendarCheck2, 
  PhoneMissed, 
  TrendingUp, 
  Clock, 
  BarChart3, 
  UserCheck,
  ArrowRight,
} from 'lucide-react';
import { AnimatePresence } from 'motion/react';

const ADVANTAGES = [
  {
    id: 'bookings',
    title: "More Bookings Without More Calls",
    description: "Capture more opportunities & convert inquiries, without increasing workload.",
    bg: "bg-brand-lavender",
    accent: "text-brand-neon",
    icon: CalendarCheck2
  },
  {
    id: 'opportunities',
    title: "No Missed Opportunities",
    description: "Every call answered, every inquiry captured, every follow-up clear.",
    bg: "bg-brand-orange",
    accent: "text-brand-white",
    icon: PhoneMissed
  },
  {
    id: 'performance',
    title: "Stronger Performance Across Your Team",
    description: "Understand what good looks like & improve performance. HUNTERS: Property history pop-ups appear straight away, streamlining every call.",
    bg: "bg-brand-black",
    accent: "text-brand-neon",
    icon: TrendingUp
  },
  {
    id: 'admin',
    title: "Less Admin, More Time To Focus On",
    description: "Notes, summaries & updates handled automatically, with no manual work needed.",
    bg: "bg-brand-lavender",
    accent: "text-brand-neon",
    icon: Clock
  },
  {
    id: 'insights',
    title: "Decisions Backed By Real Insight",
    description: "See what's working, fix what's not, & move your agency forward with confidence.",
    bg: "bg-brand-neon",
    accent: "text-brand-black",
    icon: BarChart3
  },
  {
    id: 'experience',
    title: "More Professional, Consistent Client Experience",
    description: "Every call is handled clearly & consistently, building trust and satisfaction.",
    bg: "bg-brand-lavender",
    accent: "text-brand-white",
    icon: UserCheck
  }
];

const BenefitsGrid = () => {
  return (
    <section className="py-24 px-6 md:px-20 bg-brand-white" id="benefits">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="text-brand-lavender font-semibold tracking-widest uppercase text-sm block mb-4">The Benefits</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-brand-black mb-6">Designed for Growth</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ADVANTAGES.map((advantage, index) => (
            <motion.div
              key={advantage.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-3xl bg-brand-black text-brand-white hover:bg-brand-lavender transition-colors duration-500 flex flex-col items-start"
            >
              <div className="mb-6 p-3 rounded-2xl bg-white/10 group-hover:bg-white/20 transition-colors">
                {(() => {
                  const Icon = advantage.icon;
                  return <Icon className="w-8 h-8 text-brand-neon" />;
                })()}
              </div>
              <h3 className="text-2xl font-semibold mb-4 leading-tight">{advantage.title}</h3>
              <p className="text-white/70 leading-relaxed group-hover:text-white/90 transition-colors">{advantage.description}</p>
              <div className="mt-auto pt-8">
                <ArrowRight className="w-6 h-6 transform -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ScrollStory = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      const index = Math.min(
        Math.floor(latest * ADVANTAGES.length),
        ADVANTAGES.length - 1
      );
      setActiveIndex(index);
    });
  }, [scrollYProgress]);

  return (
    <div ref={containerRef} className="relative h-[600vh]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Layers */}
        <AnimatePresence mode="wait">
          <motion.div
            key={ADVANTAGES[activeIndex].id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className={`absolute inset-0 ${ADVANTAGES[activeIndex].bg}`}
          />
        </AnimatePresence>

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={ADVANTAGES[activeIndex].id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="max-w-xl"
              >
                <div className={`inline-flex items-center gap-3 py-2 px-4 rounded-full bg-black/5 mb-8 ${ADVANTAGES[activeIndex].bg === 'bg-brand-black' ? 'bg-white/10' : ''}`}>
                  {(() => {
                    const ActiveIcon = ADVANTAGES[activeIndex].icon;
                    return <ActiveIcon className={`w-5 h-5 ${ADVANTAGES[activeIndex].accent}`} />;
                  })()}
                  <span className={`text-xs font-bold uppercase tracking-widest ${ADVANTAGES[activeIndex].bg === 'bg-brand-black' ? 'text-white' : 'text-brand-black'}`}>
                    Advantage 0{activeIndex + 1}
                  </span>
                </div>
                <h2 className={`text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] mb-8 ${ADVANTAGES[activeIndex].bg === 'bg-brand-black' || ADVANTAGES[activeIndex].bg === 'bg-brand-lavender' || ADVANTAGES[activeIndex].bg === 'bg-brand-orange' ? 'text-white' : 'text-brand-black'}`}>
                  {ADVANTAGES[activeIndex].title}
                </h2>
                <p className={`text-xl md:text-2xl leading-relaxed mb-10 ${ADVANTAGES[activeIndex].bg === 'bg-brand-black' || ADVANTAGES[activeIndex].bg === 'bg-brand-lavender' || ADVANTAGES[activeIndex].bg === 'bg-brand-orange' ? 'text-white/80' : 'text-brand-black/70'}`}>
                  {ADVANTAGES[activeIndex].description}
                </p>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-8 py-4 rounded-full font-bold flex items-center gap-2 group transition-all
                    ${ADVANTAGES[activeIndex].bg === 'bg-brand-neon' ? 'bg-brand-black text-white' : 'bg-brand-neon text-brand-black'}
                  `}
                >
                  Learn More
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="hidden lg:flex justify-center items-center">
             <div className="relative w-[500px] h-[500px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={ADVANTAGES[activeIndex].id}
                    initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 1.2, opacity: 0, rotate: 10 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className={`w-[400px] h-[400px] rounded-full flex items-center justify-center p-20 shadow-2xl ${ADVANTAGES[activeIndex].bg === 'bg-brand-white' ? 'bg-brand-lavender' : 'bg-white/10 backdrop-blur-3xl'}`}>
                      {(() => {
                        const ActiveIcon = ADVANTAGES[activeIndex].icon;
                        return <ActiveIcon className={`w-full h-full ${ADVANTAGES[activeIndex].accent}`} />;
                      })()}
                    </div>
                  </motion.div>
                </AnimatePresence>
                
                {/* Visual accents */}
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-4 border-2 border-dashed border-white/20 rounded-full" 
                />
             </div>
          </div>
        </div>

        {/* Scroll Progress Indicator */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 space-y-4 flex flex-col items-center">
          {ADVANTAGES.map((_, i) => (
             <div 
               key={i} 
               className={`w-1 transition-all duration-300 rounded-full ${i === activeIndex ? 'h-12 bg-white' : 'h-2 bg-white/30'}`} 
             />
          ))}
        </div>
      </div>
    </div>
  );
};

export const BenefitsSection = () => {
  return (
    <>
      <section id="story">
        <ScrollStory />
      </section>
      <BenefitsGrid />
    </>
  );
};
