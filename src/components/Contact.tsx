
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { GridPattern } from './ui/Shapes';

const Contact: React.FC = () => {
  return (
    <footer className="relative h-full w-full flex flex-col justify-center py-32 md:py-48 px-8 md:px-16 bg-[var(--riso-red)] overflow-hidden border-t-2 border-primary mt-20 md:mt-0 z-20">
      <GridPattern className="opacity-10 mix-blend-multiply" />
      <div className="absolute top-0 w-full flex justify-around px-4 -mt-3">
         {[...Array(20)].map((_, i) => (
            <div key={i} className="w-6 h-6 rounded-full bg-[#f4efe7] border-b-2 border-primary" />
         ))}
      </div>
      
      <div className="w-full max-w-[90rem] mx-auto relative z-10 flex flex-col h-full justify-between">
        <div className="flex flex-col items-start gap-12 mt-12 md:mt-24 mb-32 md:mb-48">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-7xl md:text-9xl lg:text-[11rem] font-bold text-[#f4efe7] leading-normal tracking-tighter drop-shadow-[8px_8px_0_var(--primary-hex)] mix-blend-normal"
            >
                SOFI.
            </motion.h2>
            
            <motion.a 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.8 }}
                href="mailto:scgt91@gmail.com" 
                className="group flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 text-3xl md:text-5xl font-bold text-[#fdfcf8] hover:opacity-70 transition-opacity duration-300 mt-8 drop-shadow-[4px_4px_0_var(--primary-hex)]"
            >
                <span>Si quieres, contáctame</span>
                <ArrowRight className="w-10 h-10 md:w-12 md:h-12 transform group-hover:translate-x-2 transition-transform" />
            </motion.a>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-auto pt-12 border-t-2 border-primary flex flex-col md:flex-row justify-between items-center text-center md:text-left text-sm font-bold text-primary tracking-widest bg-[#f4efe7] -mx-8 md:-mx-16 px-8 md:px-16 pb-8"
        >
            <div className="flex flex-wrap justify-center md:justify-start gap-6 md:gap-10 mb-6 md:mb-0 mt-8">
                <a href="https://www.linkedin.com/in/sofia-garcia-torrent-0a523b85/" className="hover:opacity-60 transition-opacity uppercase drop-shadow-sm">LINKEDIN</a>
                <a 
                    href="https://www.behance.net/scgt_914fb0" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:opacity-60 transition-opacity uppercase drop-shadow-sm"
                >
                    BEHANCE
                </a>
            </div>
            <div className="uppercase mt-4 md:mt-8 text-xs md:text-sm">
                © 2026 DISEÑADO Y DESARROLLADO POR SOFI // V.1.0.0
            </div>
        </motion.div>
      </div>

      {/* Decorative Footer Elements */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.2, 0.1],
          rotate: [0, -90, -180, -270, -360]
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-100px] right-20 w-96 h-96 bg-[var(--riso-yellow)] opacity-30 mix-blend-multiply pointer-events-none origin-center"
        style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" }}
      ></motion.div>
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.3, 0.1],
          rotate: [0, 90, 180, 270, 360]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 left-10 w-64 h-64 bg-[var(--riso-blue)] opacity-30 mix-blend-multiply pointer-events-none origin-center"
        style={{ borderRadius: "70% 30% 30% 70% / 70% 70% 30% 30%" }}
      ></motion.div>
    </footer>
  );
};

export default Contact;
