import { useEffect } from 'react';
import { X, MapPin, Check } from 'lucide-react';
import type { Project } from '@/data/site';

interface Props {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-950/80 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="glass glass-edge max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img
            src={project.image}
            alt={project.title}
            className="h-64 w-full rounded-t-2xl object-cover sm:h-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/70 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full border border-cyan-neon/30 bg-obsidian-950/80 p-2 text-cyan-neon transition-all hover:shadow-glow-cyan"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <span className="inline-block rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-400">
            {project.category}
          </span>
          <h3 className="mt-3 font-display text-2xl font-semibold text-white">{project.title}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-navy-300">
            <MapPin className="h-4 w-4 text-amber-400" />
            {project.location}
          </p>
          <p className="mt-4 leading-relaxed text-navy-200">{project.description}</p>

          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {project.details.map((detail) => (
              <li
                key={detail}
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-navy-100"
              >
                <Check className="h-4 w-4 shrink-0 text-cyan-neon" />
                {detail}
              </li>
            ))}
          </ul>

          <a
            href="#quote"
            onClick={onClose}
            className="mt-8 inline-flex w-full items-center justify-center rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-obsidian-950 shadow-glow-amber transition-all hover:-translate-y-0.5 hover:bg-amber-400 sm:w-auto"
          >
            Start a project like this
          </a>
        </div>
      </div>
    </div>
  );
}
