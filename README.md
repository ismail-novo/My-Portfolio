
# Shaikh Ismail Zahid — Personal Portfolio

A premium, recruiter-friendly personal portfolio website for **Shaikh Ismail Zahid**, an aspiring Data Analyst and Data Science Intern.

Built with **HTML5, CSS3, and Vanilla JavaScript only** — no frameworks.

---

## Live Preview

Open `index.html` in any modern browser, or deploy to GitHub Pages (instructions below).

---

## Project Structure

```
portfolio/
├── index.html                 # Main page
├── css/
│   └── style.css              # All styles (dark/light themes)
├── js/
│   └── script.js              # Navigation, theme, modals, animations
├── assets/
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── Excel Project.png
│   │   ├── universal-algorithm-visualizer.png
│   │   ├── acadexa-ai.png
│   │   └── Picture Portfolio.jpg
│   ├── certificates/          # Add certificate images here
│   └── icons/                 # Optional custom icons
├── documents/
│   ├── Shaikh Ismail Zahid Resume(2).pdf  # Data Analytics / Excel CV
│   └── resume.pdf                         # Data Analyst / Data Science CV
└── README.md
```

---

## Features

- Fully responsive (mobile, tablet, desktop)
- Dark / Light theme toggle (persisted in localStorage)
- Sticky navigation with active section highlighting
- Mobile hamburger menu
- Separate Data Analytics and Data Science & Machine Learning portfolio tracks
- Excel Sales Data Cleaning project with its dashboard screenshot
- Homepage CV download section
- Smooth scrolling
- Scroll-triggered reveal animations (IntersectionObserver)
- Project detail modals
- Back-to-top button
- Accessible keyboard interactions & focus states
- Reduced-motion support
- SEO meta tags + Open Graph + Person schema
- Semantic HTML5

---

## Run Locally (VS Code)

1. Open the `portfolio` folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey) if you don’t have it.
3. Right-click `index.html` → **Open with Live Server**.
4. Or simply double-click `index.html` to open in your browser.

No build step or package manager is required.

---

## Update Portfolio Assets

### 1. Profile Photo
The homepage currently uses `assets/images/profile.jpg`.

To update the profile photo, replace that file with your professional photo (recommended: square, at least 640×640 px, optimized JPG/PNG/WebP).

### 2. Project Screenshots
Current project screenshots:
```
assets/images/Excel Project.png
assets/images/universal-algorithm-visualizer.png
assets/images/acadexa-ai.png
assets/images/Picture Portfolio.jpg
```
Update the corresponding image `src` in `index.html` when replacing a screenshot.

### 3. Resume PDFs
The homepage offers two role-specific CV downloads:
```
documents/Shaikh Ismail Zahid Resume(2).pdf  # Data Analyst, Excel & Google Sheets, Data Cleaning
documents/resume.pdf                         # Aspiring Data Analyst, Data Science Intern
```
Replace either PDF to update that version, or change its `href` in the `#cv` section of `index.html`.

### 4. Certificate Images (optional)
Add images to `assets/certificates/` and link them in the Certifications section of `index.html` if desired.

---

## Update Project GitHub Links

In `index.html`, find the project cards and update the GitHub links:

```html
<a href="https://github.com/ismail-novo/YOUR-REPO" ... class="project-github-link">
```

Also update the `projects` object in `js/script.js` if you want the modal GitHub button to work:

```js
github: "https://github.com/ismail-novo/YOUR-REPO",
```

Currently the links show a friendly “Coming Soon” alert so the site never has broken external links.

---

## Deploy to GitHub Pages

### Step 1 — Create a repository
1. Go to [github.com/new](https://github.com/new).
2. Name it something like `portfolio` or `ismail-novo.github.io` (for a user site).
3. Keep it public.
4. Do **not** initialize with a README (you already have one).

### Step 2 — Push the code
```bash
cd portfolio
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/ismail-novo/YOUR-REPO-NAME.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages
1. Go to the repository on GitHub → **Settings** → **Pages**.
2. Under **Source**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`.
4. Click **Save**.
5. After a minute or two, your site will be live at:
   - `https://ismail-novo.github.io/YOUR-REPO-NAME/`  
   or  
   - `https://ismail-novo.github.io/` (if you used the username.github.io repo name).

### Step 4 — Update canonical & Open Graph URLs
In `index.html`, replace the placeholder canonical and `og:url` values with your real GitHub Pages URL.

---

## Customization Checklist Before Publishing

- [ ] Replace profile photo
- [ ] Replace project screenshots
- [ ] Replace `documents/resume.pdf` with real resume
- [ ] Add real GitHub repository links for projects
- [ ] Update canonical URL and Open Graph image URL
- [ ] Double-check email, LinkedIn, and GitHub links
- [ ] Test on mobile and desktop
- [ ] Test dark/light theme toggle
- [ ] Test project modals
- [ ] Test “Download Resume” button
- [ ] Run a quick Lighthouse check in Chrome DevTools (Performance, Accessibility, SEO)

---

## Contact Information (as used on the site)

| Field    | Value                                      |
|----------|--------------------------------------------|
| Email    | ismailzahidnovo@gmail.com                  |
| LinkedIn | linkedin.com/in/ismail-zahid-532738304     |
| GitHub   | github.com/ismail-novo                     |
| Location | Bangladesh                                 |

---

## Design Notes

- **Color scheme**: Dark navy / charcoal base with cyan accent (professional data-oriented aesthetic).
- **Typography**: Inter + Manrope (Google Fonts) with system fallbacks.
- **No fake skill bars or invented metrics** — honest proficiency labels only.
- **No fabricated experience** — content strictly follows the provided resume.

---

## License

This portfolio is provided for personal use by Shaikh Ismail Zahid.  
Feel free to adapt the structure for your own portfolio.

