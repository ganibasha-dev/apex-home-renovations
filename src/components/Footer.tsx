import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cyan-neon/15 bg-obsidian-950 text-navy-300">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-neon/50 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 font-display text-lg font-bold text-obsidian-950 shadow-glow-amber">
                A
              </span>
              <span className="font-display text-lg font-semibold text-white">
                Apex Home Renovations
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              A family-run renovation crew serving the greater Metro area since 2005. Licensed,
              insured, and locally owned.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-cyan-neon">
              Quick links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ['#services', 'Services'],
                ['#gallery', 'Projects'],
                ['#team', 'Team'],
                ['#quote', 'Get a Free Quote'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="transition-colors hover:text-cyan-neon">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-cyan-neon">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-cyan-neon" />
                <a href="tel:+15550142000" className="transition-colors hover:text-cyan-neon">
                  (555) 014-2000
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-cyan-neon" />
                <a
                  href="mailto:hello@apexrenovations.com"
                  className="transition-colors hover:text-cyan-neon"
                >
                  hello@apexrenovations.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-neon" />
                <span>
                  1420 Sycamore Ave, Suite 4
                  <br />
                  Metro area
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-navy-500">
          © {new Date().getFullYear()} Apex Home Renovations. All rights reserved. License #GC-20481.
        </div>
      </div>
    </footer>
  );
}
