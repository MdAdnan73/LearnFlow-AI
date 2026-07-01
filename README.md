# LearnFlow AI

LearnFlow AI is a production-ready React learning management system prototype with adaptive course discovery, a lesson player, AI-assisted study tools, persistent progress, dark mode, and accessibility controls.

## Tech Stack

- React, TypeScript, Vite
- TailwindCSS
- React Router
- Framer Motion
- Lucide React
- shadcn/ui-inspired local primitives
- React Hook Form and Zod

## Features

- Landing page with hero, features, popular courses, learning statistics, testimonials, and CTA
- Dashboard with continue learning, daily goal, streak, recommendations, weekly progress, achievements, and activity
- Course catalog with search, category filters, course cards, and wishlist persistence
- Course details with overview, instructor, curriculum, ratings, reviews, and continue learning
- Lesson player with YouTube embeds, curriculum, transcript, resources, notes, bookmarks, progress, previous/next lesson, and focus mode
- Profile with statistics, completed courses, achievements, and certificates
- Settings for theme, accessibility, and notifications
- Mock AI UI for tutor, summaries, quiz generation, flashcards, learning paths, and concept explanation

## Accessibility

The app uses semantic HTML, keyboard-friendly controls, visible focus rings, aria labels, contrast-aware colors, responsive layouts, reduced motion support, and a dedicated accessibility panel with high contrast, large text, reduced motion, dyslexia-friendly mode, and keyboard shortcuts.

## Folder Structure

```text
src/
  components/       Reusable layout, UI, cards, AI, and accessibility components
  context/          Theme, accessibility, progress, and wishlist state
  data/             Local mock data
  lib/              Utility helpers
  pages/            Route-level screens
  types.ts          Shared TypeScript models
```

## How to Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy on Vercel

Import the repository in Vercel and use the default Vite settings:

- Build command: `npm run build`
- Output directory: `dist`

The included `vercel.json` rewrites all routes to `index.html` for React Router support.
