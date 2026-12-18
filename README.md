# Jawad Siddique — Personal Website

Source for https://jawadcuet12.github.io. Built with Next.js (React, Node.js) as a fully static export, deployed to GitHub Pages.

## Run locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000 with live reload
npm run build    # writes the static site to ./out
```

## Update the site

- `lib/content.js` holds the headline figures, jobs, publications, projects, education, skills and certifications.
- `app/page.js` holds the page layout and the hero, AgentGuard, About and contact copy.
- `components/HeroVideo.js` is the deer-detection video and its pause button.
- `theme/sand.ts` holds the colours, fonts and component looks. Run `npm run theme` after editing it.
- `app/globals.css` holds page layout only.
- The page is built from [Astryx](https://github.com/meta/astryx) components. The line figures are [Hairline](https://hairline.lucasmarkes.com); each job and project names its figure in `lib/content.js`.
- `.mcp.json` connects Claude Code to the Astryx MCP server.
- Images, the video and the résumé PDF live in `public/assets/`. A phone-free CV is included; the original CV (with phone number) is intentionally ignored by Git.

## Publish

Push to `main`. The GitHub Actions workflow in `.github/workflows/pages.yml` installs dependencies, runs `npm run build` and deploys `./out` to Pages.
