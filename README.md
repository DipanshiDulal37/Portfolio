# DipanshiOS — AI Engineer Portfolio

A world-class, premium portfolio website styled as an AI Operating System interface.  
Built with React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, and GSAP.

---

## ✨ Features

- **Loading Screen** — Animated boot sequence with progress bar
- **Hero Section** — Typing animation, aurora background, animated orb, floating particles
- **About** — Professional bio with animated vertical timeline
- **Skills** — Categorized glass cards with animated progress bars
- **Projects** — Mission Logs with detailed case study modals
- **Experience** — Interactive timeline
- **Internship** — Detailed Skilzix experience card
- **GitHub** — Live data from GitHub API (stats, repos, languages)
- **Contact** — Glass form with copy-to-clipboard contact cards
- **AI Assistant** — Floating chatbot with predefined knowledge base
- **Cursor Glow** — Subtle mouse-following radial gradient
- **Scroll Progress** — Thin gradient bar at top of viewport
- **Back to Top** — Floating button with smooth scroll
- **Lazy Loading** — Below-the-fold sections loaded on demand
- **SEO** — Full meta tags, Open Graph, Twitter Cards
- **Responsive** — Mobile-first, works on all devices
- **Accessible** — WCAG compliant, keyboard navigable

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🛠 Tech Stack

| Category     | Technology                            |
| ------------ | ------------------------------------- |
| Framework    | React 19                              |
| Build Tool   | Vite                                  |
| Language     | TypeScript                            |
| Styling      | Tailwind CSS v4                       |
| Animations   | Framer Motion, GSAP                   |
| Icons        | Lucide React, React Icons             |
| Deployment   | Vercel                                |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── effects/         # CursorGlow, FloatingParticles, Aurora, Grid
│   ├── features/        # LoadingScreen, AIAssistant
│   ├── layout/          # Navbar, Footer, ScrollProgress, BackToTop
│   ├── sections/        # Hero, About, Skills, Projects, Experience, etc.
│   └── ui/              # GlassCard, Button, SectionTitle, AnimatedCounter
├── data/                # Portfolio content & AI knowledge base
├── hooks/               # Custom React hooks
├── types/               # TypeScript interfaces
└── index.css            # Global styles & Tailwind config
```

---

## 🌐 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in [vercel.com](https://vercel.com)
3. Framework: Vite
4. Deploy ✓

The `vercel.json` is already configured for SPA routing.

---

## 📋 Customization

- **Content**: Edit `src/data/portfolio.ts`
- **AI Assistant**: Edit `src/data/assistantKnowledge.ts`
- **Colors**: Modify Tailwind classes (primary: blue-500, secondary: violet-500, accent: cyan-500)
- **Resume**: Place your PDF at `public/resume.pdf`

---

## 📄 License

MIT — Built for Dipanshi Dulal
