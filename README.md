# GlowGuide — Skincare Helper Website

A personalized skincare assistant built with React + Vite. Helps users discover their skin type, find a custom routine, browse product picks at both drugstore and luxury price points, and decode what their breakouts mean.

## ✨ Features

- **7-question skin quiz** with weighted scoring across 6 skin types (Oily, Dry, Normal, Combination, Acne-Prone, Mature/Aging)
- **Personalized results page** with skin type description, characteristics, ingredients to use & avoid, and a step-by-step routine
- **Budget vs Luxury product picks** — real products at both ends, with links to shop
- **Tips & habits page** — full ingredient guide, layering order, 9 glow habits
- **Interactive face map** — click any zone to learn what's causing breakouts there
- **Custom color palette** — uses only your Bubblegum / Marigold / Brown Sugar / Malachite / Lagoon colors

## 🎨 Color Palette

```
Bubblegum   #F66483
Marigold    #C877BF
Brown Sugar #A6480A
Malachite   #15484C
Lagoon      #30B8B2
```

All defined as CSS variables in `src/styles/global.css`.

## 🚀 Getting Started (Mac + VS Code)

### 1. Install Node.js
If you don't have it: download from [nodejs.org](https://nodejs.org/) (LTS version).

Verify in your Mac terminal:
```bash
node --version   # should print v18+ or v20+
npm --version
```

### 2. Open the project in VS Code
```bash
cd skincare-helper
code .
```

### 3. Install dependencies
Open the integrated terminal in VS Code (`Ctrl + ~`) and run:
```bash
npm install
```

### 4. Start the dev server
```bash
npm run dev
```

The site opens automatically at **http://localhost:3000**.

### 5. Build for production (optional, when you're ready to deploy)
```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
skincare-helper/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Routes + state
    ├── components/
    │   ├── Navbar.jsx
    │   └── Footer.jsx
    ├── pages/
    │   ├── Home.jsx        # Landing page
    │   ├── Quiz.jsx        # 7-question quiz
    │   ├── Results.jsx     # Skin type results + products
    │   ├── Tips.jsx        # Ingredients + habits
    │   └── Breakouts.jsx   # Face map + causes
    ├── data/
    │   └── skincareData.js # All skin types, products, ingredients, tips
    └── styles/
        ├── global.css      # Colors, fonts, shared styles
        ├── Navbar.css
        ├── Footer.css
        ├── Home.css
        ├── Quiz.css
        ├── Results.css
        ├── Tips.css
        └── Breakouts.css
```

## 🧠 Customizing Content

All content lives in **`src/data/skincareData.js`**. To add products, edit ingredients, or tweak the quiz:

- `SKIN_TYPES` — the 6 skin profiles
- `PRODUCTS` — budget and luxury picks for each type
- `QUIZ_QUESTIONS` — quiz questions and their scoring weights
- `INGREDIENTS` — what each ingredient does and when to use it
- `ROUTINE_STEPS` — the 7-step layering guide
- `BREAKOUT_ZONES` — what each face zone means
- `GLOW_HABITS` — the 9 daily habits

## 🎨 Editing Colors

Only edit the variables at the top of `src/styles/global.css`. Every component pulls from those — change one variable and the whole site updates.

## 💡 VS Code Tips

Useful extensions for this stack:
- **ES7+ React/Redux/React-Native snippets** — type `rfc` to scaffold a component
- **Prettier** — auto-format on save
- **Auto Rename Tag** — keeps JSX tags in sync
- **Live Server / Vite preview is already running on port 3000**

## ⚠ Disclaimer

This site is for educational purposes. For persistent skin concerns, see a licensed dermatologist.
