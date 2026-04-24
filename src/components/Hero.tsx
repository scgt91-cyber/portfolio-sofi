
import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Circle, Rectangle, Triangle, CustomShape } from './ui/Shapes';
import Magnetic from './ui/Magnetic';

const themes = [
  { name: 'Riso', hex: '#141414', rgb: '20 20 20', riso: ['#e62b1e', '#009a44', '#ffeb00', '#1cc3f4'], textOnYellow: '#141414', heroShadow: '#009a44' },
  { name: 'Blue', hex: '#0144c5', rgb: '1 68 197', riso: ['#0144c5', '#0144c5', '#0144c5', '#0144c5'], textOnYellow: '#fdfcf8', heroShadow: '#a1c4fd' },
  { name: 'Orange', hex: '#ff3c00', rgb: '255 60 0', riso: ['#ff3c00', '#ff3c00', '#ff3c00', '#ff3c00'], textOnYellow: '#fdfcf8', heroShadow: '#ffb199' },
  { name: 'Green', hex: '#004225', rgb: '0 66 37', riso: ['#004225', '#004225', '#004225', '#004225'], textOnYellow: '#fdfcf8', heroShadow: '#b3e6cc' },
];

const Hero: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 100, damping: 20 };
  const moveX = useSpring(useTransform(mouseX, [0, 800], [-20, 20]), springConfig);
  const moveY = useSpring(useTransform(mouseY, [0, 800], [-20, 20]), springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const changeTheme = (theme: typeof themes[0]) => {
    document.documentElement.style.setProperty('--primary-hex', theme.hex);
    document.documentElement.style.setProperty('--primary-rgb', theme.rgb);
    document.documentElement.style.setProperty('--riso-red', theme.riso[0]);
    document.documentElement.style.setProperty('--riso-green', theme.riso[1]);
    document.documentElement.style.setProperty('--riso-yellow', theme.riso[2]);
    document.documentElement.style.setProperty('--riso-blue', theme.riso[3]);
    document.documentElement.style.setProperty('--chip-text-yellow', theme.textOnYellow);
    document.documentElement.style.setProperty('--hero-shadow', theme.heroShadow);
  };

  return (
    <section className="relative h-full w-full flex items-center justify-center overflow-hidden border-r border-primary/20 bg-transparent">
      {/* Background Elements */}
        <motion.div 
          style={{ x: moveX, y: moveY }}
          className="absolute inset-0 pointer-events-none"
        >
          <Rectangle className="absolute top-[-5%] left-[10%] w-4 h-96 bg-[var(--riso-red)] opacity-40 rotate-12 transition-transform duration-700 hover:rotate-[15deg] pointer-events-auto" />
          <Triangle className="absolute bottom-10 left-10 w-48 h-48 text-[var(--riso-blue)] opacity-30 -rotate-12 transition-transform duration-700 hover:-rotate-[15deg] hover:scale-105 pointer-events-auto" />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute top-[110px] left-[15%] md:left-[25%] pointer-events-auto group"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <CustomShape className="w-16 md:w-24 h-16 md:h-24 text-[var(--riso-yellow)] opacity-50 transition-transform duration-700 hover:scale-125 cursor-pointer" />
            </motion.div>
          </motion.div>
        </motion.div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[95%] mx-auto flex flex-col md:flex-row items-center justify-center md:justify-between h-full px-8 md:px-16">
        
        {/* Typography Composition */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col relative w-full items-center justify-center p-4 mt-[-10vh] md:mt-0"
        >
          <h1 
            className="ink-text drop-shadow-[5px_5px_0px_var(--hero-shadow)] text-center font-bold text-[14vw] sm:text-[4rem] md:text-[6rem] lg:text-[7.5rem] leading-[1.5] sm:leading-[1.4] md:leading-[1.2] text-primary relative z-10 transition-all duration-700 hover:-translate-y-2 hover:drop-shadow-[10px_10px_0px_var(--hero-shadow)] py-8"
          >
            hi,<br />
            i&#39;m sofi.
          </h1>
        </motion.div>

      {/* Floating Graphic Element & Image */}
        <div className="absolute right-[-15%] sm:right-[-10%] md:right-[5%] top-1/2 -translate-y-1/2 w-[450px] md:w-[500px] xl:w-[600px] h-[450px] md:h-[500px] xl:h-[600px] z-0 pointer-events-none opacity-100 transition-all duration-700 overflow-hidden md:overflow-visible">
            
            {/* Shapes */}
            <motion.div 
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="absolute top-0 right-0 w-[360px] md:w-[450px] h-[360px] md:h-[450px] z-0 pointer-events-auto mt-20 md:mt-0 hidden md:block"
            >
              <motion.div initial={{ opacity: 0}} animate={{ opacity: 0.1}} transition={{delay: 1.5, duration: 1}} className="absolute top-0 right-0 w-full h-full  bg-[var(--riso-blue)] z-0"><Rectangle className="w-full h-full border-[3px] border-primary/20 transition-transform duration-700 hover:-translate-y-2 hover:rotate-1 cursor-default" /></motion.div>
              <Rectangle className="absolute top-6 md:top-10 right-6 md:right-10 w-4/5 h-4/5 halftone-bg opacity-40 transition-transform duration-700 hover:translate-x-3 hover:-translate-y-3 cursor-default" />
              <motion.div initial={{ opacity: 0}} animate={{ opacity: 0.5}} transition={{delay: 1.8, duration: 1}} className="absolute bottom-[-10px] md:bottom-[-20px] left-[-10px] md:left-[-20px] bg-[var(--riso-yellow)] mix-blend-multiply z-20 w-48 md:w-56 h-48 md:h-56 rounded-full"><Circle className="w-full h-full transition-transform duration-700 hover:scale-105 hover:-translate-x-3 cursor-default" /></motion.div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[2px] bg-primary/20 -rotate-45 pointer-events-none" />
            </motion.div>

            {/* Image */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="mix-blend-multiply absolute bottom-0 left-[-30px] md:left-[-50px] w-[400px] md:w-[450px] xl:w-[500px] h-full z-10 transform hover:scale-[1.02] transition-transform duration-500 pointer-events-auto"
            >
              <img 
                src="https://jazj3aduqlxjqhcl.public.blob.vercel-storage.com/PF_hero.png" 
                alt="Profile or Portfolio" 
                className="w-full h-full object-contain drop-shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 mix-blend-multiply mt-[10vh] md:mt-0 opacity-40 md:opacity-100"
                referrerPolicy="no-referrer"
              />
            </motion.div>
        </div>
      </div>

      {/* Theme Switcher and Scroll Hint */}
      <div className="absolute bottom-6 right-4 md:bottom-10 md:right-10 flex flex-col md:flex-row items-end md:items-center gap-6 z-50">
        
        {/* Scroll Indicator */}
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 2, duration: 1 }}
           className="hidden md:flex flex-col items-center gap-2 cursor-pointer group"
           onClick={() => document.querySelector('button[title="CONTACTO"]')?.dispatchEvent(new MouseEvent('click', {bubbles: true})) || window.scrollTo({top: document.body.scrollHeight, behavior: 'smooth'})}
        >
             <span className="text-primary font-mono text-[10px] tracking-[0.3em] font-bold uppercase transform origin-bottom -rotate-90 mb-8 opacity-60 group-hover:opacity-100 transition-opacity">Scroll</span>
             <div className="w-[2px] h-16 bg-primary/20 relative overflow-hidden">
                 <motion.div 
                   animate={{ y: ['-100%', '100%'] }}
                   transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                   className="absolute top-0 w-full h-1/2 bg-[var(--riso-red)]"
                 />
             </div>
        </motion.div>

        {/* Theme Dots */}
        <div className="flex flex-col items-end gap-2">
          <span className="text-primary font-mono text-[10px] font-bold tracking-[0.2em] uppercase opacity-60">
             Elige tu color
          </span>
          <div className="flex gap-3 bg-[#f4efe7]/80 backdrop-blur-sm p-3 border-2 border-primary shadow-[4px_4px_0_var(--primary-hex)]">
            {themes.map((theme) => (
              <Magnetic key={theme.name} strength={0.3}>
                <button
                  onClick={() => changeTheme(theme)}
                  className={`w-6 h-6 border-2 border-primary transition-transform hover:scale-125 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${theme.name === 'Riso' ? 'bg-gradient-to-tr from-[#e62b1e] via-[#ffeb00] to-[#1cc3f4]' : ''}`}
                  style={theme.name !== 'Riso' ? { backgroundColor: theme.hex } : {}}
                  title={`Cambiar a tema ${theme.name}`}
                  aria-label={`Cambiar a tema ${theme.name}`}
                />
              </Magnetic>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
