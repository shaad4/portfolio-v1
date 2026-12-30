# Mohammed Shaad N · Portfolio

[shaadn.in](https://www.shaadn.in/) showcases my full-stack and AI engineering work. The homepage pairs a Kerala backwaters illustration with a gallery of projects. Each featured project has a shareable page covering what I built and the choices behind it.

| Project | Focus |
| --- | --- |
| [Relay](https://relay.shaadn.in) | Visual workflow editor, AI generation and human approval |
| [Groven](https://groven.in) | Multi-tenant client portals and billing |
| HireD | Driver and trip management APIs, documentation and team delivery |

## Local development

Use Node.js 22 or 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The site uses the Next.js App Router, React, TypeScript, Tailwind CSS, CSS Modules and locally hosted Inter. No credentials are required to render the portfolio. The existing contact and GitHub activity API routes are independent of the homepage.

## Editing the portfolio

- Edit profile links, availability, project notes and the archive in [portfolioData.ts](src/data/portfolioData.ts).
- Keep the résumé at [its existing URL](public/Mohammed_Shaad_N_Resume.pdf) to preserve links.
- Update [ProjectVisual](src/components/ui/ProjectVisual.tsx) for new cover artwork. Relay uses an illustrative workflow, Groven uses a crop of its dashboard banner, and HireD uses a route illustration.
- The detail pages under `/work/[slug]` are generated at build time from the featured projects.

## Before publishing

Run `npm run lint`, `npm run build` and `npm start`. Check the homepage and all three project links on desktop and mobile. Tab through the skip link, project links, contact actions and theme switch. Verify that the PDF opens and that each project page returns to its card.
