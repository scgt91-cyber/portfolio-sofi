import React from 'react';
import { AlertTriangle, ClipboardList, Eye, GitBranch, ShieldCheck, Workflow } from 'lucide-react';

const workflowBenefits = [
  {
    number: '01',
    label: 'Coordinación',
    title: 'Del brief a una entrega revisable.',
    body: 'UX, diseño UI, frontend y QA trabajan en secuencia sobre entregables compartidos. Está pensado para reducir handoffs inconexos y mantener el contexto de una fase a la siguiente.',
    icon: Workflow,
    tone: 'text-[var(--riso-blue)]',
  },
  {
    number: '02',
    label: 'Feedback',
    title: 'Revisión UX en dos momentos.',
    body: 'UX Reviewer intervino antes de implementar y después. En la ejecución documentada, H-1 y H-2 quedaron corregidos en el segundo pase.',
    icon: Eye,
    tone: 'text-[var(--riso-green)]',
  },
  {
    number: '03',
    label: 'Trazabilidad',
    title: 'Cada fase deja artefactos.',
    body: 'Brief, especificación UI, informes UX, documentación de implementación y QA hacen visible qué produjo cada rol y qué puede revisar el siguiente.',
    icon: ClipboardList,
    tone: 'text-[var(--riso-red)]',
  },
];

const uxPrinciples = [
  {
    label: '01 / Estados y streaming',
    title: 'La espera también informa.',
    body: 'En una interfaz para este flujo, mostrar qué agente está trabajando, en qué fase y qué entregable prepara evita dejar a la persona ante un spinner sin contexto.',
    note: 'Principio de diseño para la interfaz del sistema.',
    icon: GitBranch,
  },
  {
    label: '02 / Explicabilidad',
    title: 'Una sugerencia necesita contexto.',
    body: 'Los hallazgos deben poder relacionarse con el criterio y el artefacto que los originan. Así se puede entender por qué aparece una recomendación y decidir si aplica.',
    note: 'Los informes UX documentan hallazgos y cambios.',
    icon: Eye,
  },
  {
    label: '03 / Errores y confianza',
    title: 'Un supuesto no se presenta como un hecho.',
    body: 'Si faltan datos o una afirmación no se puede contrastar, el sistema debe señalar el límite, pedir contexto o dejarla pendiente. La confianza no se reduce a un porcentaje decorativo.',
    note: 'El QA del agente cubre criterios observables; no demuestra impacto en usuarios.',
    icon: AlertTriangle,
  },
  {
    label: '04 / Control y feedback',
    title: 'La decisión final sigue siendo humana.',
    body: 'Los checkpoints permiten revisar el trabajo entre fases. UX Reviewer sigue en desarrollo para valorar el resultado, no solo el cumplimiento de la especificación.',
    note: 'El sentido de la pantalla se contrasta con personas y datos reales.',
    icon: ShieldCheck,
  },
];

const AIAgentOverview: React.FC = () => (
  <section className="mt-16 border-t-2 border-primary pt-10 md:mt-20 md:pt-14">
    <div className="mb-8 grid gap-5 md:grid-cols-[1fr_0.8fr] md:items-end">
      <div>
        <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--riso-blue)]">
          02 / Capacidades y criterio
        </p>
        <h2 className="text-3xl font-bold leading-normal tracking-tight md:text-5xl">
          Diseñar lo que la IA no puede garantizar.
        </h2>
      </div>
      <p className="max-w-lg leading-relaxed text-primary/70 md:justify-self-end">
        El pipeline ayuda a coordinar el trabajo y a hacer visibles sus entregables. La calidad de una experiencia, la evidencia y los límites del modelo también tienen que formar parte del diseño.
      </p>
    </div>

    <div className="mb-4 flex items-center gap-3">
      <span className="h-px flex-1 bg-primary/25" />
      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary/50">Qué problemas ayuda a abordar</p>
      <span className="h-px flex-1 bg-primary/25" />
    </div>

    <div className="grid gap-px border-2 border-primary bg-primary/20 md:grid-cols-3">
      {workflowBenefits.map((benefit) => {
        const Icon = benefit.icon;
        return (
          <article key={benefit.number} className="bg-[#f4efe7] p-5 md:p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold tracking-wider text-primary/45">{benefit.number} / {benefit.label}</span>
              <Icon size={19} className={benefit.tone} aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-xl font-bold leading-normal">{benefit.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-primary/65">{benefit.body}</p>
          </article>
        );
      })}
    </div>

    <div className="mt-10 mb-4 flex items-center gap-3">
      <span className="h-px flex-1 bg-primary/25" />
      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary/50">Decisiones de diseño para interfaces con IA</p>
      <span className="h-px flex-1 bg-primary/25" />
    </div>

    <div className="grid gap-3 sm:grid-cols-2">
      {uxPrinciples.map((principle) => {
        const Icon = principle.icon;
        return (
          <article key={principle.label} className="grid gap-4 border border-primary/25 bg-[#e9e2d9] p-5 md:grid-cols-[auto_1fr] md:p-6">
            <Icon size={20} className="text-[var(--riso-blue)]" aria-hidden="true" />
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-primary/50">{principle.label}</p>
              <h3 className="mt-2 text-lg font-bold">{principle.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary/70">{principle.body}</p>
              <p className="mt-3 border-t border-primary/15 pt-3 font-mono text-[10px] leading-relaxed text-primary/50">{principle.note}</p>
            </div>
          </article>
        );
      })}
    </div>

    <p className="mt-5 border-l-4 border-[var(--riso-red)] pl-4 text-sm leading-relaxed text-primary/70">
      El objetivo no es que los agentes decidan si una pantalla tiene sentido para las personas. Su trabajo es producir y revisar lo medible; esa valoración requiere revisión humana con datos reales.
    </p>
  </section>
);

export default AIAgentOverview;
