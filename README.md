# React Native Mastery

Enterprise-grade React Native training — from JavaScript fundamentals to shipping production apps.

**13 modules · 66+ topics · 5 capstone projects · interactive labs and quizzes.**

Live at: <https://sitharaj88.github.io/react-native-mastery>

## What's inside

- **13-module curriculum** covering JS/TS, React, RN Core, Navigation, State, Networking, Firebase, Animations, Native Modules, Testing, Performance, Deployment, and Advanced topics.
- **5 capstone projects** with step-by-step build guides: Chat, E-Commerce, Fitness Tracker, Travel Companion, Streaming App.
- **Interactive learning scaffolding** on every doc: learning objectives, prerequisites, knowledge-check quizzes, hands-on labs, and a progress dashboard (localStorage-backed).
- **25-term glossary** with category filtering and search.
- **Mermaid diagrams**, design-token theming, light/dark mode.

## Tech stack

- [Docusaurus 3.10](https://docusaurus.io/) · MDX 3 · React 19 · TypeScript
- `@docusaurus/theme-mermaid` for inline architecture diagrams
- `@easyops-cn/docusaurus-search-local` for client-side search
- Custom component library under `src/components/Doc/`

## Local development

```bash
npm install
npm run start
```

Opens at <http://localhost:3000/react-native-mastery/>. Hot-reloads on save.

## Build

```bash
npm run build
```

Outputs static site to `build/`. Preview with `npm run serve`.

## Deploy

This repo deploys to GitHub Pages via the `gh-pages` branch.

```bash
GIT_USER=<your-github-username> npm run deploy
```

## Repo layout

```
docs/                  # 53 curriculum + reference MDX files
src/
  components/Doc/      # Learning scaffolding components
  components/Capstone/ # Capstone page layout
  pages/               # Homepage, capstones, progress, glossary
  theme/               # Custom 404 page
  css/custom.css       # Design tokens + component styles
static/img/            # Logo, favicon, social card
sidebars.ts            # Curriculum sidebar config
docusaurus.config.ts   # Site config
```

## Contributing

PRs welcome. Every doc has an "Edit this page" link at the bottom that jumps straight to the file on GitHub.

## License

MIT — see [LICENSE](LICENSE) if present, otherwise all rights reserved.

---

Training by [Sitharaj Seenivasan](https://www.sitharaj.in) — Full Stack & Senior Software Engineer.
