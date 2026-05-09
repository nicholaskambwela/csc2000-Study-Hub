# CSC 2000 Study Hub ☕

An interactive web app to help students master Java Programming through past paper practice. Built for the CSC 2000 course at the University of Zambia.

## Features

- **8 Java Topics** — Primitive Java, Conditionals & Loops, Arrays, OOP, Inheritance & Polymorphism, Interfaces, Exception Handling, Threads & Multithreading
- **92 Quiz Questions** — Each with explanations and past paper source citations (CSC 2000 exams 2014–2016)
- **58 Flashcards** — Flip-to-reveal study cards with keyboard shortcuts
- **Code Trace Stepper** — Walk through Java code line by line
- **SVG Diagrams** — Visual concept illustrations (loop flow, array memory layout, class vs object, inheritance trees, etc.)
- **Dark Theme** — Navy background with cyan, purple, emerald, and amber accents
- **Keyboard Shortcuts** — Press 1–4 for quiz answers, Enter for next question

## Quick Start (Local)

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production (static export)
npm run build

# Serve the static build locally
npx serve out
```

## Deploy to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new) and create a new repository
2. Name it something like `csc2000-study-hub`
3. **Do NOT** initialize with a README (you already have one)

### Step 2: Push Your Code

```bash
git init
git add .
git commit -m "Initial commit - CSC 2000 Study Hub"
git remote add origin https://github.com/YOUR_USERNAME/csc2000-study-hub.git
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repo on GitHub → **Settings** → **Pages**
2. Under "Source", select **GitHub Actions**
3. The included `.github/workflows/deploy.yml` will automatically build and deploy

### Step 4: Configure basePath (IMPORTANT)

If your site is at `https://USERNAME.github.io/csc2000-study-hub/` (not a custom domain), you need to uncomment the `basePath` and `assetPrefix` lines in `next.config.ts`:

```ts
// Change this:
// basePath: "/csc2000-study-hub",
// assetPrefix: "/csc2000-study-hub/",

// To this:
basePath: "/csc2000-study-hub",
assetPrefix: "/csc2000-study-hub/",
```

Replace `csc2000-study-hub` with your actual repository name. Then commit and push.

> **If using a custom domain** (e.g., `study.yourdomain.com`), you do NOT need basePath — leave it commented out. Add a `CNAME` file in the `public/` folder with your domain.

### Step 5: Visit Your Site

After the GitHub Actions workflow completes (takes ~2 minutes), your site will be live at:

```
https://YOUR_USERNAME.github.io/csc2000-study-hub/
```

## Tech Stack

- **Next.js 16** — React framework with static export
- **TypeScript** — Type-safe development
- **Tailwind CSS 4** — Utility-first styling
- **shadcn/ui** — Accessible UI components
- **Google Fonts** — JetBrains Mono + Space Grotesk

## Project Structure

```
src/
├── app/
│   ├── page.tsx        # Main app (landing page + topic views)
│   ├── layout.tsx      # Root layout with fonts & metadata
│   ├── globals.css     # Global styles & Tailwind
│   ├── data.ts         # Topic data definitions
│   └── diagrams.tsx    # SVG diagram components
├── components/ui/      # shadcn/ui components
├── hooks/              # Custom React hooks
└── lib/                # Utility functions
```

## Adding New Topics

Edit `src/app/data.ts` (or the topics array in `page.tsx`) to add new topics. Each topic needs:

- `id`, `title`, `icon`, `color`, `description`
- `concepts` — Array of concept sections with explanations & code
- `quiz` — Array of 10+ quiz questions with answers, explanations, and `source`
- `flashcards` — Array of front/back flashcard pairs
- `codeTraces` — (Optional) Step-by-step code walkthroughs
- `visual` — (Optional) Diagram component key

## License

MIT — Free to use, modify, and share for educational purposes.
