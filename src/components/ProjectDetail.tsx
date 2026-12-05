import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

const projectImages = {
  home: 'https://jazj3aduqlxjqhcl.public.blob.vercel-storage.com/uxquest-home.jpg',
  captures: 'https://jazj3aduqlxjqhcl.public.blob.vercel-storage.com/uxquest-captures.jpg',
  brand: 'https://jazj3aduqlxjqhcl.public.blob.vercel-storage.com/UXquest-brand-bento-grid.jpg',
  designSystem: 'https://jazj3aduqlxjqhcl.public.blob.vercel-storage.com/UX%20Quest%20%C2%B7%20Design%20System.jpg',
};

const uxQuestDecisions = [
  {
    title: 'Una línea gráfica propia',
    description: 'Definí paleta, tipografía, recursos y nombres para dar unidad a las pantallas y al design system.',
  },
  {
    title: 'Figma antes del código',
    description: 'Guié a la IA desde un prototipo decidido, paso a paso, para que desarrollara sin improvisar la interfaz.',
  },
  {
    title: 'Revisión UX',
    description: 'La IA ayudó a detectar problemas; yo decidí qué ajustes aplicar a la UI final.',
  },
];

interface ProjectDetailProps {
  onBack: () => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ onBack }) => (
  <article className="relative min-h-screen overflow-hidden bg-[#f4efe7] text-primary">
    <div className="mx-auto max-w-[82rem] px-6 pb-24 pt-32 md:px-12 md:pt-36">
      <button
        type="button"
        onClick={onBack}
        className="group mb-10 inline-flex items-center gap-3 border-b-2 border-primary pb-2 font-mono text-xs font-bold uppercase tracking-[0.18em] transition-colors hover:text-[var(--riso-red)]"
      >
        <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
        Volver a proyectos
      </button>

      <motion.header
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid gap-8 border-b-2 border-primary pb-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end"
      >
        <div>
          <p className="mb-4 flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary/60">
            <span className="h-2.5 w-2.5 bg-[var(--riso-red)]" />
            Archivo de proyectos / 02
          </p>
          <h1 className="text-5xl font-bold leading-normal tracking-tight sm:text-7xl md:text-8xl">
            UX QUEST<span className="text-[var(--riso-blue)]">.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary/70 md:text-xl">
            Aprender diseño, un reto a la vez. Un sistema visual para una app que convierte la práctica de UX/UI en una experiencia diaria, clara y motivadora.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-primary/20 pt-5 font-mono text-xs uppercase tracking-wider sm:grid-cols-3 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div>
            <dt className="text-primary/50">Proyecto</dt>
            <dd className="mt-1 font-bold">Diseño de producto</dd>
          </div>
          <div>
            <dt className="text-primary/50">Especialidad</dt>
            <dd className="mt-1 font-bold">UX/UI · Design system</dd>
          </div>
          <div>
            <dt className="text-primary/50">Formato</dt>
            <dd className="mt-1 font-bold">App móvil</dd>
          </div>
        </dl>
      </motion.header>

      <section className="mt-10 grid gap-6 lg:grid-cols-12">
        <figure className="overflow-hidden border-2 border-primary bg-[#081438] shadow-[6px_6px_0_var(--primary-hex)] lg:col-span-7">
          <a
            href={projectImages.brand}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir tablero de identidad de UX Quest a tamaño completo"
            className="block aspect-square p-2 md:p-4"
          >
            <img
              src={projectImages.brand}
              alt="Tablero de identidad de UX Quest con tipografía, paleta, tono e iconografía"
              className="h-full w-full object-contain"
            />
          </a>
          <figcaption className="flex items-center justify-between gap-3 border-t border-white/20 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f4efe7]/75">
            <span>01 / Identidad visual</span>
            <span className="inline-flex items-center gap-1">Ampliar <ArrowUpRight size={13} /></span>
          </figcaption>
        </figure>

        <div className="flex flex-col justify-center border-2 border-primary p-6 md:p-9 lg:col-span-5">
          <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--riso-red)]">
            01 / La idea
          </p>
          <h2 className="max-w-md text-3xl font-bold leading-normal tracking-tight md:text-4xl">
            Aprender UX/UI a través de retos diarios.
          </h2>
          <p className="mt-5 leading-relaxed text-primary/70">
            UX Quest organiza el aprendizaje en pequeñas misiones, módulos por especialidad y métricas de progreso que hacen visible cada avance.
          </p>
          <ol className="mt-8 grid grid-cols-3 border-y border-primary/25 py-4 font-mono text-[10px] font-bold uppercase tracking-wider">
            {['Aprender', 'Practicar', 'Avanzar'].map((step, index) => (
              <li key={step} className="flex flex-col gap-2">
                <span className="text-primary/40">0{index + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pt-20 md:pt-28">
        <div className="mb-8 grid gap-4 md:grid-cols-[1fr_0.8fr] md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--riso-blue)]">
              02 / Producto y sistema
            </p>
            <h2 className="text-3xl font-bold leading-normal tracking-tight md:text-5xl">
              Pantallas y sistema en un mismo recorrido.
            </h2>
          </div>
          <p className="max-w-lg leading-relaxed text-primary/70 md:justify-self-end">
            La app combina retos y métricas de progreso con un sistema visual coherente en todas sus pantallas.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          <figure className="relative flex flex-col overflow-hidden border-2 border-primary bg-[#081438] lg:col-span-3 lg:min-h-0 lg:self-stretch">
            <a
              href={projectImages.home}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir captura completa de la app UX Quest"
              className="block aspect-[9/16] lg:absolute lg:inset-0 lg:aspect-auto"
            >
              <img
                src={projectImages.home}
                alt="Pantalla principal de UX Quest con resumen de progreso y retos"
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </a>
            <figcaption className="relative z-10 mt-auto flex flex-col gap-1 border-t border-white/20 bg-[#081438] px-3 py-3 font-mono text-[9px] font-bold uppercase tracking-wider text-[#f4efe7]/75 sm:flex-row sm:items-center sm:justify-between sm:gap-2 md:px-4 md:text-[10px]">
              <span>02 / App</span>
              <span className="inline-flex items-center gap-1">Ampliar <ArrowUpRight size={12} /></span>
            </figcaption>
          </figure>

          <figure className="overflow-hidden border-2 border-primary bg-[#f4efe7] lg:col-span-9">
            <a
              href={projectImages.designSystem}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir tablero completo del sistema de diseño de UX Quest"
              className="block aspect-[4/5]"
            >
              <img
                src={projectImages.designSystem}
                alt="Documentación del sistema de diseño de UX Quest con estilos y componentes de interfaz"
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </a>
            <figcaption className="flex flex-col gap-1 border-t border-primary/20 px-3 py-3 font-mono text-[9px] font-bold uppercase tracking-wider sm:flex-row sm:items-center sm:justify-between sm:gap-2 md:px-4 md:text-[10px]">
              <span>03 / Design system</span>
              <span className="inline-flex items-center gap-1">Ampliar <ArrowUpRight size={12} /></span>
            </figcaption>
          </figure>

        </div>
      </section>

      <section className="mt-16 border-y-2 border-primary py-8 md:py-10">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--riso-red)]">
              03 / Mi rol y decisiones
            </p>
            <h2 className="text-3xl font-bold leading-normal tracking-tight md:text-4xl">
              Diseño de producto de principio a fin.
            </h2>
            <p className="mt-4 leading-relaxed text-primary/70">
              Identidad visual, design system, prototipo en Figma y dirección del desarrollo con IA.
            </p>
            <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-wider text-primary/50">
              Figma · Asistente de IA para código
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {uxQuestDecisions.map((decision, index) => (
              <div key={decision.title} className="border border-primary/25 p-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--riso-blue)]">
                  0{index + 1}
                </p>
                <h3 className="mt-3 text-lg font-bold leading-normal">{decision.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary/70">{decision.description}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 border-t border-primary/20 pt-4 text-sm leading-relaxed text-primary/70">
          La IA ayudó a desarrollar y revisar; yo definí la dirección visual y la estructura, y decidí los cambios aplicados.
        </p>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-12">
        <figure className="overflow-hidden border-2 border-primary bg-[#f4efe7] lg:col-span-7">
          <a
            href={projectImages.captures}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir composición de pantallas de UX Quest a tamaño completo"
            className="block aspect-square p-2 md:p-4"
          >
            <img
              src={projectImages.captures}
              alt="Composición de pantallas de UX Quest en diferentes recorridos de la app"
              className="h-full w-full object-contain"
              loading="lazy"
            />
          </a>
          <figcaption className="flex items-center justify-between gap-3 border-t border-primary/20 px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
            <span>04 / Pantallas de producto</span>
            <span className="inline-flex items-center gap-1">Ampliar <ArrowUpRight size={13} /></span>
          </figcaption>
        </figure>

        <div className="flex flex-col justify-center border-2 border-primary p-6 md:p-9 lg:col-span-5">
          <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--riso-red)]">
            04 / Recorrido
          </p>
          <h2 className="max-w-md text-3xl font-bold leading-normal tracking-tight md:text-4xl">
            Cada pantalla forma parte del mismo viaje.
          </h2>
          <p className="mt-5 leading-relaxed text-primary/70">
            Una vista conjunta de las pantallas y los distintos momentos de aprendizaje dentro de UX Quest.
          </p>
        </div>
      </section>

      <section className="mt-16 flex flex-col gap-6 border-y-2 border-primary py-8 md:flex-row md:items-center md:justify-between md:py-10">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary/50">
            ¿Quieres ver el caso completo?
          </p>
          <h2 className="mt-2 text-2xl font-bold leading-normal tracking-tight md:text-3xl">
            Próximamente en Behance
          </h2>
        </div>
        <span
          aria-disabled="true"
          className="inline-flex w-fit cursor-not-allowed items-center gap-3 border-2 border-primary/30 px-5 py-4 font-mono text-xs font-bold uppercase tracking-wider text-primary/45"
        >
          Ver proyecto en Behance
          <ArrowUpRight size={16} />
        </span>
      </section>

      <button
        type="button"
        onClick={onBack}
        className="mt-8 inline-flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.18em] transition-colors hover:text-[var(--riso-red)]"
      >
        <ArrowLeft size={16} />
        Volver a proyectos
      </button>
    </div>
  </article>
);

export default ProjectDetail;
