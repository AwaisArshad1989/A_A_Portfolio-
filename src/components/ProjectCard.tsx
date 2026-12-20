import { useRef } from 'react';
import {
  Blocks,
  CheckCircle2,
  CloudSun,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  ListTodo,
  ShoppingBag,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import type { FeaturedProject } from '../data/portfolio';

const accentMap = {
  cyan: {
    pillBg: 'var(--accent-soft-cyan)',
    pillText: 'var(--accent-cyan)',
    border: 'var(--border-accent)',
  },
  blue: {
    pillBg: 'var(--accent-soft-blue)',
    pillText: 'var(--accent-blue)',
    border: 'var(--border-accent)',
  },
  purple: {
    pillBg: 'var(--accent-soft-purple)',
    pillText: 'var(--accent-purple)',
    border: 'var(--border-accent)',
  },
  emerald: {
    pillBg: 'var(--accent-soft-emerald)',
    pillText: 'var(--accent-emerald)',
    border: 'var(--border-accent)',
  },
};

function ProjectPreviewVisual({ project }: { project: FeaturedProject }) {
  const accent = accentMap[project.accent];

  const getIcon = () => {
    switch (project.id) {
      case 'nextgen-voting':
        return <Blocks className="h-6 w-6" style={{ color: accent.pillText }} aria-hidden="true" />;
      case 'digital-bazar':
        return <ShoppingBag className="h-6 w-6" style={{ color: accent.pillText }} aria-hidden="true" />;
      case 'os-simulator':
        return <Cpu className="h-6 w-6" style={{ color: accent.pillText }} aria-hidden="true" />;
      case 'weather-app':
        return <CloudSun className="h-6 w-6" style={{ color: accent.pillText }} aria-hidden="true" />;
      case 'todo-app':
        return <ListTodo className="h-6 w-6" style={{ color: accent.pillText }} aria-hidden="true" />;
      case 'food-delivery':
        return <UtensilsCrossed className="h-6 w-6" style={{ color: accent.pillText }} aria-hidden="true" />;
      default:
        return <Code2 className="h-6 w-6" style={{ color: accent.pillText }} aria-hidden="true" />;
    }
  };

  return (
    <div
      className="relative overflow-hidden rounded-xl border p-4"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
        </div>
        <span className="font-mono-code text-[11px]" style={{ color: 'var(--text-dim)' }}>
          {project.slug}
        </span>
      </div>

      <div
        className="flex min-h-[116px] flex-col items-center justify-center rounded-lg border border-dashed px-4 py-4 text-center"
        style={{
          borderColor: 'var(--border-subtle)',
          background: `radial-gradient(circle at top right, ${accent.pillBg}, transparent 70%)`,
        }}
      >
        <div
          className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl border"
          style={{ backgroundColor: accent.pillBg, borderColor: 'var(--border-subtle)' }}
        >
          {getIcon()}
        </div>
        <p className="text-xs font-semibold" style={{ color: 'var(--text-main)' }}>
          {project.screenshotLabel}
        </p>
        <p className="mt-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
          Screenshot / Preview Slot Ready
        </p>
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: FeaturedProject }) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const accent = accentMap[project.accent];

  const openDetails = () => {
    dialogRef.current?.showModal();
  };

  const closeDetails = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <article className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-2xl p-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <span
              className="font-mono-code rounded-full px-3 py-1 text-xs font-medium"
              style={{ backgroundColor: accent.pillBg, color: accent.pillText }}
            >
              {project.category}
            </span>
            {project.badge && (
              <span
                className="rounded-full border px-2.5 py-0.5 text-xs font-medium"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                  backgroundColor: 'var(--bg-secondary)',
                }}
              >
                {project.badge}
              </span>
            )}
          </div>

          <ProjectPreviewVisual project={project} />

          <div>
            <h3 className="text-xl font-bold leading-snug" style={{ color: 'var(--text-main)' }}>
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-medium" style={{ color: accent.pillText }}>
              {project.subtitle}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {project.description}
            </p>
          </div>

          <ul className="space-y-1.5">
            {project.highlights.slice(0, 2).map((point) => (
              <li key={point} className="flex items-start gap-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: accent.pillText }} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 space-y-4 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-code rounded-md border px-2 py-0.5 text-xs"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-secondary)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={openDetails}
              className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors"
              style={{
                backgroundColor: accent.pillBg,
                borderColor: 'var(--border-subtle)',
                color: accent.pillText,
              }}
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Architecture &amp; Details</span>
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-main)',
                }}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-main)',
                }}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </article>

      <dialog
        ref={dialogRef}
        aria-labelledby={`dialog-title-${project.id}`}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeDetails();
          }
        }}
        className="glass-panel m-auto w-[min(92vw,40rem)] rounded-2xl p-0 backdrop:bg-black/65 backdrop:backdrop-blur-xs"
        style={{
          backgroundColor: 'var(--bg-glass-strong)',
          color: 'var(--text-main)',
          border: '1px solid var(--border-accent)',
        }}
      >
        <div className="space-y-5 p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--border-subtle)' }}>
            <div>
              <span
                className="font-mono-code inline-block rounded-full px-3 py-0.5 text-xs font-medium"
                style={{ backgroundColor: accent.pillBg, color: accent.pillText }}
              >
                {project.category}
              </span>
              <h2 id={`dialog-title-${project.id}`} className="mt-2 text-2xl font-bold" style={{ color: 'var(--text-main)' }}>
                {project.title}
              </h2>
              <p className="mt-0.5 text-sm font-medium" style={{ color: accent.pillText }}>
                {project.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={closeDetails}
              aria-label="Close project details"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-main)' }}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <p className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            {project.description}
          </p>

          <div>
            <h3 className="font-mono-code mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Key Engineering Deliverables
            </h3>
            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-main)' }}>
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent.pillText }} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-xl border p-4"
            style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
          >
            <h3 className="font-mono-code mb-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-cyan)' }}>
              System Flow / Architecture
            </h3>
            <p className="font-mono-code text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
              {project.architectureNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-code rounded-md border px-2.5 py-1 text-xs"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            {!project.githubUrl && !project.demoUrl && (
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Repository / live links not published publicly yet
              </span>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
