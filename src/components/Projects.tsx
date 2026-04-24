import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CustomShape } from './ui/Shapes';

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  color: string;
  link: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "KROP",
    category: "Desarrollo UX UI",
    description: "Diseño tecnológico y desarrollo de un ecosistema de aplicaciones.",
    imageUrl: "https://jazj3aduqlxjqhcl.public.blob.vercel-storage.com/KROP-port.png",
    color: "text-blue-600",
    link: "https://www.behance.net/gallery/217380997/UX-UI-Poject-KENSO"
  },
  {
    id: 2,
    title: "TRANSSITO",
    category: "Identidad Visual",
    description: "Identidad visual dinámica y web para una empresa de logística.",
    imageUrl: "https://jazj3aduqlxjqhcl.public.blob.vercel-storage.com/trans-port.png",
    color: "text-purple-600",
    link: "https://www.behance.net/gallery/217371271/UX-UI-Project-Develop-Transsito"
  },
  {
    id: 3,
    title: "DESIGN SYSTEM",
    category: "App Móvil",
    description: "Herramienta de productividad minimalista que integra programación inteligente con IA.",
    imageUrl: "https://jazj3aduqlxjqhcl.public.blob.vercel-storage.com/designT-port.png",
    color: "text-green-600",
    link: "https://uxui-ai-helper.vercel.app"
  }
];

const Projects: React.FC = () => {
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

        {/* Modern Layout */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative">
          
          <div className="absolute right-[-20%] bottom-0 opacity-10 pointer-events-none z-0">
             <motion.div
               animate={{ rotate: 360 }}
               transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
             >
                <CustomShape className="w-[600px] h-[600px]" />
             </motion.div>
          </div>

          {/* Left Column: Project List */}
          <div className="w-full lg:w-1/2 flex flex-col z-10">
            {projects.map((project, idx) => (
              <motion.a 
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setActiveProject(project)}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group border-t-2 border-primary py-8 cursor-pointer transition-all duration-300 block relative"
              >
                <div className="flex justify-between items-baseline mb-2 text-left relative z-10">
                    <span className="font-mono text-xs font-bold px-2 py-1 border-2 border-primary bg-[var(--riso-red)] text-[#f4efe7] transform -rotate-2 inline-block shadow-[2px_2px_0_var(--primary-hex)]">0{project.id}</span>
                </div>
                
                <h3 className={`text-2xl sm:text-3xl md:text-5xl font-bold text-primary transition-all duration-300 relative z-10 break-words leading-[1.3] py-2 ${activeProject.id === project.id ? 'opacity-100 translate-x-2 md:translate-x-4' : 'opacity-40 group-hover:opacity-100'}`}>
                  {project.title}
                </h3>
                
                <AnimatePresence mode="wait">
                  {activeProject.id === project.id && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-base text-primary/70 leading-relaxed max-w-md mt-2">
                        {project.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.a>
            ))}
            <div className="border-t border-primary/30 mb-8"></div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-4 mb-8 lg:mb-0"
            >
               <a 
                  href="https://www.behance.net/scgt_914fb0" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all uppercase tracking-widest text-sm group"
               >
                  VER MÁS PROYECTOS <ArrowUpRight size={20} className="group-hover:text-primary/60" />
               </a>
            </motion.div>
          </div>

          {/* Right Column: Image Preview */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="hidden lg:block w-1/2"
          >
             <a 
                href={activeProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative w-full h-full min-h-[500px] border-2 border-primary bg-[#f4efe7] overflow-visible group shadow-[8px_8px_0_var(--primary-hex)] transition-all z-10"
             >
                 {/* Images */}
                
                <img 
                    key={activeProject.id}
                    src={activeProject.imageUrl} 
                    alt={activeProject.title}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out transform pointer-events-none grayscale group-hover:grayscale-0"
                />
                
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors pointer-events-none z-10"></div>
                
                <motion.div 
                   animate={{ 
                     y: [0, -10, 0],
                   }}
                   transition={{ 
                     duration: 3, 
                     repeat: Infinity,
                     ease: "easeInOut" 
                   }}
                   className="absolute -bottom-6 -right-6 z-30 pointer-events-none"
                >
                    <div className="bg-[var(--riso-yellow)] border-2 border-primary text-[var(--chip-text-yellow)] p-4 rounded-full shadow-[4px_4px_0_var(--primary-hex)] transform rotate-12">
                        <ArrowUpRight size={24} />
                    </div>
                </motion.div>
             </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Projects;
