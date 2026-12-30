# Fitness Club — Exercise Explorer

A modern, fully responsive fitness exercise explorer inspired by `@JavaScript Mastery`, modernized to **Vite + React 19 + React Router v7 + Tailwind CSS v4**.

## Features

- **Browse & filter exercises** by body part (`all`, chest, back, legs, arms, shoulders, etc.)
- **Search exercises** by name, target muscle, equipment, or body part (supports pressing **Enter**)
- **Exercise detail pages** with animated GIF demos, target muscle & equipment info, related YouTube workout videos, and similar exercises
- **Fully responsive UI** built with Tailwind CSS v4 across mobile, tablet, laptop, and desktop viewports
- **Resilient API layer** with error handling, explicit pagination limits, `AbortController` cancellation, and in-memory request caching

## Tech Stack

- **Build Tool:** Vite 8 (`@vitejs/plugin-react`)
- **UI & Routing:** React 19, React Router v7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react`
- **Testing & Linting:** Vitest, ESLint (flat config)
- **APIs:** RapidAPI ExerciseDB & YouTube Search and Download

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Create `.env.local` in the project root and add your RapidAPI key:
   ```bash
   VITE_RAPID_API_KEY=your_rapidapi_key_here
   ```
   > Subscribe to **ExerciseDB** and **YouTube Search and Download** on RapidAPI.

3. **Run the development server:**
   ```bash
   npm run dev
   ```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across `src/` |
| `npm test` | Run Vitest unit tests |
