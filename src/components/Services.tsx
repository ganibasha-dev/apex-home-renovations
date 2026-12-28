import { Bath, ChefHat, Home, Paintbrush, Check, ArrowRight } from 'lucide-react';
import type { Service } from '@/data/site';
import TiltCard from './TiltCard';
import Reveal from './Reveal';

const icons = {
  chefHat: ChefHat,
  bath: Bath,
  home: Home,
  paintbrush: Paintbrush,
};

export default function Services({ services }: { services: Service[] }) {
  return (
    <section id="services" className="relative overflow-hidden bg-obsidian-900 py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-cyan-neon/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label justify-center">
              <span className="h-px w-8 bg-amber-400" />
              What we do
            </p>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              One team for every room
            </h2>
            <p className="mt-4 text-lg text-navy-300">
              From a single bathroom to a whole-home overhaul, we handle design, permits, and
              construction under one roof.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <Reveal key={service.title} delay={index * 90} className="h-full">
                <TiltCard className="h-full">
                  <article className="glass glass-edge glass-hover flex h-full flex-col rounded-2xl p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-neon/30 bg-cyan-neon/10 text-cyan-neon shadow-glow-cyan transition-all duration-300">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-300">{service.description}</p>
                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-sm text-navy-200">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-neon" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#quote"
                      className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-amber-400 transition-colors hover:text-amber-300"
                    >
                      Get a quote
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
