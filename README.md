# Thomas Johnson — Portfolio

Personal portfolio site for Thomas Johnson, a Software Engineering student at San Jose State University (class of 2028).

**Live site:** https://portfolio-rouge-sigma-75.vercel.app

## Sections

- **Hero:** name, full-screen San Francisco skyline photo with the name over it (an "x-ray lens" follows the mouse and hollows out the letters so the city shows through; on touch screens or when idle it sweeps across on its own, see `src/hooks/useXray.ts`) (Alexey Komarov, CC BY-SA 4.0, via Wikimedia Commons; credited in the hero and footer), tagline, internship status, resume and social links, plus a quick-facts strip with live Bay Area time
- **Work:** full-width cards with an animated system diagram for projects that have a `pipeline`, then a two-column grid of project cards with screenshots
- **Experience:** roles from my resume, with SCE highlighted
- **About:** a bento grid with photo, bio, location, languages, education and toolbox
- **Contact:** a contact form (Formspree, with a spam trap) plus GitHub, LinkedIn and resume links

Also: a floating navbar that tracks the current section, a ⌘K / Ctrl+K command menu (the menu on phones), light and dark themes, and reduced-motion support.

## Tech stack

- [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://motion.dev) for animations (respects the reduced-motion setting)
- [Lucide](https://lucide.dev) icons
- Fonts: Archivo (variable width, for the big brutalist headlines) and Geist Mono (Google Fonts)
- [Formspree](https://formspree.io) for the contact form
- Deployed on [Vercel](https://vercel.com). Every push to `main` deploys to production.

## Getting started

```bash
npm install
npm run dev      # start the dev server at http://localhost:5173
npm run build    # type-check and build for production into dist/
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## Project structure

```
public/
  images/          project screenshots and profile photo
  SWE_Resume.pdf   resume linked from the site (replace this file to update it)
  og.png           link preview image (1200×630)
  favicon.svg
src/
  components/      page sections: Navbar, CommandMenu, Hero, Projects, Experience, About, Contact, Footer
  components/ui/   shared pieces: Reveal (scroll animation), SectionHeader, Barcode, brand icons
  data/site.ts     profile, links, experience, education and skills
  data/projects.json  the projects shown on the site
  hooks/           theme, local time and active-section hooks
  types/           shared TypeScript types
index.html         page title, description, link preview tags, and theme setup
src/index.css      color tokens (ink, paper, orange accent) and brutalist building blocks: ruled grids, buttons, tags
tailwind.config.js fonts and Tailwind colors (mapped to the CSS tokens)
```

## Adding or editing a project

Projects live in `src/data/projects.json`. The **first entry is the featured card**, shown full width with a visual beside the text. The rest fill a two-column grid below it.

To change your experience, skills, links or status line, edit `src/data/site.ts`.

```json
{
  "id": 4,
  "title": "Project Name",
  "context": "Solo project",
  "role": "Full-stack developer",
  "status": "In daily use",
  "description": "One or two sentences on what it is.",
  "bullets": ["Short highlight", "Another short highlight"],
  "tech": [
    { "name": "React", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" }
  ],
  "github": "https://github.com/...",
  "live": "https://...",
  "image": "/images/Project_Name.png"
}
```

- `context`, `role`, `status`, `github`, `live` and `image` are optional. A card with no links hides its button row.
- For a project without a screenshot, add `"pipeline": ["Step 1", "Step 2", ...]` to give it a full-width card with an animated flow diagram. Optional: `"pipelineStates": ["Locked", "Unlocked"]` labels the last step before and after it lights up, and `"pipelineCaption"` adds a line under the diagram.
- Put screenshots in `public/images/`. Widescreen (16:9) images fit the cards best.
- Tech icons come from [Devicon](https://devicon.dev). For anything Devicon doesn't have, use [Simple Icons](https://simpleicons.org), e.g. `https://cdn.simpleicons.org/onnx/888888`.

My girlfriend did this!
