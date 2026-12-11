# Personal Developer Portfolio

A React + Vite single-page portfolio styled with Tailwind CSS.

## Fill in your portfolio

1. Replace `Your Name` and the starter copy in `src/components/Hero.jsx` and `src/components/Navbar.jsx`.
2. Update the About section in `src/components/About.jsx`.
3. Add your skills, USERDES/WebProg projects, descriptions, tags, and project links in `src/data/portfolio.js`.
4. Replace the sample email, GitHub, and LinkedIn links in `src/data/portfolio.js`.
5. Run `npm run dev` to preview your edits.

The site includes a theme preference saved in local storage, a mobile navigation menu, and project category filters.

## Deploy to GitHub Pages

Push this project to a public GitHub repository. The included GitHub Actions workflow builds and publishes the `dist` folder to GitHub Pages whenever changes are pushed to `main`.

In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**. The Vite base path is relative, so it works for both repository Pages URLs and custom domains.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run preview` — preview the production build locally
- `npm run lint` — check the code with Oxlint
