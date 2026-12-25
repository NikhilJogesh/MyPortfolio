# Nikhil Jogesh — Portfolio

Live portfolio: [nikhiljogesh.vercel.app](https://nikhiljogesh.vercel.app/)

A compact React portfolio for presenting selected software projects, their interfaces, and source code. The site is intentionally static: there is no backend, authentication, analytics, or credential requirement.

## What is included

- Responsive hero, project grid, contact section, and footer.
- Featured AIRDECK mixer with a live demo, plus project cards for Ripple, EDITH, SecureVote, and EcoIntel.
- Local preview images stored under [`public/`](public/).
- Direct links to each project repository, LinkedIn, and email contact.

## Tech stack

React · Vite · Tailwind CSS · Framer Motion · Lucide React

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm ci
npm run dev
```

Create a production build with:

```bash
npm run build
```

No environment variables are required.

## Project structure

```text
src/components/   Page sections and layout components
public/            Project preview images
src/index.css      Global styling and Tailwind layers
```

## Notes

The portfolio links to the repositories rather than claiming hosted demos for projects that are currently local prototypes. Project-specific setup and limitations are documented in each repository.
