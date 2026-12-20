# Yadav Shivam Upendra — Portfolio Website

Personal developer portfolio for **Yadav Shivam Upendra** (Software Developer & B.Tech CSE undergraduate at Parul University, Vadodara), designed with a bold editorial layout, smooth scroll animations, and interactive sections.

---

## Tech Stack Used

### Core
- **HTML5** — Semantic multi-section structure (`index.html`)
- **CSS3** — Custom theme styling, responsive media queries, and keyframe animations (`assets/css/main.css`, `assets/css/mobile/responsive.css`)
- **JavaScript (ES6+)** — Interactive navigation, offcanvas drawer, contact form `mailto:` handler, and UI state management

### Styling, Typography & Icons
- **Bootstrap 5** (`assets/css/bootstrap.min.css`, `assets/js/boostrap.bundle.min.js`) — Responsive grid and utility classes
- **Google Fonts** — `Instrument Sans` & `Phudu`
- **Phosphor Icons** (`assets/js/phosphor-icon.js`) & custom **SVG** icons/thumbnails

### Animations & UI Libraries
- **GSAP** (`gsap.js`, `gsap-scroll-trigger.js`, `gsap-scroll-smoother.js`, `gsap-scroll-to-plugin.js`, `gsap-split-text.js`, `chroma.min.js`) — Smooth scrolling, split-text reveals, and scroll-triggered animations
- **AOS** (`aos.js`, `aos.css`) — Scroll reveal transitions
- **Swiper** (`swiper-bundle.min.js`, `swiper-bundle.css`) — Interactive capabilities carousel
- **PureCounter** (`purecounter.js`) — Animated coding and rating counters
- **jQuery & Plugins** (`jquery-3.7.1.min.js`, `jquery.marquee.min.js`, `magnific-popup.min.js`) — Marquee ticker and UI interactions
- **Magic Cursor** (`tw-cursor.js`) — Custom interactive cursor

### Deployment & SEO
- **Vercel** (`vercel.json`) — Static hosting with `cleanUrls`, immutable `/assets/*` caching, and security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`)
- **SEO** (`robots.txt`, custom `SY` SVG favicon)

---

## Portfolio Sections

1. **Hero (`#home`)** — Introduction, portrait, core focus areas, and animated stats (`630+` problems solved, `1516` CodeChef rating, `8.32` B.Tech CGPA).
2. **About & Coding Cluster (`#about`)** — Academic background, competitive programming overview, and an interactive radial stats map (LeetCode `372`, CodeChef `1516` / `80` solved, GeeksforGeeks `182`, CGPA `8.32`, `3` major projects).
3. **Skills (`#skills`)** — Four categorized skill blocks:
   - *Frontend Technologies*: HTML5, CSS3, JavaScript (ES6+), React.js, Responsive Web Design, UI/UX Implementation
   - *Web & API Integration*: RESTful APIs, JSON, Cross-Browser Compatibility, Frontend Debugging, Performance Optimization
   - *SIEM & Security Testing*: Splunk, ELK Stack, Wazuh, Microsoft Sentinel, Nmap, Nessus, OpenVAS, Burp Suite, Metasploit, Nikto, OWASP ZAP
   - *Forensics & Dev Tools*: Wireshark, Autopsy, FTK Imager, Volatility, CyberChef, PEStudio, Git & GitHub, Chrome DevTools, VS Code
4. **Projects (`#projects`)** — Showcases **Aether Study**, **Personal Portfolio**, **Team-Apex**, and **Filezen**.
5. **Achievements & Education (`#achievements`)** — Hover-reveal milestones for Parul University (`8.32` CGPA), Competitive Programming (`630+` solved), LeetCode, CodeChef & GeeksforGeeks, and GSEB Class XII (`71.69%`) & Class X (`83.67%`).
6. **Capabilities (`#capabilities`)** — Swiper slider highlighting Frontend & API, SIEM & Logs, Security & Forensics, and Multi-Platform Architecture.
7. **Contact & Footer (`#contact`)** — Direct email/phone links, social profiles, and contact form.

---

## Project Structure

```text
├── index.html
├── vercel.json
├── robots.txt
├── .gitignore
├── README.md
└── assets/
    ├── css/
    │   ├── main.css
    │   ├── bootstrap.min.css
    │   ├── aos.css
    │   ├── swiper-bundle.css
    │   ├── magnific-popup.css
    │   └── mobile/
    │       └── responsive.css
    ├── images/
    │   ├── shivam-profile.jpg
    │   ├── icons/
    │   ├── logo/
    │   │   └── favicon.svg
    │   ├── shapes/
    │   └── thumbs/
    └── js/
        ├── main.js
        ├── custom-gsap.js
        ├── slider-active.js
        ├── tw-cursor.js
        ├── gsap/
        └── mobile/
            └── responsive.js
```

---

## Local Preview

Run any static file server from the project root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## Deploy to Vercel

1. Import this repository at [vercel.com/new](https://vercel.com/new).
2. Set **Framework Preset** to **Other** and leave **Build Command** empty.
3. Click **Deploy**.
