# Editkaro.in - Social Media Marketing & Video Editing Agency Website

A complete, production-ready, highly responsive website built for **Editkaro.in**, a premier video editing and social media marketing agency.

---

## 📌 Project Overview
**Editkaro.in** is designed to showcase high-impact video edits, convert visitors into clients, collect email newsletter subscribers, and receive project inquiries. The project features modern dark-mode glassmorphic visuals, category-filtered portfolio video cards, an interactive video modal player, client-side input validation, and seamless Google Apps Script integration that automatically saves user form data directly into Google Sheets.

---

## 🚀 Features Implemented

1. **Home Page (`index.html`)**:
   - Hero section with agency branding, tagline, value proposition, and CTA buttons (*View Portfolio*, *Contact Us*).
   - Embedded video showreel trigger box with lightbox player.
   - Client metrics stats counter banner (50M+ Views, 1,200+ Videos Delivered).
   - Core Services showcase (Video Editing, Social Media Marketing, Short Form Content, Ads Creation, Brand Content).
   - Functional Email Subscription Form connected to Google Sheets (**Sheet 1: Email Subscribers**).

2. **Portfolio Page (`portfolio.html`)**:
   - Interactive category filter pills across **all 9 requested categories**:
     1. Short Form Videos
     2. Long Form Videos
     3. Gaming Videos
     4. Football Edits
     5. eCommerce Ads
     6. Documentary Style
     7. Color Grading
     8. Anime Videos
     9. Ads
   - Responsive video grid cards with thumbnails, category tags, duration badges, and titles.
   - Pop-up video lightbox player modal with YouTube video embeds and auto-stop on close.

3. **About Us Page (`about.html`)**:
   - Agency backstory and narrative on content growth strategy.
   - Corporate **Mission** and **Vision** cards.
   - Agency core pillars (Turnaround, Retention-focused Editing, Color Grading, Data-driven Strategy).
   - Realistic team section with member photos, names, titles, and bios (Founder & CEO, Lead Video Editor, Senior Colorist, Social Media Strategist).

4. **Contact Us Page (`contact.html`)**:
   - Complete contact details (Email, Phone/WhatsApp, HQ address, working hours).
   - Interactive contact form with input fields: **Full Name**, **Email Address**, **Phone Number**, and **Message**.
   - Input validation (Email format check, 10-digit phone check, required fields).
   - Direct integration storing entries into Google Sheets (**Sheet 2: Contact Messages**).

5. **Responsive Design**:
   - Adaptive layouts powered by native CSS Flexbox and Grid.
   - Fully optimized for mobile screens (320px+), tablets (768px+), and desktops (1200px+).
   - Mobile hamburger menu drawer with smooth toggle animation.

6. **SEO & Performance Optimization**:
   - Semantic HTML5 structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
   - Descriptive title tags, meta descriptions, Open Graph social share tags.
   - Image lazy loading (`loading="lazy"`) and optimized web assets.

---

## 🛠️ Tech Stack
- **Frontend**: HTML5, CSS3 (Vanilla CSS with Custom Design Tokens & Glassmorphism), JavaScript (ES6+ Native Async/Fetch).
- **Backend / Storage**: Google Apps Script (`Code.gs`) Web App API.
- **Database**: Google Sheets (Auto-created dual worksheets).

---

## 📊 Google Apps Script Integration Guide

Follow these steps to connect your website forms to your Google Sheet:

### Step 1: Create a Google Sheet
1. Open [Google Sheets](https://sheets.new) and create a new blank spreadsheet named `Editkaro Form Submissions`.

### Step 2: Open Apps Script Editor
1. In your Google Sheet, click on **Extensions** > **Apps Script**.
2. Erase any default code in `Code.gs`.
3. Copy and paste the contents of `google-apps-script/Code.gs` from this project into the Apps Script editor.

### Step 3: Deploy as Web App
1. Click the **Deploy** button (top right) > **New deployment**.
2. Select type: **Web App** (click gear icon next to Select type).
3. Fill in settings:
   - **Description**: `Editkaro Form API`
   - **Execute as**: `Me (your-email@gmail.com)`
   - **Who has access**: `Anyone` *(Crucial so frontend can POST data without authentication prompts)*
4. Click **Deploy**, authorize permissions if prompted.
5. Copy the generated **Web App URL** (e.g. `https://script.google.com/macros/s/.../exec`).

### Step 4: Link Web App URL in Project
1. Open `js/script.js` in your codebase.
2. Replace `const GOOGLE_APPS_SCRIPT_URL = "";` with your Web App URL:
   ```javascript
   const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
   ```
3. Save `script.js`.

*Note: If no URL is set, the website automatically operates in **Demo Mode**, displaying simulated success responses for instant testing.*

---

## ⚡ Challenges Faced & Solutions

| Challenge | Solution |
| :--- | :--- |
| **Cross-Origin (CORS) Policy in Google Apps Script** | Configured `ContentService.createTextOutput` with JSON MIME type in `Code.gs` and handled fetch fallbacks in `script.js` to ensure reliable submission. |
| **Dual Form Storage (Subscriptions vs Contact Messages)** | Added a `formType` parameter in JavaScript payloads (`"subscribe"` vs `"contact"`). The Apps Script automatically routes data to two distinct worksheets: **Sheet 1: Email Subscribers** and **Sheet 2: Contact Messages**. |
| **Category Filter Pacing on Portfolio Page** | Implemented lightweight JavaScript DOM filtering with dynamic CSS `@keyframes fadeIn` animations for smooth pill transitions across all 9 video categories. |
| **Video Player Memory Management** | Built a single reusable lightbox modal that clears the `iframe.src` attribute upon closing, ensuring video playback and background audio terminate immediately. |

---

## 🌐 Deployment Instructions

### Option 1: Deploy on Vercel
1. Install [Vercel CLI](https://vercel.com/cli) or log into [Vercel Dashboard](https://vercel.com).
2. Push your project repository to GitHub or run `vercel` in your project root directory.
3. Select root directory (`./`) and click **Deploy**.

### Option 2: Deploy on Netlify
1. Log into [Netlify Dashboard](https://app.netlify.com).
2. Drag and drop the `Editkaro-Website` folder into the Netlify deployment area.
3. Your site will be live instantly with a custom Netlify URL.

### Option 3: Deploy on GitHub Pages
1. Push the code to a GitHub repository (e.g. `github.com/username/Editkaro-Website`).
2. Go to repository **Settings** > **Pages**.
3. Under **Branch**, select `main` (or `master`) and directory `/ (root)`.
4. Click **Save**. Your site will be live at `https://username.github.io/Editkaro-Website/`.

---

## 📁 Directory Structure
```text
Editkaro-Website/
├── index.html               # Home page (Hero, Services, CTA, Newsletter, Stats)
├── portfolio.html           # Portfolio page with 9 category filters & video modal
├── about.html               # About page (Story, Mission, Vision, Pillars, Team)
├── contact.html             # Contact page (Details & functional validation form)
├── css/
│   └── style.css            # Responsive CSS styling & Design System
├── js/
│   └── script.js            # Navbar, Filter, Video Modal & Apps Script submit logic
├── google-apps-script/
│   └── Code.gs              # Google Apps Script code for dual Google Sheets
└── README.md                # Project documentation & deployment report
```

&copy; 2026 **Editkaro.in**. All Rights Reserved.
