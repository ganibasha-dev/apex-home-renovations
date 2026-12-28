import { Award, PencilRuler, ClipboardCheck } from 'lucide-react';
import type { TeamMember } from '@/data/site';
import TiltCard from './TiltCard';
import Reveal from './Reveal';

const badges = [
  { icon: Award, label: 'Licensed & insured' },
  { icon: PencilRuler, label: 'In-house design' },
  { icon: ClipboardCheck, label: '5-year warranty' },
];

export default function Team({ team }: { team: TeamMember[] }) {
  return (
    <section id="team" className="relative overflow-hidden bg-obsidian-900 py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan-neon/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label justify-center">
              <span className="h-px w-8 bg-cyan-neon" />
              Meet the team
            </p>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              The people behind every project
            </h2>
            <p className="mt-4 text-lg text-navy-300">
              No hand-offs to subcontractor roulette — you get the same three faces from first
              walkthrough to final punch list.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {team.map((member, index) => (
            <Reveal key={member.name} delay={index * 110} className="h-full">
              <TiltCard className="h-full">
                <article className="glass glass-edge glass-hover group h-full overflow-hidden rounded-2xl">
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={member.image}
                      alt={`Portrait of ${member.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top opacity-90 transition-all duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-obsidian-900 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 mx-auto mb-3 h-px w-3/4 bg-gradient-to-r from-transparent via-cyan-neon/50 to-transparent" />
                  </div>
                  <div className="p-6 pt-3">
                    <h3 className="font-display text-xl font-semibold text-white">{member.name}</h3>
                    <p className="text-sm font-medium text-amber-400">{member.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-navy-300">{member.bio}</p>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <ul className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {badges.map((badge) => (
              <li
                key={badge.label}
                className="flex items-center gap-2 rounded-full border border-cyan-neon/20 bg-white/[0.04] px-4 py-2 text-sm font-medium text-navy-200 backdrop-blur"
              >
                <badge.icon className="h-4 w-4 text-cyan-neon" />
                {badge.label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
