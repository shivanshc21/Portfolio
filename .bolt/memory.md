# Project memory

## Product intent & audience

- Single-page developer portfolio (Vite + React + Tailwind), fully resume-driven rather than placeholder content.
- Audience: recruiters, hiring managers, and peers evaluating the owner's engineering profile.
- Core content sourced from the owner's resume:
  - Internship experience at Rimo.
  - Education at IIIT Jabalpur.
  - Projects: AgentFlow, PingUp, VideoTube.
  - Coding profiles/ratings, achievements.
  - Leadership role in Jagrati (student social initiative).

## Brand personality & voice

- Professional, credible, systems-focused engineer persona — real work and measurable milestones over hype.
- Editorial, polished tone; first-person/portfolio voice without exaggerated marketing copy.
- Owner prefers to be labeled simply "Software engineer" (not "full stack") in the hero.

## Visual design & UX direction

- Prior site used a dark neon theme with placeholder projects; replaced with a cleaner editorial portfolio style.
- Responsive layout, improved navigation, subtle animations, clearly delineated sections (experience, projects, skills, coding profiles, achievements, leadership).
- Hero title reads "Software engineer"; availability line states openness to both onsite and remote opportunities.
- Lucide icons only (per project conventions); an unsupported icon was swapped to `Briefcase` — verify icon names exist in lucide-react before use.

## Decisions, constraints & rationale

- All site data is resume-mapped in the project's data structure; future content updates should flow through that data, not hardcoded sections.
- Removed non-functional elements: placeholder projects, fake resume/download actions, and the non-functional contact form (don't reintroduce forms that don't work).
- Kept stack minimal: JSX, Tailwind, React hooks, lucide-react; avoid adding UI/icon packages unless necessary.
- Page `<title>` and meta description updated to match the resume/persona.
- Quality gate before handoff: type check, lint, and production build all pass — rerun these after content/design changes.

## Open questions & assumptions

- Contact: since the form was removed, assume visitors reach out via resume-linked profiles (email/GitHub/LinkedIn links may need verification).
- No real backend assumed; portfolio is fully static.
- Resume is the single source of truth — if it changes, the site's data files must be updated in step.
- Job search scope is broad (onsite + remote); confirm no location restrictions need stating.