import React from 'react';
import { ArrowDown, ArrowLeft, Bot, Eye, UserRound } from 'lucide-react';
import { motion } from 'motion/react';
import AIAgentOverview from './AIAgentOverview';

const pipelineMetrics = [
  { value: '5', label: 'roles especialistas' },
  { value: '7', label: 'fases documentadas' },
  { value: '2', label: 'revisiones UX' },
];

const specialistAgents = [
  { phase: '01 / Análisis', role: 'UX Planner', output: 'Product brief', tone: 'border-[var(--riso-red)]' },
  { phase: '02 / Diseño', role: 'UI Designer', output: 'Prototipo + ui-design.md', tone: 'border-[var(--riso-blue)]' },
  { phase: '03 / Implementación', role: 'Frontend Developer', output: 'Interfaz + documentación', tone: 'border-[var(--riso-green)]' },
  { phase: '04 / Validación', role: 'QA Tester', output: 'Informe de QA', tone: 'border-primary' },
];

const executionSteps = [
  {
    phase: 'Análisis',
    agent: 'UX Planner',
    artifact: 'docs/product-brief.md · 63 líneas',
    note: 'Brief de producto',
  },
  {
    phase: 'Diseño',
    agent: 'UI Designer',
    artifact: 'prototype/* · docs/ui-design.md',
    note: 'Prototipo y especificación UI',
  },
  {
    phase: 'Revisión UX · pase 1',
    agent: 'UX Reviewer',
    artifact: 'docs/ux-review.md · 95 líneas · 3 capturas',
    note: 'Revisión antes de implementar',
  },
  {
    phase: 'Implementación',
    agent: 'Frontend Developer',
    artifact: 'index.html · styles.css · app.js · docs/implementation.md',
    note: 'H-1 / H-2 aplicados',
  },
  {
    phase: 'Revisión UX · pase 2',
    agent: 'UX Reviewer',
    artifact: 'docs/ux-review.md · 165 líneas · 3 capturas',
    note: 'H-1 / H-2 corregidos',
  },
  {
    phase: 'Corrección',
    agent: 'No necesaria en esta ejecución',
    artifact: 'Sin hallazgos de severidad alta o media',
    note: 'La fase queda definida en el flujo',
  },
  {
    phase: 'QA final',
    agent: 'QA Tester',
    artifact: 'docs/qa-report.md · 132 líneas',
    note: 'Informe del agente; no es una evaluación con usuarios',
  },
];

const pipelineDecisions = [
  {
    title: 'Fuentes de conocimiento propias',
    description: 'Aporté skills, tokens y design systems para que el diseño y el frontend partan de mis referencias y del sistema UI.',
  },
  {
    title: 'Criterios definidos por mí',
    description: 'Escribí las instrucciones de UI y la revisión UX; H-1 y H-2 se corrigieron en la segunda pasada.',
  },
  {
    title: 'Mejora iterativa',
    description: 'Ajusto el sistema prueba a prueba. El orquestador ya coordina el flujo con solidez y sigo mejorándolo.',
  },
];

interface AIPipelineDetailProps {
  onBack: () => void;
}

const AIPipelineDetail: React.FC<AIPipelineDetailProps> = ({ onBack }) => (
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
            Archivo de proyectos / 03
          </p>
          <h1 className="text-5xl font-bold leading-normal tracking-tight sm:text-7xl md:text-8xl">
            AI PRODUCT<br className="hidden sm:block" /> PIPELINE<span className="text-[var(--riso-blue)]">.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary/70 md:text-xl">
            Un sistema multiagente en desarrollo, orquestado con Ollama. La idea es dar a cada agente un rol y una configuración propia para coordinar análisis UX, diseño UI, frontend y QA.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-primary/20 pt-5 font-mono text-xs uppercase tracking-wider sm:grid-cols-3 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div>
            <dt className="text-primary/50">Sistema</dt>
            <dd className="mt-1 font-bold">Orquestación multiagente</dd>
          </div>
          <div>
            <dt className="text-primary/50">Modelos</dt>
            <dd className="mt-1 font-bold">Qwen · Inkling 2</dd>
          </div>
          <div>
            <dt className="text-primary/50">Estado</dt>
            <dd className="mt-1 font-bold">En desarrollo</dd>
          </div>
        </dl>
      </motion.header>

      <section className="mt-10 border-y-2 border-primary py-8 md:py-10">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--riso-red)]">
              Mi rol y decisiones
            </p>
            <h2 className="text-3xl font-bold leading-normal tracking-tight md:text-4xl">
              Diseño y configuro el sistema multiagente.
            </h2>
            <p className="mt-4 leading-relaxed text-primary/70">
              Defino las fuentes de conocimiento, los criterios y las reglas de cada agente.
            </p>
            <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-wider text-primary/50">
              Ollama · Qwen · Inkling 2
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {pipelineDecisions.map((decision, index) => (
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
          Los agentes analizan, diseñan, implementan y prueban. Yo defino fuentes y criterios, guío el frontend según mi criterio y reviso los resultados; la decisión final sigue siendo humana.
        </p>
      </section>

      <section className="py-10 md:py-14">
        <p className="mb-5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary/50">
          Datos de una ejecución documentada
        </p>
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-5">
          {pipelineMetrics.map((metric, index) => (
            <div key={metric.label} className="border-2 border-primary p-4 md:p-6">
              <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary/55">
                0{index + 1} / {metric.label}
              </dt>
              <dd className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-primary/55">
          Cuatro agentes especialistas y UX Reviewer, que participa en dos pases. Son datos del flujo, no métricas de productividad ni de impacto de negocio.
        </p>
      </section>

      <section className="border-t-2 border-primary pt-10 md:pt-14">
        <div className="mb-7 grid gap-4 md:grid-cols-[1fr_0.8fr] md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--riso-blue)]">
              01 / Sistema multiagente
            </p>
            <h2 className="text-3xl font-bold leading-normal tracking-tight md:text-5xl">
              Modelos y criterios propios. Un sistema compartido.
            </h2>
          </div>
          <p className="max-w-lg leading-relaxed text-primary/70 md:justify-self-end">
            La orquestación coordina y delega tareas. El objetivo es que cada agente tenga modelo, instrucciones, criterios, herramientas y autonomía adecuados a su función, sin heredar los mismos puntos ciegos y manteniendo la coherencia con el sistema UI.
          </p>
        </div>

        <div className="border-2 border-primary bg-[#e9e2d9] p-4 sm:p-6 md:p-10" aria-label="Diagrama de arquitectura multiagente">
          <div className="mx-auto max-w-4xl border-2 border-primary bg-[#f4efe7] p-5 text-center md:p-7">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-primary/50">Capa 01 / Configuración</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {['Ollama', 'Modelos', 'Definiciones de agente', 'Skills y herramientas'].map((item) => (
                <span key={item} className="border border-primary/30 px-3 py-2 font-mono text-xs font-bold">{item}</span>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-primary/65">
              Qwen · Inkling 2 · instrucciones · criterios · autonomía · tokens
              <span className="block text-xs">Criterio en desarrollo: ajustar modelos y parámetros según la función.</span>
            </p>
          </div>

          <div className="flex justify-center py-3 text-primary/55" aria-hidden="true"><ArrowDown size={20} /></div>

          <div className="mx-auto flex max-w-xl items-center justify-center gap-3 border-2 border-primary bg-[#f4efe7] p-4 text-center">
            <Bot size={24} className="shrink-0 text-[var(--riso-blue)]" aria-hidden="true" />
            <div>
              <p className="font-bold">Orquestación</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-primary/55">Coordina · delega · reúne entregables</p>
            </div>
          </div>

          <div className="flex justify-center py-3 text-primary/55" aria-hidden="true"><ArrowDown size={20} /></div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {specialistAgents.map((agent) => (
              <div key={agent.role} className={`border-2 border-t-4 ${agent.tone} bg-[#f4efe7] p-4 md:p-5`}>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary/50">{agent.phase}</p>
                <p className="mt-3 font-bold">{agent.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-primary/65">{agent.output}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 grid gap-3 border-t border-primary/20 pt-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 bg-[#f4efe7] p-4">
              <Eye size={18} className="mt-0.5 shrink-0 text-[var(--riso-blue)]" aria-hidden="true" />
              <p className="text-sm leading-relaxed"><strong>UX Reviewer · pase 1</strong><span className="block text-primary/60">Revisión tras el diseño y antes de implementar.</span></p>
            </div>
            <div className="flex items-start gap-3 bg-[#f4efe7] p-4">
              <Eye size={18} className="mt-0.5 shrink-0 text-[var(--riso-blue)]" aria-hidden="true" />
              <p className="text-sm leading-relaxed"><strong>UX Reviewer · pase 2</strong><span className="block text-primary/60">Revisión de la interfaz después de implementar.</span></p>
            </div>
          </div>

          <p className="mt-4 flex items-center justify-center gap-2 text-center font-mono text-[10px] font-bold uppercase tracking-wider text-primary/60">
            <UserRound size={15} aria-hidden="true" /> Checkpoints humanos opcionales entre fases
          </p>
        </div>
      </section>

      <AIAgentOverview />

      <section className="mt-16 border-t-2 border-primary pt-10 md:mt-20 md:pt-14">
        <div className="mb-7 grid gap-4 md:grid-cols-[1fr_0.8fr] md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--riso-red)]">
              03 / Una ejecución
            </p>
            <h2 className="text-3xl font-bold leading-normal tracking-tight md:text-5xl">
              Artefactos y revisiones, paso a paso.
            </h2>
          </div>
          <p className="max-w-lg leading-relaxed text-primary/70 md:justify-self-end">
            La ejecución deja rastro de lo que produjo cada agente y de los cambios entre pases. Las líneas corresponden a los documentos mostrados, no a tokens ni a métricas de calidad.
          </p>
        </div>

        <ol className="border-y-2 border-primary">
          {executionSteps.map((step, index) => (
            <li key={step.phase} className="grid gap-3 border-b border-primary/20 py-5 last:border-b-0 md:grid-cols-[3.5rem_0.9fr_1.5fr_1fr] md:items-start md:gap-5 md:py-6">
              <span className="font-mono text-xs font-bold text-[var(--riso-red)]">0{index + 1}</span>
              <div>
                <h3 className="font-bold">{step.phase}</h3>
                <p className="mt-1 font-mono text-xs text-primary/55">{step.agent}</p>
              </div>
              <p className="break-words font-mono text-xs leading-relaxed text-primary/75">{step.artifact}</p>
              <p className="text-sm leading-relaxed text-primary/60">{step.note}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid gap-4 border-2 border-primary bg-[#e9e2d9] p-5 md:grid-cols-[auto_1fr] md:items-start md:p-7">
          <Eye size={22} className="text-[var(--riso-blue)]" aria-hidden="true" />
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em]">Límites y criterio · en desarrollo</p>
            <p className="mt-3 leading-relaxed text-primary/75">
              El QA del agente comprueba criterios observables y registra hallazgos; no sustituye una evaluación con personas. Estoy ajustando UX Reviewer para que valore el resultado y no se limite a cotejar la especificación. El sentido de la pantalla queda para la revisión humana con datos reales.
            </p>
          </div>
        </div>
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

export default AIPipelineDetail;
