# Aryan Rao Neelagiri — Portfolio (React + Vite + Tailwind)

A modern, responsive, hosting‑ready portfolio built with React (Vite), Tailwind, Framer Motion, and React Router.

## 🚀 Quickstart

**Prerequisites**: Node.js LTS (>= 18).

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 🧱 Build for production

```bash
npm run build
npm run preview
```

The optimized site is in `dist/`.

## ☁️ Deploy (pick one)

### Vercel
1) Push this project to a GitHub repo.
2) Import the repo on vercel.com → Framework preset: **Vite** (no extra config).
3) Deploy. (Build command: `npm run build`, Output: `dist`)

### Netlify
1) Drag‑and‑drop the `dist/` folder on app.netlify.com, **or**
2) Connect your repo. Build command: `npm run build` • Publish directory: `dist`

### GitHub Pages (static)
1) Add `base` to `vite.config.js` if deploying to `username.github.io/repo`:
   ```js
   export default defineConfig({ plugins:[react()], base:'/repo/' })
   ```
2) Build and publish the `dist/` folder to the `gh-pages` branch (use the `gh-pages` npm package or GitHub Actions).

## 🛠 Customize content
Edit `src/data/profile.js`:
- Update `github` with your actual URL (search for `TODO`).
- Tweak bio, projects, and skills arrays.

## 🧩 Tech
- React 18 with Vite
- Tailwind CSS 3
- React Router 6
- Framer Motion (subtle animations)
- lucide-react (icons)

## ♿ Accessibility & UX
- High‑contrast palette, large click targets, keyboard‑friendly controls.
- Semantic HTML with labels and ARIA hints where needed.
