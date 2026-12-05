import React from 'react';
import { Code2, Palette, Workflow } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Circle, GridPattern, Rectangle, Triangle, CustomShape } from './ui/Shapes';

interface SkillGroup {
  title: 'Visual_Design' | 'UX_UI_&_Design_Systems' | 'Frontend_&_AI';
  description: string;
  icon: LucideIcon;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    title: 'Visual_Design',
    description: 'Creo identidades de marca y piezas gráficas, desde la dirección visual hasta su producción final.',
    icon: Palette,
    skills: ['Identidad y branding', 'Dirección de arte', 'Packaging y artes finales', 'Figma', 'Photoshop', 'Illustrator', 'After Effects', 'InDesign'],
  },
  {
    title: 'UX_UI_&_Design_Systems',
    description: 'Diseño productos digitales y sistemas UI reutilizables, definiendo componentes, tokens y documentación.',
    icon: Workflow,
    skills: ['Design systems', 'Design tokens', 'Componentes UI', 'Documentación UI', 'Diseño UX/UI', 'Apps y plataformas', 'UX para IA', 'Prototipado Figma Make'],
  },
  {
    title: 'Frontend_&_AI',
    description: 'Construyo interfaces web y prototipos con frontend moderno y asistentes de IA.',
    icon: Code2,
    skills: ['Flujos multiagente', 'React / TypeScript', 'HTML / CSS / JavaScript', 'Tailwind CSS', 'Git / GitHub / Vercel', 'Antigravity / VS Code / OpenCode', 'Ollama', 'WordPress'],
  },
];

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
                  className="text-5xl md:text-8xl font-bold tracking-tighter leading-normal text-primary mix-blend-darken block py-4"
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

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-relaxed tracking-tight text-primary mb-10 py-2">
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
            <div className="mb-12 flex flex-col gap-5 border-b border-primary/20 pb-8 md:flex-row md:items-end md:justify-between">
                <div>
                    <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--riso-red)]">Capacidades / herramientas</p>
                    <h3 className="text-3xl font-black uppercase tracking-tight text-primary md:text-5xl">Skills & conocimientos</h3>
                </div>
                <p className="max-w-xl text-base leading-relaxed text-primary/65 md:text-lg">
                    Conecto dirección visual, sistemas UI y código para diseñar productos digitales con IA.
                </p>
            </div>

            <div className="mb-16 overflow-visible">
                <motion.div 
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="relative z-10 mt-[-20px] h-[1px] w-full origin-left bg-primary/20 sm:mt-[-30px] md:mt-[-40px]"
                ></motion.div>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {skillGroups.map((group, groupIndex) => {
                    const Icon = group.icon;

                    return (
                        <motion.div
                          key={group.title}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: groupIndex * 0.1 }}
                          className="group relative flex flex-col rounded-sm border-2 border-primary bg-transparent p-8 transition-colors duration-500 md:p-10"
                        >
                            <div className="absolute left-6 right-6 top-0 z-20 flex -translate-y-1/2 justify-between">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="h-4 w-4 rounded-full border-2 border-primary bg-[#f4efe7]"></div>
                                ))}
                            </div>

                            <div className="absolute right-0 top-2 p-4 font-mono text-[10px] font-bold tracking-widest text-primary opacity-60 group-hover:opacity-100">
                                VOL.0{groupIndex + 1}
                            </div>

                            <div className="mb-5 mt-2 flex items-center gap-4 border-b border-primary/20 pb-5">
                                <Icon className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                                <h4 className="text-xl font-black uppercase tracking-tight text-primary">{group.title}</h4>
                            </div>
                            <p className="mb-6 max-w-lg text-sm leading-relaxed text-primary/65">{group.description}</p>

                            <div className="flex flex-wrap gap-2">
                                {group.skills.map((skill, skillIndex) => (
                                    <motion.span
                                      key={skill}
                                      initial={{ opacity: 0, scale: 0.95 }}
                                      whileInView={{ opacity: 1, scale: 1 }}
                                      viewport={{ once: true }}
                                      transition={{ delay: skillIndex * 0.04 }}
                                      className="flex-grow rounded-sm border border-primary/20 bg-[#f4efe7] px-3 py-2 text-center text-[10px] font-bold uppercase tracking-wider text-primary transition-all hover:border-primary hover:bg-primary hover:text-[#f4efe7] sm:flex-grow-0 md:text-xs"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>

                        </motion.div>
                    );
                })}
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
                  { title: "Diseñadora Gráfica y Desarrolladora UI/UX | AI Design Systems", company: "Aplicaciones Tecnológicas SA", period: "2025 — ACTUALIDAD", desc: "Diseño gráfico online y offline: creatividades, maquetación y artes finales. Diseño y desarrollo UI/UX de web, apps y plataformas con sistemas de diseño: prototipos en Figma, especificaciones listas para desarrollo y frontends preparados para integrar. Integro IA en el flujo creativo y de desarrollo." },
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