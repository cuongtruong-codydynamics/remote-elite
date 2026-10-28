# Remote Elite

Marketing landing page for **Remote Elite** — a remote control platform for medical imaging (MRI / CT). Healthcare organizations can run remote scanning and remote support with their own staff or Elite Stars from the marketplace.

## Getting started

```bash
npm install
npm run dev
```

Open the local URL from the terminal (usually `http://localhost:5173`).

## Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start Vite dev server              |
| `npm run build`   | Typecheck + production build       |
| `npm run preview` | Preview the production build       |
| `npm run lint`    | Run Oxlint                         |

## Stack

- React 19 + TypeScript
- Vite 8
- Framer Motion
- Custom CSS design system (Sora + IBM Plex Sans)

## Site sections

1. **Hero** — brand, value prop, MRI visual
2. **About** — Remote Scanning & Remote Support
3. **Platform** — digitize the MRI acquisition workflow
4. **Membership** — participation options
5. **Why Remote Elite** — patient care, productivity, training, retention
6. **What sets us apart** — vendor-neutral, security, EliteCover, etc.
7. **How it works** — connect → plan → scan
8. **Book a demo** — contact / demo request form (`#demo`)
9. **FAQ** — security, technical, legal, process

## Project structure

```
public/           # logos, favicon, MRI imagery
src/
  components/     # page sections
  App.tsx         # section composition
  App.css         # section styles
  index.css       # design tokens & base UI
```

## Notes

- All “Book a demo” CTAs scroll to `#demo`.
- The demo form is client-side only (success state after submit); wire it to a backend or Formspree when ready.
- Brand assets live in `public/` (`logo.png`, `logo-header.png`, `favicon.png`).
