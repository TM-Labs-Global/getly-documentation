# Getly Marketing Handbook & Documentation Portal

This interactive online handbook was developed to replace static documentation files with a premium, high-fidelity digital dashboard. It acts as a comprehensive **handover playbook** to immediately onboard new marketers, growth designers, copywriters, and consultants at Getly.

## 🚀 Live Interactivity Features

1. **Sleek Sidebar Navigation & Search Engine**: Glassmorphism navbar with a live-filtering search input to instantly parse 전략 statements, copies, and video scripts.
2. **Color Palette Swatch Copier**: Clicking any brand color card (e.g. Getly Blue, Getly Yellow) instantly copies the Hex code to the clipboard with visual success notifications.
3. **Tone of Voice "Before vs. After" Switcher**: Visual cards highlighting exactly how to write copy for Getly vs. what bureaucratic or fintech phrases to avoid.
4. **Interactive iPhone Lockscreen Simulator**: Animated pixel-perfect iOS mockup that allows you to click on different operational triggers (e.g. Onboarding, KYC Nudges, Monday Rates, App Store drops) to view exactly how push notifications render on screen.
5. **Content Calendar Dashboard**: High-end calendar widget displaying the entire weekly marketing posting schedule, complete with instant channel filters (Push Notification vs Email).
6. **Click-to-Copy Tabbed Email & Scripts Boards**: Clean tab controls segregating the welcome series, reactivation templates, product release updates, and teleprompter scripts. Features single-click "Copy HTML Body" hooks.
7. **Dark / Light Theme Switcher**: Toggle between premium Getly Navy dark mode and elegant light mode. Custom theme states persist inside the browser's `localStorage` on page reload.

---

## 📁 File Structure

The project is built entirely on a high-performance **Vanilla CSS & JS tech stack** (zero dependencies, fully responsive, fast load-speed):

```text
getly-documentation/
├── index.html                   # Central layout structure, semantic HTML5, SVG icons
├── styles.css                   # Custom stylesheets, gradients, phone frame layouts, keyframe animations
├── app.js                       # Logic driver (Search, Switcher, Calendar filters, Simulator, Copier)
├── getly-marketing-documentation.md   # Original source raw markdown handbook
└── README.md                    # Handover guide and operational manual (This file)
```

---

## 💻 How to Run Locally

Since this portal runs entirely on native web standards, it requires **zero installation** or node compilation:

1. **Direct Load**: Simply double-click on `index.html` to open it in any modern web browser (Chrome, Safari, Edge, Firefox).
2. **Static Server (Recommended for development)**:
   If you have Python installed, you can spin up a local development server by running this command in the project directory:
   ```bash
   python -m http.server 8000
   ```
   Then visit: [http://localhost:8000](http://localhost:8000)

---

## ☁️ Deploying to the Cloud (1 Minute)

This portal is extremely lightweight and can be hosted for free in seconds:

### Option 1: GitHub Pages
1. Push this folder to a GitHub Repository.
2. Go to **Settings** > **Pages** inside your repository.
3. Under **Build and deployment**, select **Deploy from a branch** and pick `main` (or `master`) and folder `/root`. Click Save.
4. Your site will go live at `https://<username>.github.io/<repository-name>/`

### Option 2: Vercel / Netlify / Surge
1. Install their respective CLI tools or link your repository to their web dashboards.
2. Because there are no build steps, select the root folder as the publish directory.
3. Deploy instantly!

---

## ✍️ Modifying Content (Maintenance Handbook)

To edit any template, script, color, or guideline for future updates:
1. **Typography & Styling**: Colors and typography are configured via CSS custom properties at the top of `styles.css`. Changing these values will update the entire theme.
2. **Simulated Push Notifications**: To add, delete, or change the copy inside the iPhone lockscreen mockup, simply modify the `pushNotificationData` dictionary in `app.js`.
3. **HTML Documents**: To add future sections, follow the structure of `<section id="section-id" class="doc-section">` in `index.html` and append an entry in the sidebar menu.

---
*Handbook designed & compiled by the Getly Marketing Team — 2026. Handover completed successfully.*
