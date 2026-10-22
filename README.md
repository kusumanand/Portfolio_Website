# Kusum Anand — Portfolio

React 19 + TypeScript, built with Vite. Output is a static `dist/` folder.

## Commands

```bash
npm install
npm run dev         # local development (http://localhost:5173)
npm run typecheck   # tsc -b
npm run lint        # oxlint
npm run build       # type check + production build to ./dist
npm run preview     # serve ./dist locally
```

`./dist` can be hosted on any static host (Vercel, Netlify, GitHub Pages, S3, ...).
It is a single-page app with no client-side routes, so no rewrite rules are needed.

## Where content lives

All content is typed data in `src/data/`; components only render it.

| File | Content |
|---|---|
| `profile.ts` | Name, contact links, navigation, hero "at a glance", about, education |
| `experience.ts` | Internships (optional `certificateId` links a role to its certificate) |
| `projects.ts` | Projects with `githubUrl`, `liveUrl?`, `featured`, `preview`, case study |
| `skills.ts` | Skill groups, full-stack flow, "explore by focus" groupings |
| `certificates.ts` | Certificates, thumbnails, original PDFs |
| `journey.ts` | Dated timeline entries |

- **Add a project:** add an object to `projects.ts`. Omit `liveUrl` if there is no verified
  deployment and no Live Demo button is rendered.
- **Add a certificate:** put the PDF in `public/assets/`, a full-size preview in
  `public/assets/img/` and a ~480px thumbnail in `public/assets/img/thumb/`, then add an entry
  to `certificates.ts`.
- **Resume:** replace `public/assets/Kusum_Anand_Resume.pdf`.
- **SEO tags, title, JSON-LD:** edit `index.html`.

## Structure

```
index.html         metadata, JSON-LD, no-flash script, font loading
src/main.tsx       entry
src/App.tsx        page composition
src/components     sections, Header, Skills, ProfessionalDevelopment,
                   CertificateViewer (+ context/button), Motion
src/data           typed content
src/styles.css     design system and animations
```

Motion respects `prefers-reduced-motion`; the cursor ring and magnetic buttons only run on
fine pointers.
