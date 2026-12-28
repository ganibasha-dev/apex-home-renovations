import { useState } from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/site';
import ProjectModal from './ProjectModal';
import TiltCard from './TiltCard';
import Reveal from './Reveal';

const filters = ['All', 'Kitchens', 'Bathrooms', 'Exterior'] as const;
type Filter = (typeof filters)[number];

export default function Gallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="gallery" className="relative overflow-hidden bg-obsidian-950 py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-amber-500/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label justify-center">
              <span className="h-px w-8 bg-amber-400" />
              Our work
            </p>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Recent projects
            </h2>
            <p className="mt-4 text-lg text-navy-300">
              Real homes, real timelines. Click any project to see what went into it.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Project categories">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold backdrop-blur transition-all duration-300 ${
                  filter === f
                    ? 'border-cyan-neon/60 bg-cyan-neon/15 text-cyan-neon shadow-glow-cyan'
                    : 'border-white/10 bg-white/[0.04] text-navy-200 hover:border-cyan-neon/30 hover:text-cyan-neon'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => (
            <Reveal key={project.id} delay={(index % 3) * 90}>
              <TiltCard maxTilt={6}>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="glass glass-edge group relative block w-full overflow-hidden rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-neon"
                  aria-label={`View details for ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading={index < 3 ? 'eager' : 'lazy'}
                    className="h-72 w-full object-cover opacity-90 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-cyan-neon">
                      {project.category}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-sm text-navy-300">
                      <MapPin className="h-3.5 w-3.5 text-amber-400" /> {project.location}
                    </p>
                  </div>
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-cyan-neon/40 bg-obsidian-950/80 text-cyan-neon opacity-0 shadow-glow-cyan backdrop-blur transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </button>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
