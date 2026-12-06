# Khizar Ahmed — Personal Portfolio

A responsive, high-contrast personal portfolio built with clean HTML, CSS, and vanilla JavaScript — ready for instant static deployment on **Vercel**.

## Structure

- `index.html` — Semantic layout with floating navigation, Skills, Interactive Projects Showcase, Creative Media & Samples gallery, Work Experience / Education / Certifications, Contact section, and interactive modals.
- `styles.css` — Obsidian Noir dark theme + Warm Ivory light theme (`[data-theme="light"]`), responsive bento grids, spotlight cards, and media lightbox styling.
- `data/portfolio.js` — Single source of truth for profile info, 7 CV skill areas, projects, creative samples, work experience, education, certifications, and social links.
- `app.js` — Dynamic rendering, category filters, live project iframe previewer, poster & video lightbox player, theme toggle, copy-email toast, and scroll spy.
- `vercel.json` — Production cache headers and security headers.

## Adding Your Posters & Edited/AI Videos

1. Put your poster images (`.jpg`, `.png`, `.webp`) and video files (`.mp4`, `.webm`) inside `assets/samples/`.
2. Open `data/portfolio.js` and edit `creativeSamples.items`:
   - For a **poster**: set `type: "poster"`, `thumbnail: "./assets/samples/your-poster.jpg"`, and `mediaUrl: "./assets/samples/your-poster.jpg"`.
   - For a **video**: set `type: "video"`, `thumbnail: "./assets/samples/your-thumb.jpg"`, and set `mediaUrl` to either `"./assets/samples/your-video.mp4"` or a YouTube / Vimeo / Google Drive share URL.

## Deploying to Vercel

```bash
npx vercel
```
Or push this folder to GitHub and import the repository at [vercel.com/new](https://vercel.com/new) (Framework Preset: **Other**, no build command required).
