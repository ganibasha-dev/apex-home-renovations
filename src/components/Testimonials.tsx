import { Star, Quote } from 'lucide-react';
import type { Testimonial } from '@/data/site';
import TiltCard from './TiltCard';
import Reveal from './Reveal';

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-obsidian-950 py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="absolute right-1/4 top-0 h-72 w-72 rounded-full bg-amber-500/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label justify-center">
              <span className="h-px w-8 bg-amber-400" />
              Client stories
            </p>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              What homeowners say
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, index) => (
            <Reveal key={t.author} delay={index * 90} className="h-full">
              <TiltCard className="h-full">
                <figure className="glass glass-edge glass-hover flex h-full flex-col rounded-2xl p-6">
                  <Quote className="h-7 w-7 text-cyan-neon" />
                  <div className="mt-3 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-navy-200">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-sm font-semibold text-white">{t.author}</p>
                    <p className="text-xs text-navy-400">{t.project}</p>
                  </figcaption>
                </figure>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
