# Nanthish S

Cyber Security student and full-stack developer at Nandha Engineering College, Erode.

![Portfolio home on a desktop](docs/desktop.webp)

[Mobile preview](docs/mobile.webp) · [LinkedIn](https://www.linkedin.com/in/nanthish-s/) · [GitHub](https://github.com/nanthishvaran17) · [Résumé](public/resume.pdf)

## Explore

- The home page introduces my work on Nandha LeetCode Tracker, career guidance and electronic waste reuse.
- The career advisor case study lives at `/projects/career-advisory`. Browse and filter articles at `/blog`.
- Open Skills for the interactive terminal, or press Ctrl+K or ⌘K on the home page for quick navigation.
- First-time visitors see a short greeting and an animated SVG. Reduced motion preferences are respected. No account is required.

## Interactive project preview

![Sample tracker dashboard](docs/tracker.webp)

[Mobile dark mode](docs/tracker-mobile.webp) · Choose a week and switch between attendance and problem counts. All three examples use fictional data. Pending checks remain separate from absences.

The contact section shows local times for India, Dubai, New York and San Francisco. Visitors can copy the email address or open the portfolio FAQ.

## Design

| Role | Light | Dark |
| --- | --- | --- |
| Primary links | #005CCA | #80BDFF |
| Secondary accents | #5741BB | #C4AEFF |
| Canvas | #F5F6FA | #0C1019 |
| Surface | #FFFFFF | #171E2B |
| Body text | #101727 | #F6F8FF |
| Supporting text | #505D72 | #B6C1D4 |

The interface follows the device appearance until a visitor selects a theme. The browser stores that preference and a first-visit flag locally. The blue action button uses #0064DB with white lettering in both modes.

## Development

Use Node.js with npm. Run `npm ci`, then `npm run dev` and visit [localhost](http://localhost:3000). For production, run `npm run build` followed by `npm start`.

Edit profile and featured work in `src/app/page.tsx`, skills and articles in `src/data/portfolioData.ts`, and colour variables in `src/app/globals.css`. Replace `public/resume.pdf` when updating the downloadable résumé.

The repository list requests public GitHub data and falls back to a profile link. The FAQ uses local keyword matching. Contact submissions go to FormSubmit and require an activated recipient address.
