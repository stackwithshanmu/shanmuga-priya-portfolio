# Shanmuga Priya S · Portfolio

Personal portfolio built with **React + Vite**, **Tailwind CSS v4**, **Framer Motion** and **Lenis** smooth scrolling.
Plum & Marigold colours, with a palette button in the navbar that fades the whole site to Ocean Navy & Mint (click it twice: once to preview, once to switch), plus a light-mode toggle. Custom cursor, preloader, scroll-triggered animations, 3D tilt cards, a mouse-following spotlight on cards, floating hero particles, a tech-stack marquee and confetti when a message is sent.

---

## 1. Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install      # first time only
npm run dev      # opens http://localhost:5173
```

Other commands:

```bash
npm run build    # production build into /dist
npm run preview  # preview the production build
```

---

## 2. Edit your content

**Everything you'd want to change is in [`src/data/portfolio.js`](src/data/portfolio.js).**
You never need to touch the components to update text.

| What | Where in `portfolio.js` |
|---|---|
| Name, roles (typing line), intro, email | `profile` |
| GitHub / LinkedIn links | `socials` |
| About text, "currently learning", stats | `about` |
| Skills, soft skills, currently learning | `skillGroups`, `softSkills`, `currentlyLearning` |
| Projects | `projects` (copy a block to add one) |
| Internships | `experience` |
| Education | `education` |
| Certificates & achievements | `certifications` (copy a block to add one) |
| Contact form key | `contactForm.formspreeId` |

### Your photo and résumé

Put these two files in the **`public/`** folder with exactly these names:

- `public/profile.jpg`: a square photo, about 800×800 px, under 200 KB (compress at https://squoosh.app)
- `public/Shanmuga_Priya_S_Resume.pdf`: your résumé

Until `profile.jpg` exists, the hero shows an "SP" monogram instead.

### Project links and screenshots

In each project in `projects`:

- `github: '#'` → replace `#` with your repo URL. A `#` link shows a "coming soon" tooltip and does nothing.
- `live: '#'` → replace with the demo URL, or set `''` to hide the button.
- `image: ''` → to use a real screenshot, put it in `public/projects/` and set
  `image: asset('projects/your-file.png')`. Empty shows the built-in illustrated mockup.
- `categories: ['AI', 'Web']` controls which filter button shows it.

### Skill icons

Each skill has an `icon` key. Available keys are listed in
[`src/components/ui/icons.js`](src/components/ui/icons.js). To add a new logo, import it from
`react-icons/si` (Simple Icons: browse at https://react-icons.github.io/react-icons/icons/si/) and add it to `ICONS`.
An unknown key falls back to a generic code icon.

---

## 3. Set up the contact form (Formspree, free)

1. Go to https://formspree.io and sign up with your email.
2. Click **New form** and name it "Portfolio".
3. Copy the form ID: the part after `/f/` in the endpoint, e.g. `https://formspree.io/f/`**`xyzabcd`**.
4. In `src/data/portfolio.js` set:
   ```js
   export const contactForm = { formspreeId: 'xyzabcd' }
   ```
5. Push the change. Messages now arrive in your email inbox.

Until you do this, the **Send** button opens the visitor's email app with the message filled in, so nothing gets lost.

---

## 4. Deploy

The site is live on Vercel at **https://shanmuga-priya.vercel.app** (project `shanmuga-priya`).

Vercel is connected to this GitHub repository, so publishing a change is just a push:

```bash
git add .
git commit -m "Update projects"
git push
```

Vercel builds and publishes it within about a minute; check the Deployments tab of the
`shanmuga-priya` project on vercel.com if something looks off. Build settings live in `vercel.json`.

### Share preview and search

`index.html` holds the share preview (`og:url`, `og:image`, both absolute URLs), the canonical
address, the Google Search Console verification tag (keep it) and the profile data search engines read.
`public/sitemap.xml` and `public/robots.txt` point Google at the site.
Check the LinkedIn preview with https://www.linkedin.com/post-inspector/

---

## 5. Add it to your profiles

- **LinkedIn:** Profile → *Contact info* → **Website** (type: Portfolio); also add it under **Featured → Add a link**. A ready-made launch post is in `LINKEDIN_POST.md`.
- **GitHub:** *Edit profile* → **Website**.

---

## Project structure

```
public/                 photo, résumé, favicon
src/
  data/portfolio.js     ← all content
  components/           one component per section
    ui/                 Preloader, Cursor, Reveal, RevealText, Magnetic,
                        TiltCard, CountUp, ProjectMockup, Particles,
                        TechMarquee, icons, ...
  hooks/                theme, active section, pointer detection,
                        colour palette, card spotlight
  lib/scroll.js         Lenis smooth-scroll helper
  lib/confetti.js       confetti burst for the contact form
  App.jsx, main.jsx, index.css (theme colours + fonts)
vercel.json                    Vercel config
```

## Accessibility and motion

- Visitors who turn on "reduce motion" in their system settings get no preloader, smooth scrolling, cursor, tilt, parallax, particles, spotlight, marquee movement or confetti, and the palette switches instantly instead of fading.
- The custom cursor, tilt, spotlight and particles are turned off on touch devices.
- There's a skip link, visible focus rings, and text contrast that meets WCAG AA in both themes and both palettes, including mid-fade. In light mode, accent text uses a deeper shade (`#9A4A00` amber blending to `#0F6E63` teal) so it stays readable.
