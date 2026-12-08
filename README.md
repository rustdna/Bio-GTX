# Biotech GTX

**Biotech GTX** is an interactive curriculum tracker and resource matrix for the **Sister Nivedita University (SNU) B.Sc. Biotechnology** syllabus across all 8 semesters (`MC-1`–`MC-22`, `NM-1`, `NM-6`, and `ME` tracks).

## Features

- **1,083 Granular Checkpoints**: Every unit header, numbered topic, subtopic, and lab practical has an interactive checkbox that feeds directly into course, semester, credit, and overall mastery meters.
- **Always-Visible Curriculum**: Recommended textbooks, unit core references, topics, and subtopics are always expanded with direct Lecture, Article, and PDF links.
- **Local Persistence + Cross-Device Sync**: Saves automatically in `localStorage`, supports JSON backup/restore, and optionally syncs via Firebase Authentication & Firestore.

## Deploying to GitHub Pages

1. Push this repository to GitHub (on `main` or `master`).
2. Open **Settings → Pages** in your GitHub repository and set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow will automatically build `./dist` with relative asset paths and publish it to GitHub Pages.

> **Optional Google Sync on GitHub Pages**: To use Firebase Google Sign-In on your `*.github.io` URL, add `rustdna.github.io` (or your custom domain) under **Firebase Console → Authentication → Settings → Authorized domains**. Local saving and JSON backups work immediately without this step.

## Deploying to Netlify

1. Connect your GitHub repository in **Netlify → Add new site → Import an existing project** (Netlify automatically reads `netlify.toml`, builds with `npm run build`, and publishes `dist`).
2. Or deploy manually: run `npm run build` locally and drag-and-drop the `dist/` folder onto [Netlify Drop](https://app.netlify.com/drop) (`_redirects` is included in `dist/`).
3. *(Optional)* To use Firebase Google Sign-In on Netlify, add `<your-site>.netlify.app` under **Firebase Console → Authentication → Settings → Authorized domains**.

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Copyright

Copyright © 2026 **Mohnish Senapati** ([@rustdna](https://github.com/rustdna)) — Licensed under the [MIT License](./LICENSE).
