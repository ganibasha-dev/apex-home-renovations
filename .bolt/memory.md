# Project memory

## Product intent & audience

- Single-page marketing site for **Apex Home Renovations**, a local home remodeling/contractor business.
- Goal: showcase services/projects/team and convert visitors into quote requests.
- Audience: local homeowners planning kitchen, bathroom, exterior, or whole-home renovations.

## Brand personality & voice

- Trust-focused trades brand; trust cues (ratings, years in business, license/warranty badges, testimonials) remain important.
- Voice now blends professional/trustworthy with a sleek, futuristic, high-tech visual presentation.

## Visual design & UX direction

- Theme: dark obsidian / deep space navy base with glowing electric cyan and warm amber neon accents; sharper tech-style headline font.
- Glassmorphism throughout: translucent dark surfaces, backdrop blur, subtle glowing borders (borders light up cyan on hover) on service/gallery/team/testimonial cards, project modal, and quote form panel.
- 3D perspective tilt hover effect on cards and buttons — surfaces angle toward cursor with a pointer-following light sheen and smooth elevation shadows.
- Hero: animated glowing perspective grid floor, faint ceiling grid, floating 3D architectural wireframe panels, pulsing cyan/amber glow orbs.
- Scroll-reveal animations on section headings and cards (fade/rise with stagger) down the page.
- Reduced-motion preference disables all animations.
- Retained: real photography, sticky nav solid-on-scroll, mobile hamburger, "Get a Free Quote" CTA in nav + hero, 4-service grid, gallery filter tabs (All / Kitchens / Bathrooms / Exterior) with detail modals (backdrop/Escape close), 3-person team, star-rated testimonials, contact footer, fully responsive.

## Decisions, constraints & rationale

- Quote form persists to **Supabase** (quote requests: name, phone, email, project type, budget, details); visitors submit but never read submissions.
- Tilt/reveal effects implemented as reusable components to keep restyle non-breaking; all sections, content, and interactivity preserved.
- Contact details (phone, email, address) remain placeholders awaiting real business info.
- Built per framework/template conventions (Vite + React, Tailwind, lucide-react icons, `@/` alias — see `.bolt/prompt`).

## Open questions & assumptions

- Real contact details still need to be supplied.
- Single-page layout assumed sufficient (no separate service/project pages requested).
- Testimonial and project data assumed illustrative placeholders pending real content.
- Performance impact of hero animations/tilt on low-end devices not yet verified beyond reduced-motion support.