import { ArrowRight, ShieldCheck, Star, Clock } from 'lucide-react';
import Reveal from './Reveal';

const heroImage =
  'https://images.pexels.com/photos/8146336/pexels-photo-8146336.jpeg?auto=compress&cs=tinysrgb&w=1600';

const stats = [
  { icon: Star, value: '4.9/5', label: 'Average rating' },
  { icon: Clock, value: '20+ yrs', label: 'In business' },
  { icon: ShieldCheck, value: '5-yr', label: 'Workmanship warranty' },
];

/** Floating translucent 3D wireframe panels behind the hero content. */
function Wireframes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block" style={{ perspective: '1200px' }}>
      <div
        className="absolute left-[6%] top-[22%] h-48 w-64 animate-float-slow rounded-xl border border-cyan-neon/25 bg-cyan-neon/[0.04] shadow-glow-cyan backdrop-blur-[2px]"
        style={{ transform: 'rotateY(32deg) rotateX(8deg)' }}
      />
      <div
        className="absolute right-[8%] top-[16%] h-56 w-40 animate-float-slower rounded-xl border border-amber-400/25 bg-amber-400/[0.05] backdrop-blur-[2px]"
        style={{ transform: 'rotateY(-28deg) rotateX(10deg)' }}
      >
        <div className="absolute inset-3 rounded-lg border border-amber-400/20" />
        <div className="absolute inset-6 rounded-md border border-amber-400/15" />
      </div>
      <div
        className="absolute bottom-[14%] right-[22%] h-40 w-56 animate-float-slow rounded-xl border border-cyan-neon/20 bg-white/[0.02] backdrop-blur-[2px]"
        style={{ transform: 'rotateY(20deg) rotateX(-12deg)', animationDelay: '2.5s' }}
      />
      <div
        className="absolute bottom-[20%] left-[20%] h-24 w-24 animate-float-slower rounded-full border border-cyan-neon/20"
        style={{ animationDelay: '1.5s' }}
      />
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[720px] items-center overflow-hidden bg-obsidian-950">
      <img
        src={heroImage}
        alt="Bright, modern renovated home interior"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian-950 via-obsidian-950/90 to-obsidian-950/55" />

      {/* Animated perspective grid floor */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[55%] animate-grid-pan opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(34, 228, 255, 0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 228, 255, 0.14) 1px, transparent 1px)',
          backgroundSize: '64px 64px, 64px 64px',
          transform: 'perspective(600px) rotateX(58deg) scale(1.6)',
          transformOrigin: 'bottom center',
          maskImage: 'linear-gradient(to top, black 30%, transparent 95%)',
          WebkitMaskImage: 'linear-gradient(to top, black 30%, transparent 95%)',
        }}
      />

      {/* Static faint ceiling grid */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[45%] opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(rgba(34, 228, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 228, 255, 0.1) 1px, transparent 1px)',
          backgroundSize: '64px 64px, 64px 64px',
          maskImage: 'linear-gradient(to bottom, black 20%, transparent 90%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 20%, transparent 90%)',
        }}
      />

      {/* Glow orbs */}
      <div
        aria-hidden="true"
        className="absolute -left-32 top-1/4 h-96 w-96 animate-pulse-glow rounded-full bg-cyan-neon/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 bottom-1/4 h-80 w-80 animate-pulse-glow rounded-full bg-amber-500/15 blur-[120px]"
        style={{ animationDelay: '2s' }}
      />

      <Wireframes />

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="section-label text-cyan-neon">
              <span className="h-px w-8 bg-cyan-neon" />
              Trusted local builders since 2005
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.15] text-white sm:text-5xl lg:text-6xl">
              Homes renovated right,
              <span className="text-glow-cyan text-cyan-neon"> down to the last detail.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-200">
              Kitchens, bathrooms, and exteriors — designed and built by one accountable local team.
              Clear schedules, honest budgets, and craftsmanship that holds up.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#quote"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-7 py-4 text-base font-semibold text-obsidian-950 shadow-glow-amber transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400"
              >
                Get a Free Quote
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center justify-center rounded-lg border border-cyan-neon/40 bg-cyan-neon/[0.06] px-7 py-4 text-base font-semibold text-cyan-neon shadow-glow-cyan backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-cyan-neon hover:bg-cyan-neon/15"
              >
                See Our Work
              </a>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-cyan-neon/15 pt-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="flex items-center gap-1.5 text-navy-300">
                    <stat.icon className="h-4 w-4 text-cyan-neon" />
                    <span className="sr-only">{stat.label}</span>
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-white">{stat.value}</dd>
                  <dd className="text-sm text-navy-300">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
