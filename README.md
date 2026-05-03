# Homen Warghane — Portfolio

A futuristic, 3D personal portfolio website built with **React**, **Three.js**, **Framer Motion**, and **Tailwind CSS**.

## 🚀 Live Demo

> Deploy to Vercel / Netlify and add your URL here.

## ✨ Features

- Fullscreen Three.js particle field with interactive 3D elements
- Animated typing effect (react-type-animation)
- Glassmorphism + Neumorphism hybrid card design
- Smooth scroll-triggered animations (Framer Motion)
- Custom neon cursor with lerp smoothing
- Dark / Light mode toggle
- Fully responsive — mobile, tablet, desktop
- Code-split build for fast initial load

## 🛠 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Framework  | React 19 + Vite 8                   |
| 3D         | Three.js · @react-three/fiber · drei |
| Animation  | Framer Motion                       |
| Styling    | Tailwind CSS v4                     |
| Fonts      | Orbitron · Rajdhani · Inter         |

## 📦 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── CustomCursor.jsx   # Neon cursor
│   ├── Navbar.jsx         # Fixed glassmorphism nav
│   ├── HeroCanvas.jsx     # Three.js 3D scene
│   ├── Hero.jsx           # Landing section
│   ├── About.jsx          # Bio + skill bars
│   ├── Skills.jsx         # Tech stack grid
│   ├── Projects.jsx       # Project cards
│   ├── Experience.jsx     # Timeline
│   ├── Contact.jsx        # Contact form
│   └── Footer.jsx
├── data/
│   └── portfolio.js       # ← Edit your info here
└── index.css
```

## ✏️ Personalisation

All content is centralised in **`src/data/portfolio.js`** — update your name, projects, experience, and social links there.

---

© 2025 Homen Warghane
