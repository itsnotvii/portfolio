# Thomas Johnson — Portfolio

Personal portfolio site for Thomas Johnson, a Software Engineering student at San Jose State University.

## Tech stack

- [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://motion.dev) for animations
- [Formspree](https://formspree.io) for the contact form
- Deployed on [Vercel](https://vercel.com)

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
public/            static files served as-is (images, resume PDF, favicon)
src/components/    page sections: Navbar, Hero, Projects, About, Contact, Footer
src/data/          projects.json — edit this to add or update projects
src/types/         shared TypeScript types
```

## Adding a project

Add an entry to `src/data/projects.json` with a `title`, `description`, `bullets`, a `tech` list (name + icon URL), and optional `github` and `live` links.

My girlfriend did this!
