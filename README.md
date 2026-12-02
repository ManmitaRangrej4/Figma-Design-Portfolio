# UI Playground

React + Vite + Tailwind CSS + Framer Motion portfolio for your Figma experiments.

## Run locally
1. Install Node.js 18+ from nodejs.org
2. In this folder:
   ```bash
   npm install
   npm run dev
   ```
3. Open the address it prints (usually http://localhost:5173).

## UI experiment screenshots
The six supplied screenshots are stored as lossless WebP files in upload order. Their section assignment and order are defined by the `media` arrays in `src/data/content.js`:

```
01  src/assets/experiments/iconography/icon-loading-states.webp
02  src/assets/experiments/buttons/button-variations.webp
03  src/assets/experiments/gradients/gradient-backgrounds.webp
04  src/assets/experiments/typography/typography-motion.webp
05  src/assets/experiments/gradients/gradient-cards.webp
06  src/assets/experiments/progress/progress-indicators.webp
```
- These are presented in five sections: Sections 01–04 each show one large image; Section 05 shows images 05 and 06 side by side on desktop and stacked on narrow screens. Images open in the lightbox and preserve their proportions.
- Additional supported media formats include PNG, JPG, GIF, SVG, MP4 and WebM.

## VidyaSetu screenshots
The supplied project screenshots are stored in `src/assets/vidyasetu/` in serial order:

```
student-dashboard.png
loan-application.png
loan-eligibility.png
document-management.png
```

The gallery preserves the complete screenshot inside a landscape frame using `object-fit: contain`. Replace a file only with an updated original screenshot using the same name.

## Add an experiment
Add media to `src/assets/experiments/<category>/`, then add its filename, title and short `learned` explanation to `experiments` in `src/data/content.js`.

## Edit text and your Figma link
Most portfolio copy and the Figma URL live in `src/data/content.js`. The footer's “Figma Link” button opens the configured design file.

## Deploy (free public URL)
Push the project to GitHub first (`git init`, commit, create a repo, push).

**Vercel:** vercel.com -> Add New -> Project -> import the repo. Vercel detects Vite; click Deploy. Your site goes live at `https://<name>.vercel.app`.

**Netlify:** app.netlify.com -> Add new site -> Import from Git -> pick the repo. Build command `npm run build`, publish directory `dist`. Deploy.

No Git? Run `npm run build`, then drag the `dist` folder onto app.netlify.com/drop.
