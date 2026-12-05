import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CustomShape } from './ui/Shapes';

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  panelTitle: string;
  panelSummary: string;
  link?: string;
  view?: 'project' | 'ai-pipeline' | 'lexicon';
}

const projects: Project[] = [
  {
    id: 1,
    title: "TECH & DESIGN LEXICON",
    category: "UX/UI · Frontend · Estilos · IA",
    description: "Diccionario interactivo de UX/UI, frontend y estilos, con una IA integrada para llevar los conceptos a la práctica.",
    panelTitle: "Tech & Design Lexicon",
    panelSummary: "Vocabulario técnico y Prompt Lab con IA integrada.",
    view: 'lexicon',
  },
  {
    id: 2,
    title: "UX QUEST",
    category: "App móvil · Design System",
    description: "Sistema de diseño y app móvil para aprender UX/UI a través de retos diarios.",
    panelTitle: "Retos diarios",
    panelSummary: "Aprendizaje de UX/UI con misiones y progreso visible.",
    view: 'project',
  },
  {
    id: 3,
    title: "AI PRODUCT PIPELINE",
    category: "IA · UX/UI · Frontend · QA",
    description: "Sistema multiagente que coordina análisis, diseño, implementación y validación de producto digital.",
    panelTitle: "Flujo multiagente",
    panelSummary: "Coordina análisis, diseño, frontend y QA.",
    view: 'ai-pipeline',
  }
];

interface ProjectsProps {
  onOpenProject: (view: NonNullable<Project['view']>) => void;
}

const Projects: React.FC<ProjectsProps> = ({ onOpenProject }) => {
  const [activeProject, setActiveProject] = useState<Project>(projects[0]);

  return (
    <section id="projects" className="h-full w-full flex items-center py-32 md:py-48 px-8 md:px-16 bg-[#f4efe7] border-t border-primary/20 overflow-hidden">
      <div className="w-full max-w-[95%] mx-auto relative">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-16"
        >
          <h2 className="ink-wear text-5xl md:text-8xl font-bold text-primary tracking-tighter leading-normal pb-4">
            MI TRABAJO
          </h2>
          <div className="mt-8 md:mt-0 text-right">
             <p className="text-primary/60 font-mono text-xs font-bold tracking-[0.2em] uppercase">[ ARCHIVO_v01 ]</p>
          </div>
        </motion.div>

        <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(17rem,0.8fr)] lg:gap-16">
          <div className="relative z-10">
            <div className="max-w-5xl">
              {projects.map((project, idx) => (
                <motion.a
                  key={project.id}
                  href={project.link ?? '#ux-quest'}
                  target={project.link ? "_blank" : undefined}
                  rel={project.link ? "noopener noreferrer" : undefined}
                  onMouseEnter={() => setActiveProject(project)}
                  onFocus={() => setActiveProject(project)}
                  onClick={(event) => {
                    if (!project.link) {
                      event.preventDefault();
                      onOpenProject(project.view ?? 'project');
                    }
                  }}
                  aria-label={project.link ? undefined : `Ver proyecto ${project.title}`}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="group relative block cursor-pointer border-t-2 border-primary py-8 transition-all duration-300"
                >
                  <div className="mb-2 flex items-baseline justify-between gap-4 text-left">
                    <span className="inline-block -rotate-2 border-2 border-primary bg-[var(--riso-red)] px-2 py-1 font-mono text-xs font-bold text-[#f4efe7] shadow-[2px_2px_0_var(--primary-hex)]">
                      0{project.id}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-primary/50">
                      {project.category}
                    </span>
                  </div>

                  <h3 className={`break-words py-2 text-3xl font-bold leading-normal text-primary transition-all duration-300 md:text-5xl ${activeProject.id === project.id ? 'translate-x-2 opacity-100 md:translate-x-4' : 'opacity-40 group-hover:opacity-100'}`}>
                    {project.title}
                  </h3>

                  <AnimatePresence mode="wait">
                    {activeProject.id === project.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-2 max-w-md text-base leading-relaxed text-primary/70">
                          {project.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.a>
              ))}
              <div className="border-t border-primary/30" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10 mt-8 max-w-5xl"
            >
              <a
                href="https://www.behance.net/scgt_914fb0"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 border-2 border-primary bg-primary px-5 py-4 font-bold uppercase tracking-[0.12em] text-xs text-[#f4efe7] shadow-[4px_4px_0_var(--primary-hex)] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
              >
                VER MÁS PROYECTOS EN BEHANCE
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </motion.div>
          </div>

          <aside
            aria-hidden="true"
            className="relative hidden min-h-[34rem] flex-col justify-center overflow-hidden border-l border-primary/20 pl-10 lg:flex xl:pl-14"
          >
            <div className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 opacity-[0.05]">
              <motion.div
                animate={{ rotate: (activeProject.id - 1) * 90, scale: activeProject.id === 2 ? 0.92 : 1 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <CustomShape className="h-64 w-64 text-[var(--riso-red)]" />
              </motion.div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="relative z-10"
              >
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--riso-red)]">
                  Foco / 0{activeProject.id}
                </p>
                <h3 className="mt-8 max-w-[12ch] text-3xl font-black leading-normal tracking-tighter text-primary xl:text-5xl">
                  {activeProject.panelTitle}
                </h3>
                <div className="mt-8 flex items-center gap-3">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary/45">
                    {activeProject.category}
                  </span>
                  <span className="h-px flex-1 bg-primary/25" />
                </div>
                <p className="mt-5 max-w-xs text-base leading-relaxed text-primary/70">
                  {activeProject.panelSummary}
                </p>
                <div className="mt-10 flex items-center gap-3">
                  <span className="font-mono text-[10px] font-bold text-primary/55">
                    0{activeProject.id}
                  </span>
                  <div className="relative h-[2px] flex-1 bg-primary/15">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-[var(--riso-red)]"
                      animate={{ width: `${(activeProject.id / projects.length) * 100}%` }}
                      transition={{ type: 'spring', stiffness: 140, damping: 22 }}
                    />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-primary/35">
                    0{projects.length}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Projects;
