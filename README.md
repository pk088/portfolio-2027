# Prajwal Kharat – Portfolio 2027

React + Vite + Tailwind CSS + Framer Motion + Lucide icons. Single page, deployed on GitHub Pages.

## Run locally
```bash
npm install
npm run dev
```

## Deploy to GitHub Pages (exact commands)
Replace `YOUR-REPO-NAME` with the repository you create on GitHub (empty, no README).
```bash
git init
git add .
git commit -m "Portfolio 2027"
git branch -M main
git remote add origin https://github.com/pk088/YOUR-REPO-NAME.git
git push -u origin main

npm install
npm run deploy      # builds and publishes dist/ to the gh-pages branch
```
Then on GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `gh-pages` / `(root)` → Save.**
Your site goes live at `https://pk088.github.io/YOUR-REPO-NAME/` within a minute or two.

No repo name is hard-coded: `vite.config.js` uses `base: './'`, so assets load from any sub-folder.
The site is one page with `#anchors`, so refresh and direct links always work.

## Add your project screenshots
Save images in `src/assets/projects/` named after the project slug, as `.png`, `.jpg` or `.webp`:
`bhoomi`, `arcadia`, `fashion-fabulous`, `dictionary-pro`, `recipe-finder`.
They replace the generated previews automatically (e.g. `src/assets/projects/arcadia.png`).

## Where to edit content
- `src/data/profile.js` – links, skills, experience, timeline, strengths, learning topics
- `src/data/projects.js` – projects, features, tech, live and GitHub links
- `public/Prajwal-Kharat-Resume.docx` – the resume the Download button serves

## Please verify before publishing
- GitHub links are inferred from each live URL (`pk088.github.io/<repo>` → `github.com/pk088/<repo>`).
- Project descriptions use your portfolio text and resume; "problem" lines are short summaries, adjust to your wording.
- Bhoomi tech list is minimal (React.js, JavaScript); add the map library and backend you used.
