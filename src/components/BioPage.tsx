import React from 'react';
import { Cpu, Palette } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Circle, GridPattern, Rectangle, Triangle, CustomShape } from './ui/Shapes';

const BioPage: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const yImage = useTransform(scrollYProgress, [0, 0.5], [0, -50]);

  return (
    <div className="min-h-screen bg-[#f4efe7] text-primary overflow-x-hidden">
      
      <GridPattern className="fixed inset-0 z-0 opacity-20" />

      {/* 1. PORTADA / HERO DE BIO */}
      <section className="relative pt-32 pb-20 px-8 md:px-16 border-b border-primary/20 mt-[80px] md:mt-0">
        <div className="max-w-[95%] mx-auto">
            <div className="flex flex-col relative z-10">
                <motion.span 
                  initial={{ width: 0 }}
                  animate={{ width: 48 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="inline-block h-1 bg-primary mb-8"
                ></motion.span>
                <motion.h1 
                  initial={{ opacity: 0, x: -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="text-5xl md:text-8xl font-bold tracking-tighter leading-[1.5] md:leading-[1.2] text-primary mix-blend-darken block py-4"
                >
                    SOBRE <br />
                    MÍ
                </motion.h1>
                
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="mt-12 md:absolute md:right-0 md:bottom-10 max-w-xl text-right relative z-30 pointer-events-none"
                >
                    <p className="text-xl md:text-2xl text-primary/80 font-normal leading-relaxed">
                        Mis referentes son el diseño suizo, la Bauhaus, los años 60 y 80, Paula Scher, Vignielli, la risografía y las cintas vírgenes VHS.
                    </p>
                </motion.div>
            </div>

            <Rectangle className="absolute bottom-[-20px] left-[20%] w-[1px] h-32 bg-primary/40" />
        </div>
      </section>

      {/* 2. BIOGRAFÍA DETALLADA */}
      <section className="py-24 px-8 md:px-16 border-b border-primary/20 bg-[#f4efe7] relative overflow-hidden">
         <motion.div 
           animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
           transition={{ duration: 10, repeat: Infinity }}
           className="absolute -left-20 top-40 w-96 h-96 bg-[var(--riso-red)] mix-blend-multiply rounded-full blur-3xl opacity-20 pointer-events-none"
         ></motion.div>
         
         <div className="absolute right-[-100px] top-1/4 opacity-20 pointer-events-none">
             <motion.div
               animate={{ rotate: 360 }}
               transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
             >
                <CustomShape className="w-96 h-96" />
             </motion.div>
         </div>
         
         <div className="max-w-[90rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Raw Architectural Image Container - Much Larger */}
            <motion.div 
              style={{ y: yImage }}
              className="lg:col-span-7 relative w-full sm:w-[90%] md:w-[85%] lg:w-[110%] mx-auto z-20 mt-8 lg:mt-0 -ml-0 lg:-ml-12"
            >
               <div className="relative w-full group pointer-events-auto">
                  {/* Just the Raw Photo, completely stripped of containers */}
                  <img 
                    src="https://jazj3aduqlxjqhcl.public.blob.vercel-storage.com/ChatGPT-Image-16-abr-2026%2C-10_21_54.png" 
                    alt="Portrait" 
                    className="w-full h-auto object-cover grayscale opacity-75 mix-blend-multiply group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
               </div>
            </motion.div>
            
            {/* Refined Editorial Text */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 flex flex-col justify-center relative z-30 lg:pl-8"
            >
                <div className="flex items-center gap-4 mb-10 pb-4 border-b border-primary/10">
                  <span className="w-2 h-2 bg-[var(--riso-red)] rounded-full animate-pulse"></span>
                  <span className="font-bold text-sm text-[var(--riso-red)] uppercase tracking-widest">El Proceso</span>
                </div>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-[1.7] sm:leading-[1.6] lg:leading-[1.6] tracking-tight text-primary mb-10 py-2">
                   Diseño, construyo y doy forma a las ideas. Trabajo donde el <span className="inline-block px-3 py-1 mx-1 font-black tracking-widest text-[#f4efe7] uppercase bg-[var(--riso-blue)] mix-blend-multiply rounded-sm shadow-sm align-middle text-lg lg:text-xl">visual</span> deja de ser solo estética y empieza a funcionar de verdad, uniendo <span className="inline-block px-3 py-1 mx-1 font-black tracking-widest text-[var(--chip-text-yellow)] uppercase bg-[var(--riso-yellow)] mix-blend-multiply rounded-sm shadow-sm align-middle text-lg lg:text-xl">claridad</span>, lo útil y pura <span className="inline-block px-3 py-1 mx-1 font-black tracking-widest text-[#f4efe7] uppercase bg-[var(--riso-red)] mix-blend-multiply rounded-sm shadow-sm align-middle text-lg lg:text-xl">intención</span>.
                </h2>
                
                <p className="text-base md:text-xl text-primary/60 font-medium tracking-wide leading-[1.8] border-l-[3px] border-[var(--riso-green)] pl-6 py-2">
                  Si, uso IA para ir más rápido, pero las <i className="text-[var(--riso-green)] font-bold">decisiones</i> siguen siendo mías.
                </p>
            </motion.div>
         </div>
      </section>

      {/* 3. SKILLS & TOOLS */}
      <section className="py-32 px-8 md:px-16 bg-[#f4efe7] border-b border-primary/20 relative overflow-hidden">
         <div className="absolute left-[-100px] bottom-1/4 opacity-10 pointer-events-none">
             <motion.div
               animate={{ rotate: -360 }}
               transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
             >
                <CustomShape className="w-[500px] h-[500px] text-[var(--riso-blue)]" />
             </motion.div>
         </div>
         <div className="max-w-[95%] mx-auto relative z-10">
            <div className="mb-20 overflow-visible">
            
                <motion.div 
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="h-[1px] w-full bg-primary/20 mt-[-20px] sm:mt-[-30px] md:mt-[-40px] relative z-10 origin-left"
                ></motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mt-16">
                
                {/* Design Stack - Notebook Sheet */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="relative flex flex-col group p-8 md:p-10 border-2 border-primary transition-colors duration-500 bg-transparent rounded-sm"
                >
                    {/* Top spiral notebook holes */}
                    <div className="absolute top-0 left-6 right-6 flex justify-between z-20 -translate-y-1/2">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="w-4 h-4 rounded-full border-2 border-primary bg-[#f4efe7]"></div>
                        ))}
                    </div>

                    <div className="absolute top-2 right-0 p-4 font-mono text-[10px] tracking-widest text-primary font-bold group-hover:opacity-100 opacity-60">
                        VOL.01
                    </div>

                    <div className="flex items-center gap-4 mb-10 mt-2 pb-6 border-b border-primary/20">
                        <Palette className="w-6 h-6 text-primary" />
                        <h4 className="text-2xl font-black tracking-tight uppercase text-primary">Design_Stack</h4>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 md:gap-3">
                        {["Figma", "Photoshop", "Illustrator", "After Effects", "InDesign", "Adobe XD", "Media Generative AI"].map((tool, idx) => (
                            <motion.span 
                              key={tool}
                              initial={{ opacity: 0, scale: 0.95 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: idx * 0.05 }}
                              className="px-4 py-2 flex-grow sm:flex-grow-0 text-center text-[11px] md:text-xs font-bold uppercase tracking-widest text-primary bg-[#f4efe7] border border-primary/20 hover:border-primary hover:bg-primary hover:text-[#f4efe7] transition-all cursor-crosshair rounded-sm"
                            >
                                {tool}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>

                {/* Tech Kernel - Notebook Sheet */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="relative flex flex-col group p-8 md:p-10 border-2 border-primary transition-colors duration-500 bg-transparent rounded-sm"
                >
                    {/* Top spiral notebook holes */}
                    <div className="absolute top-0 left-6 right-6 flex justify-between z-20 -translate-y-1/2">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="w-4 h-4 rounded-full border-2 border-primary bg-[#f4efe7]"></div>
                        ))}
                    </div>

                    <div className="absolute top-2 right-0 p-4 font-mono text-[10px] tracking-widest text-primary font-bold group-hover:opacity-100 opacity-60">
                        VOL.02
                    </div>

                    <div className="flex items-center gap-4 mb-10 mt-2 pb-6 border-b border-primary/20">
                        <Cpu className="w-6 h-6 text-primary" />
                        <h4 className="text-2xl font-black tracking-tight uppercase text-primary">Tech_Kernel</h4>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 md:gap-3">
                        {["HTML", "CSS", "React", "Tailwind CSS", "Figma Make", "Antigravity", "Google AI Studio", "AI Develop Tools", "VSCode", "Android Studio", "Git / GitHub"].map((tech, idx) => (
                            <motion.span 
                              key={tech} 
                              initial={{ opacity: 0, scale: 0.95 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: idx * 0.05 }}
                              className="px-4 py-2 flex-grow sm:flex-grow-0 text-center text-[11px] md:text-xs font-bold uppercase tracking-widest text-primary bg-[#f4efe7] border border-primary/20 hover:border-primary hover:bg-primary hover:text-[#f4efe7] transition-all cursor-crosshair rounded-sm"
                            >
                                {tech}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>

            </div>
         </div>
      </section>

      {/* 4. EXPERIENCE */}
      <section className="py-32 px-8 md:px-16 bg-[#f4efe7] relative border-b border-primary/20">
        <div className="max-w-[90rem] mx-auto">
            <h3 className="text-sm font-bold tracking-[0.2em] text-primary/60 mb-16 uppercase">Experiencia</h3>

            <div className="relative border-l-4 border-[var(--riso-blue)] ml-4 md:ml-0 space-y-20">
                
                {/* Job Items with reveal animation */}
                {[
                  { title: "Diseñadora Gráfica y Desarrolladora UI/UX | AI Design Systems", company: "Aplicaciones Tecnológicas SA", period: "2025 — ACTUALIDAD", desc: "Diseño online y offline y artes finales para impresión. Diseño y desarrollo de web, app y plataformas UX UI con sistemas de diseño. Gestión de proyectos. Integración de IA para creatividades, sistemas de diseño y desarrollo. Branding." },
                  { title: "Diseñadora Gráfica Mid y Desarrolladora UI/UX", company: "Icrono Agency", period: "2021 — 2025", desc: "Prototipado web, diseño y desarrollo UX UI (Adobe XD, Figma y Wordpress). Gestión de proyectos. Branding. Diseño online y offline." },
                  { title: "Diseñadora Gráfica Junior & Web", company: "Aplicaciones Tecnológicas SA", period: "2019 — 2021", desc: "Diseños online y offline y artes finales para impresión. Prototipado/diseño de Apps. Desarrollo web (Wordpress). Branding." },
                  { title: "Diseñadora Gráfica Junior", company: "Laboratorios Neum Spain SL", period: "2019", desc: "Diseño de packaging y preparación de artes finales para impresión. Diseño y maquetación de presentaciones y catálogos. Fotografía de producto. Branding de producto." },
                  { title: "Prácticas Diseñadora Gráfica", company: "Multiconversion Agency", period: "2018", desc: "Creatividades para el departamento de ads y redes sociales. Vídeos y diseños online y offline para diferentes tipos de empresas." }
                ].map((job, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="relative pl-12 md:pl-24 group"
                  >
                    <div className="absolute left-[-14px] top-2 w-6 h-6 bg-[#f4efe7] border-2 border-primary transform rotate-45 group-hover:rotate-90 transition-transform duration-500 shadow-[2px_2px_0_var(--primary-hex)]"></div>
                    <div className="flex flex-col md:flex-row md:items-baseline gap-4 mb-4">
                        <span className="text-xl md:text-3xl font-bold text-primary opacity-90 group-hover:opacity-100 transition-opacity">{job.title}</span>
                        <span className="text-sm md:text-xl font-mono px-2 py-1 bg-primary text-[#f4efe7] -rotate-2 inline-block self-start md:self-auto">{job.period}</span>
                    </div>
                    <div className="text-lg md:text-2xl text-primary mb-2">{job.company}</div>
                    <p className="text-base md:text-lg text-primary/80 max-w-2xl">
                        {job.desc}
                    </p>
                  </motion.div>
                ))}

            </div>
        </div>
      </section>

      {/* 5. EDUCATION */}
      <section className="py-32 px-8 md:px-16 bg-[#f4efe7] relative">
        <div className="max-w-[90rem] mx-auto">
            <h3 className="text-sm font-bold tracking-[0.2em] text-primary/60 mb-16 uppercase">Formación</h3>

            <div className="relative border-l-4 border-primary/30 ml-4 md:ml-0 space-y-20">
                
                {/* Education Items */}
                {[
                  { title: "Cursos de diseño y desarrollo UX/UI e IA", school: "Udemy, Google for Developers, Big School, Google Skills & Figma Learn" },
                  { title: "Kommunikationsdesign", school: "Exchange - HTW Berlin" },
                  { title: "Grado en Diseño Gráfico", school: "EASD Valencia", last: true }
                ].map((edu, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="relative pl-12 md:pl-24 group"
                  >
                    <div className={`absolute left-[-14px] top-2 w-6 h-6 border-2 border-primary ${edu.last ? 'bg-[#f4efe7] border-dashed shadow-none' : 'bg-[#f4efe7] shadow-[2px_2px_0_var(--primary-hex)]'} rounded-full transition-transform duration-500 group-hover:scale-125`}></div>
                    <div className="flex flex-col md:flex-row md:items-baseline gap-4 mb-4">
                        <span className="text-xl md:text-3xl font-bold text-primary opacity-90 group-hover:opacity-100 transition-colors">{edu.title}</span>
                    </div>
                    <div className="text-lg md:text-2xl text-primary mb-2">{edu.school}</div>
                  </motion.div>
                ))}

            </div>
        </div>
        
        {/* Geometric footer accent */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [180, 190, 180] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 right-10 z-0"
        >
          <Triangle className="w-32 h-32 text-primary/20" />
        </motion.div>
      </section>

    </div>
  );
};

export default BioPage;