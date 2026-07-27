# Shrivaishnavi A — Portfolio (React + Vite)

## Run it locally in VS Code

1. Open this folder in VS Code.
2. Open a terminal (Terminal → New Terminal) and run:
   ```
   npm install
   npm run dev
   ```
3. Open the URL it prints (usually http://localhost:5173).

Every time you save a file, the browser updates automatically.

## Where to edit content

Almost everything you'll want to change lives in **`src/data.js`** —
your name, roles, tagline, skills, projects, education, achievements,
services, and contact info are all plain JS objects/arrays there.
Edit the text, save, and it updates on every page automatically.

To add your real projects: open `src/data.js`, find the `projects`
array, and replace the `github` and `demo` `"#"` values with your
actual links.

To use a real profile photo instead of the "SV" initials circle:
1. Put your photo at `public/profile.jpg`
2. In `src/data.js`, set `profile.useProfileImage` to `true`

To add your resume: put the PDF in `public/resume.pdf` and set
`profile.resumeUrl` in `src/data.js` to `"/resume.pdf"`.

## Where to edit design

- **`src/index.css`** — one file with all styling. The `:root { ... }`
  block at the top holds every color, font, radius, and spacing token
  used across the site — change a value there to restyle everything
  that uses it.
- Each section has its own component in `src/components/` if you want
  to change layout/structure rather than just content.

## Project structure

```
src/
  data.js              ← edit your content here
  index.css            ← global styles + design tokens
  App.jsx              ← composes all sections
  main.jsx             ← React entry point
  hooks/
    useReveal.js        ← scroll-reveal animation hook
  components/
    Ambience.jsx         ← background glow + mouse-follow glow
    Header.jsx            ← nav bar, active link, mobile menu
    Hero.jsx                ← intro, typing animation, counters
    About.jsx
    Skills.jsx
    Experience.jsx
    Projects.jsx
    Education.jsx
    Achievements.jsx
    Services.jsx
    Contact.jsx            ← contact form (front-end only for now)
    Footer.jsx
    BackToTop.jsx
```

## Making the contact form actually send messages

Right now submitting the form only shows a "Message ready ✓" state —
it doesn't send anything. To make it live, the easiest option is
[Formspree](https://formspree.io): create a free form there, then in
`src/components/Contact.jsx` point the form's submit handler at your
Formspree endpoint (or replace the `<form>` with a plain HTML form
posting to that URL).

## Building for deployment

```
npm run build
```
This outputs a static `dist/` folder you can deploy to Vercel,
Netlify, GitHub Pages, or any static host.
