
import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { GridPattern, Triangle, CustomShape } from './ui/Shapes';

const About: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const yImage = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const rotateImage = useTransform(scrollYProgress, [0, 1], [10, -5]);

  return (
    <section id="about" className="h-full w-full flex items-center py-32 md:py-48 px-8 md:px-16 bg-[#f4efe7] relative overflow-hidden border-r border-primary/20">
      
      <GridPattern className="opacity-10" />
      
      {/* Decorative CustomShape */}
      <div className="absolute right-[-100px] top-[10%] opacity-20 pointer-events-none">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            <CustomShape className="w-96 h-96" />
          </motion.div>
      </div>

      {/* Floating Shapes */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, 200]) }}
        className="absolute top-[15%] left-[5%] z-0"
      >
        <Triangle className="w-12 h-12 text-primary/20 -rotate-45" />
      </motion.div>

      <div className="w-full max-w-[95%] md:max-w-6xl mx-auto relative z-10 pt-8 pb-16">
        <div className="flex justify-center w-full relative">
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center text-center w-full relative z-30"
          >
            <div className="flex items-center justify-center gap-4 mb-16 relative">
              <span className="w-3 h-3 bg-primary rounded-full animate-ping absolute opacity-75"></span>
              <span className="w-3 h-3 bg-primary rounded-full relative"></span>
              <span className="font-bold text-sm text-primary/60 uppercase tracking-widest">Sobre mi</span>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[3rem] font-bold leading-[1.55] sm:leading-[1.5] md:leading-[1.35] lg:leading-[1.3] tracking-tight text-primary mb-6 sm:mb-8 relative max-w-5xl mx-auto py-2">
              Diseñadora gráfica y digital. Diseño experiencias visuales, productos y sistemas conectando <span className="inline-block px-2 sm:px-3 md:px-5 py-1 md:py-2 mx-1 md:mx-2 my-1 font-black tracking-widest text-[#f4efe7] uppercase bg-[var(--riso-green)] mix-blend-multiply transform -rotate-1 rounded-sm shadow-sm">CREATIVIDAD</span>, <span className="inline-block px-2 sm:px-3 md:px-5 py-1 md:py-2 mx-1 md:mx-2 my-1 font-black tracking-widest text-[var(--chip-text-yellow)] uppercase bg-[var(--riso-yellow)] mix-blend-multiply transform rotate-2 rounded-sm shadow-sm">TECNOLOGÍA</span> e <span className="inline-block px-2 sm:px-3 md:px-5 py-1 md:py-2 mx-1 md:mx-2 my-1 font-black tracking-widest text-[#f4efe7] uppercase bg-[var(--riso-red)] mix-blend-multiply transform -rotate-1 rounded-sm shadow-sm">IA</span>.
            </h2>

            <p className="max-w-3xl text-center text-[10px] sm:text-xs md:text-sm font-bold tracking-[0.12em] text-primary/55 leading-relaxed">
              GRAPHIC DESIGN · PRODUCT DESIGN · UX/UI · DESIGN SYSTEMS · AI · FRONTEND
            </p>

            <div className="flex justify-center mt-4 border-t border-primary/20 pt-16 w-full max-w-md">
               <button 
                 onClick={() => document.querySelector('button[title="BIO_DATA"]')?.dispatchEvent(new MouseEvent('click', {bubbles: true})) || window.scrollTo({top:0})}
                 className="flex items-center gap-2 text-primary font-bold hover:gap-4 hover:opacity-75 transition-all uppercase tracking-widest text-sm md:text-base group cursor-pointer"
               >
                  BIO_DATA <ArrowRight size={20} className="transition-colors" />
               </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
