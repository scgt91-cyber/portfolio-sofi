import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

const liveProjectUrl = 'https://uxui-ai-helper.vercel.app';
const projectImageUrl = 'https://jazj3aduqlxjqhcl.public.blob.vercel-storage.com/proyecto-ds-2.png';
const stylesImageUrl = 'https://jazj3aduqlxjqhcl.public.blob.vercel-storage.com/proyecto-DS.png';

interface TechDesignLexiconDetailProps {
  onBack: () => void;
}

const TechDesignLexiconDetail: React.FC<TechDesignLexiconDetailProps> = ({ onBack }) => (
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
            Archivo de proyectos / 01
          </p>
          <h1 className="text-5xl font-bold leading-normal tracking-tight sm:text-6xl md:text-7xl xl:text-8xl">
            TECH & DESIGN<br className="hidden sm:block" /> LEXICON<span className="text-[var(--riso-blue)]">.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary/70 md:text-xl">
            Un diccionario interactivo de UX/UI, frontend y estilos, con una IA integrada para consultar conceptos y llevarlos a la práctica.
          </p>
          <a
            href={liveProjectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex items-center gap-3 border-2 border-primary bg-primary px-5 py-4 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#f4efe7] shadow-[4px_4px_0_var(--primary-hex)] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
          >
            Visitar web
            <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-primary/20 pt-5 font-mono text-xs uppercase tracking-wider sm:grid-cols-3 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div>
            <dt className="text-primary/50">Producto</dt>
            <dd className="mt-1 font-bold">Diccionario + Prompt Lab</dd>
          </div>
          <div>
            <dt className="text-primary/50">Especialidad</dt>
            <dd className="mt-1 font-bold">UX/UI · Frontend · Estilos · IA</dd>
          </div>
          <div>
            <dt className="text-primary/50">Formato</dt>
            <dd className="mt-1 font-bold">Web interactiva</dd>
          </div>
        </dl>
      </motion.header>

      <figure className="mt-10 overflow-hidden border-2 border-primary bg-[#e9e2d9] shadow-[6px_6px_0_var(--primary-hex)]">
        <a
          href={projectImageUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Abrir captura completa de Tech & Design Lexicon"
          className="flex justify-center p-3 md:p-6"
        >
          <img
            src={projectImageUrl}
            alt="Vista general de Tech & Design Lexicon: navegación por fundamentos, componentes UI, prompting, IA en UX, frontend, integración y estilos"
            className="max-h-[52rem] w-full object-contain"
            loading="lazy"
          />
        </a>
        <figcaption className="flex items-center justify-between gap-3 border-t border-primary/20 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-primary/65">
          <span>01 / Vista general del producto</span>
          <span>Abrir captura <ArrowUpRight size={13} /></span>
        </figcaption>
      </figure>

      <section className="grid gap-6 border-b-2 border-primary py-10 md:grid-cols-2 md:py-14">
        <div className="border-2 border-primary p-6 md:p-8">
          <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--riso-red)]">
            01 / Qué es y para quién
          </p>
          <h2 className="text-2xl font-bold leading-normal tracking-tight md:text-3xl">
            Pasar de términos sueltos a un lenguaje compartido.
          </h2>
          <p className="mt-4 leading-relaxed text-primary/70">
            Reúne conceptos de fundamentos UX/UI, componentes, prompting, IA en UX, frontend, integración y estilos. Está pensado para diseñadores y equipos de producto que quieren hablar con precisión y dar contexto útil a las herramientas de IA.
          </p>
        </div>

        <div className="flex flex-col justify-center border-2 border-primary bg-[#e9e2d9] p-6 md:p-8">
          <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--riso-blue)]">
            02 / Mi rol
          </p>
          <h2 className="text-2xl font-bold leading-normal tracking-tight md:text-3xl">
            Diseño de producto y desarrollo frontend.
          </h2>
          <p className="mt-4 leading-relaxed text-primary/70">
            Definí la experiencia y la organización del contenido, diseñé el lenguaje visual y construí una interfaz interactiva que combina el diccionario con un Prompt Lab con IA integrada.
          </p>
        </div>
      </section>

      <section className="pt-10 md:pt-14">
        <div className="mb-7 grid gap-4 md:grid-cols-[1fr_0.8fr] md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--riso-blue)]">
              03 / Sistema visual
            </p>
            <h2 className="text-3xl font-bold leading-normal tracking-tight md:text-5xl">
              Un sistema que hace legible lo técnico.
            </h2>
          </div>
          <p className="max-w-lg leading-relaxed text-primary/70 md:justify-self-end">
            La identidad combina una jerarquía editorial clara con señales visuales inspiradas en interfaces y código.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="border-2 border-primary border-t-4 border-t-[var(--riso-red)] p-5 md:p-6">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary/50">01 / Tokens</p>
            <h3 className="mt-4 text-xl font-bold leading-normal">Color y contraste</h3>
            <p className="mt-3 text-sm leading-relaxed text-primary/70">
              Fondo neutro y tinta oscura como base, con acentos intensos en rojo, azul y amarillo para distinguir y dar ritmo a la información.
            </p>
          </div>
          <div className="border-2 border-primary border-t-4 border-t-[var(--riso-blue)] p-5 md:p-6">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary/50">02 / Componentes</p>
            <h3 className="mt-4 text-xl font-bold leading-normal">Navegar y explorar</h3>
            <p className="mt-3 text-sm leading-relaxed text-primary/70">
              Navegación temática, bloques de categoría y patrones reutilizables para recorrer el diccionario y acceder al Prompt Lab.
            </p>
          </div>
          <div className="border-2 border-primary border-t-4 border-t-[var(--riso-yellow)] p-5 md:p-6">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary/50">03 / Tipografía</p>
            <h3 className="mt-4 text-xl font-bold leading-normal">Jerarquía editorial</h3>
            <p className="mt-3 text-sm leading-relaxed text-primary/70">
              Titulares de gran escala para orientar, texto legible para explicar y detalles monoespaciados que evocan el lenguaje técnico.
            </p>
          </div>
        </div>
      </section>

      <figure className="mt-8 overflow-hidden border-2 border-primary bg-[#e9e2d9]">
        <a
          href={stylesImageUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Abrir captura completa de la sección de estilos de Tech & Design Lexicon"
          className="group block h-[20rem] overflow-hidden md:h-[32rem]"
        >
          <img
            src={stylesImageUrl}
            alt="Sección Estilos de diseño con ejemplos visuales y controles del diccionario"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            loading="lazy"
          />
        </a>
        <figcaption className="flex items-center justify-between gap-3 border-t border-primary/20 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-primary/65">
          <span>02 / Exploración de estilos</span>
          <span>Abrir captura <ArrowUpRight size={13} /></span>
        </figcaption>
      </figure>

      <section className="mt-14 grid gap-6 border-y-2 border-primary py-8 md:grid-cols-[0.8fr_1.2fr] md:items-center md:py-10">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--riso-red)]">
            04 / IA integrada
          </p>
          <h2 className="mt-2 text-2xl font-bold leading-normal tracking-tight md:text-3xl">
            Del concepto a la práctica.
          </h2>
        </div>
        <p className="leading-relaxed text-primary/70">
          El Prompt Lab forma parte del mismo recorrido: permite pasar de consultar vocabulario técnico a experimentar con prompts y aplicar lo aprendido.
        </p>
      </section>

      <section className="mt-14 flex flex-col gap-6 border-y-2 border-primary py-8 md:flex-row md:items-center md:justify-between md:py-10">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary/50">
            Explora el producto
          </p>
          <h2 className="mt-2 text-2xl font-bold leading-normal tracking-tight md:text-3xl">
            Del vocabulario a la práctica.
          </h2>
        </div>
        <a
          href={liveProjectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex w-fit items-center gap-3 border-2 border-primary bg-primary px-5 py-4 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#f4efe7] shadow-[4px_4px_0_var(--primary-hex)] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
        >
          Visitar web
          <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>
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

export default TechDesignLexiconDetail;
