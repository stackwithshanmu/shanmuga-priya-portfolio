# Shanmuga Priya S · Portfolio

Personal portfolio built with **React + Vite**, **Tailwind CSS v4**, **Framer Motion** and **Lenis** smooth scrolling.
Dark navy / cream / coral theme with a light-mode toggle, custom cursor, preloader, scroll-triggered animations and 3D tilt cards.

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

To publish a change:

```bash
git add .
git commit -m "Update projects"
git push
npx vercel deploy --prod --yes
```

The last line uploads the new version. It isn't needed once the Vercel project is connected
to this GitHub repository (Vercel → Account Settings → Authentication → GitHub, then
Project → Settings → Git); after that every `git push` redeploys automatically.
Build settings live in `vercel.json`.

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
                        TiltCard, CountUp, ProjectMockup, icons, ...
  hooks/                theme, active section, pointer detection
  lib/scroll.js         Lenis smooth-scroll helper
  App.jsx, main.jsx, index.css (theme colours + fonts)
vercel.json                    Vercel config
```

## Accessibility and motion

- Visitors who turn on "reduce motion" in their system settings get no preloader, smooth scrolling, cursor, tilt or parallax.
- The custom cursor and tilt are turned off on touch devices.
- There's a skip link, visible focus rings, and text contrast that meets WCAG AA in both themes. In light mode, coral text uses a deeper shade (`#B83A2C`) so it stays readable on cream.
