# Hush: landing page

A React (Vite) landing page for an Android app that blocks distracting apps and helps students focus on study.

## Run it

You need [Node.js](https://nodejs.org) 18 or newer.

```powershell
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

To make a production build in `dist/`:

```powershell
npm run build
```

`dist/` is a static site, so you can deploy it to Netlify, Vercel, GitHub Pages or Firebase Hosting.

## Make it yours

All the text and links are in `src/content.js`:

- `APP.name`: your app's name (it's used everywhere)
- `APP.playStoreUrl`: your Play Store listing link
- `APP.privacyUrl`: Google Play requires a privacy policy for apps that use Usage Access
- `FEATURES`, `STEPS`, `FAQS`: change these to describe what your app actually does

Colors and fonts are CSS variables at the top of `src/styles.css`.

Before launch, replace the stand-in "Get it on Google Play" button in
`src/components/PlayBadge.jsx` with Google's official badge:
https://play.google.com/intl/en_us/badges/

## Sections

| Component | What it shows |
| --- | --- |
| `Navbar` | Sticky nav with a mobile menu |
| `Hero` | Headline, Play Store button, and a phone mockup with a working focus timer |
| `UseCases` | "Made for" chips |
| `ScreenTimeCalculator` | Slider that turns daily screen time into yearly hours |
| `Features` | Six feature cards |
| `HowItWorks` | Three steps |
| `FAQ` | Accordion |
| `CTA` | Closing download call to action |
| `Footer` | Privacy, terms and contact links |
