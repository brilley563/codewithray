# codewithray.cv

Personal site for Meshack Migiro. Plain HTML/CSS/JS.
# codewithray.cv

My personal website and portfolio.

**Live:** https://codewithray.cv

Built and maintained by **Meshack Migiro** (brilley563), a Computer Science student at
Kisii University, Kenya.

## About

A single-page portfolio covering my background, projects, skills and contact details:
Blockchain, Full-Stack Development and Ethical Hacking.

## Built with

- Plain **HTML, CSS and JavaScript**: no frameworks, no build step, no dependencies
- CSS custom properties for theming (colours and fonts live in `:root`)
- Hosted on **GitHub Pages**, with the `codewithray.cv` domain managed through **Ola.cv**

##Project Structure
codewithray/
├── index.html          # page shell and section anchors
├── styles.css          # theme, layout and responsive rules
├── content.js          # ALL site text and data (edit this to update the site)
├── app.js              # renders the sections from content.js
├── assets/
│   └── photo.jpg       # profile photo
├── CNAME               # custom domain for GitHub Pages
└── README.md

The site is data-driven: `app.js` reads the `window.CONTENT` object in `content.js` and
builds every section (hero, about, experience, projects, skills, contact, inquiry form).

