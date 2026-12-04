import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CustomShape } from './ui/Shapes';

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  link?: string;
  view?: 'project' | 'ai-pipeline';
}

const projects: Project[] = [
  {
    id: 1,
    title: "DESIGN SYSTEM",
    category: "App Móvil",
    description: "Herramienta de productividad minimalista que integra programación inteligente con IA.",
    link: "https://uxui-ai-helper.vercel.app"
  },
  {
    id: 2,
    title: "UX QUEST",
    category: "UX/UI · Design System",
    description: "Sistema de diseño y app móvil para aprender UX/UI a través de retos diarios.",
    view: 'project',
  },
  {
    id: 3,
    title: "AI PRODUCT PIPELINE",
    category: "IA · UX/UI · Frontend · QA",
    description: "Sistema multiagente que coordina análisis, diseño, implementación y validación de producto digital.",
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
          <h2 className="ink-wear text-5xl md:text-8xl font-bold text-primary tracking-tighter leading-[1.2] pb-4">
            MI TRABAJO
          </h2>
          <div className="mt-8 md:mt-0 text-right">
             <p className="text-primary/60 font-mono text-xs font-bold tracking-[0.2em] uppercase">[ ARCHIVO_v01 ]</p>
          </div>
        </motion.div>

        <div className="relative">
          
          <div className="absolute right-[-8%] top-[10%] opacity-[0.08] pointer-events-none z-0">
             <motion.div
               animate={{ rotate: 360 }}
               transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
             >
                <CustomShape className="w-[600px] h-[600px]" />
             </motion.div>
          </div>

          <div className="relative z-10 max-w-5xl">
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

                <h3 className={`break-words py-2 text-3xl font-bold leading-[1.2] text-primary transition-all duration-300 md:text-5xl ${activeProject.id === project.id ? 'translate-x-2 opacity-100 md:translate-x-4' : 'opacity-40 group-hover:opacity-100'}`}>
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
      </div>
    </section>
  );
};

export default Projects;
