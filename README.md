# 🌐 NASE Web Accessibility — Persatuan Pendidikan Khas Kebangsaan

> An accessible, bilingual, and multi-theme website for the **National Association of Special Education, Malaysia (NASE/PPKK)** — built with HTML, CSS, and Vanilla JavaScript, with a strong focus on web accessibility standards.

<p align="center">
  <img src="images.png" alt="NASE Logo" width="80"/>
</p>

---

## 📋 Table of Contents

- [About](#about)
- [Live Demo](#live-demo)
- [Accessibility Features](#accessibility-features)
- [Tech Stack & Tools](#tech-stack--tools)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Getting Started](#getting-started)
- [Deployment (GitHub Pages)](#deployment-github-pages)
- [Pages & Navigation](#pages--navigation)
- [Contributing](#contributing)
- [License](#license)

---

## 📌 About

This project is the official website for **NASE** (National Association of Special Education, Malaysia), also known as **Persatuan Pendidikan Khas Kebangsaan (PPKK)**. The site was built with **web accessibility as the core design principle**, aiming to make information about special education in Malaysia reachable for all users — including those with visual, cognitive, or motor impairments.

The site covers the association's profile, membership forms, publications (Journal of Special Needs Education), events, and contact details — all in a fully accessible, single-page architecture.

---

## 🔗 Live Demo

> **[View Live Site →](https://rafiarsya07.github.io/Web-Accesibility/)**

---

## ♿ Accessibility Features

This project implements a wide range of accessibility enhancements:

| Feature | Description |
|---|---|
| 🔊 **Text-to-Speech (TTS)** | Reads the entire page aloud using the Web Speech API. Paragraph-level highlighting shows the current sentence being read. |
| ⚡ **TTS Speed Control** | A slider lets users adjust reading speed from 0.5× (slow) to 2.0× (fast). |
| 🅰️ **Font Size Control** | A-, A, A+ buttons scale all text using CSS custom properties (`--base-font-size`). Min: 0.75rem, Max: 1.75rem. |
| 🎨 **Multi-Theme / Color Modes** | A theme toggle cycles through multiple high-contrast color schemes (dark, light, blue, high-contrast) to support users with visual impairments. |
| 🌐 **Multilingual Support** | Switch between **English**, **Malay (BM)**, **Indonesian (ID)**, and **Mandarin (ZH)** — all translated client-side via a `languageData` object. |
| 📱 **Responsive Design** | Fully responsive across desktop, tablet, and mobile. Includes a collapsible mobile menu. |
| 🏷️ **ARIA Labels** | All interactive controls include descriptive `aria-label` attributes for screen reader compatibility. |
| 🖱️ **Keyboard Navigable** | All navigation elements are focusable and operable via keyboard. |
| 📌 **Active State Indicators** | Currently active navigation item is visually highlighted (yellow border + bold text) for orientation clarity. |
| 🎞️ **Auto-playing Slideshow** | Hero image carousel with prev/next controls and smooth transitions. |

---

## 🛠 Tech Stack & Tools

| Category | Technology |
|---|---|
| **Markup** | HTML5 (semantic elements: `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`) |
| **Styling** | CSS3 + [Tailwind CSS v3](https://tailwindcss.com/) (via CDN) |
| **Scripting** | Vanilla JavaScript (ES6+) |
| **Font** | [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts |
| **Speech API** | [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) — `SpeechSynthesisUtterance` |
| **Architecture** | Single Page Application (SPA) — client-side routing with `data-page-content` attributes |
| **Version Control** | Git + GitHub |
| **Hosting** | GitHub Pages |
| **Editor** | Visual Studio Code (recommended) |
| **Browser Testing** | Chrome, Firefox, Edge, Safari |

---

## 📁 Project Structure

```
Web-Accesibility/
├── index.html                          # Main (and only) HTML file — full SPA
├── images.png                          # NASE organization logo
├── facebook-logo.png                   # Facebook social icon
├── instagram-logo_.png                 # Instagram social icon
├── president_photo.jpg                 # President profile photo
├── drawing.jpg                         # Activity photo — drawing event
├── journal.jpg                         # Journal of Special Needs Education cover
├── meeting.jpg                         # Committee meeting photo
├── sharing.jpg                         # Knowledge sharing session photo
├── form-english.png                    # Membership application form (English)
├── form-malay.png                      # Borang permohonan keahlian (BM)
├── WhatsApp_Image_2025-12-02_*.jpg     # Event activity photos
└── README.md                           # Project documentation (this file)
```

> **Note:** All CSS and JavaScript are written inline inside `index.html` for simplicity and zero-dependency deployment.

---

## ⚙️ How It Works

### 1. Single Page Application (SPA) Routing
The site uses a custom client-side router. Each "page" is a `<div>` with a `data-page-content` attribute. Navigation hides/shows these divs without a full page reload:

```javascript
function navigateTo(page, subSection) {
    document.querySelectorAll('.page-content').forEach(c => c.classList.add('hidden'));
    document.querySelector(`[data-page-content="${page}"]`).classList.remove('hidden');
    currentPage = page;
}
```

### 2. Text-to-Speech (TTS) Engine
Uses the browser's built-in `SpeechSynthesis` API. When activated, it reads each paragraph sequentially, highlighting it with a yellow glow as it speaks:

```javascript
const utterance = new SpeechSynthesisUtterance(paragraph.textContent);
utterance.rate = currentTTSSpeed; // Controlled by slider (0.5–2.0)
utterance.onstart = () => paragraph.classList.add('tts-active-block');
utterance.onend   = () => paragraph.classList.remove('tts-active-block');
window.speechSynthesis.speak(utterance);
```

### 3. Dynamic Font Scaling
Font size is controlled via a CSS custom property:

```css
:root { --base-font-size: 1rem; }
body  { font-size: var(--base-font-size); }
```

JavaScript updates this property when A+ / A- buttons are clicked:

```javascript
document.documentElement.style.setProperty('--base-font-size', `${currentFontSizeRem}rem`);
```

### 4. Multilingual (i18n) System
All translatable text elements carry a `data-i18n-key` attribute. A `languageData` object holds translations for EN, BM, ID, and ZH. Switching language replaces all text in-place:

```javascript
document.querySelectorAll('[data-i18n-key]').forEach(el => {
    const key = el.getAttribute('data-i18n-key');
    el.textContent = translations[key];
});
```

### 5. Theme / Color Mode Toggle
A `themes` array defines multiple color schemes. Clicking 🎨 cycles through them and applies Tailwind utility classes dynamically:

```javascript
currentThemeIndex = (currentThemeIndex + 1) % themes.length;
currentTheme = themes[currentThemeIndex];
applyTheme();
```

---

## 🚀 Getting Started

### Prerequisites

No build tools, no npm, no dependencies. Just a browser and a text editor.

- [Visual Studio Code](https://code.visualstudio.com/) (recommended)
- [Live Server Extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) for VS Code

### Run Locally

1. **Clone the repository**

   ```bash
   git clone https://github.com/rafiarsya07/Web-Accesibility.git
   cd Web-Accesibility
   ```

2. **Open with Live Server** (recommended)

   In VS Code: right-click `index.html` → **"Open with Live Server"**

   Or open directly in your browser:

   ```bash
   # macOS
   open index.html

   # Windows
   start index.html
   ```

3. **Done!** No build step needed.

---

## 🌐 Deployment (GitHub Pages)

This project is deployed via GitHub Pages for free, zero-config static hosting.

### Steps to Deploy

1. Push your code to the `main` branch on GitHub:

   ```bash
   git add .
   git commit -m "deploy: update website"
   git push origin main
   ```

2. Go to your repo on GitHub → **Settings → Pages**

3. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`

4. Click **Save**. Your site will be live at:

   ```
   https://rafiarsya07.github.io/Web-Accesibility/
   ```

> Changes pushed to `main` will automatically reflect on the live site within a few minutes.

---

## 📄 Pages & Navigation

| Page | Description |
|---|---|
| **Home** | Hero slideshow, welcome section, news |
| **About Us** | Organization profile, vision & mission, history |
| **Our Team** | Committee members, roles, contact info |
| **Events** | Upcoming and past NASE events |
| **Membership** | Application forms in English and Bahasa Malaysia |
| **Publication** | Journal of Special Needs Education info |
| **Gallery** | Photo gallery of activities |
| **Contact Us** | Address, email, social media links |

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is developed for **NASE Malaysia (Persatuan Pendidikan Khas Kebangsaan)**. All rights reserved.

---

<p align="center">
  Built with ❤️ for inclusive education in Malaysia
</p>
