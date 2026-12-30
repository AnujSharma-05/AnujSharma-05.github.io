# Anuj Sharma — portfolio

A personal portfolio for selected engineering work, experience, education, and writing. The site is built with Next.js and exported as static files for GitHub Pages.

## Develop

```bash
npm ci
npm run dev
```

Run the checks and create the static export with:

```bash
npm run lint
npm run build
```

The build writes the deployable site to `out/`. GitHub Actions publishes it to GitHub Pages when changes are pushed to `main`.

## Update the site

- Edit profile details, experience, projects, skills, education, and links in `lib/data.ts`.
- Add writing as Markdown files in `content/` with frontmatter for `title`, `date`, and `description`.
- Replace the résumé at `public/Anuj-Sharma-Resume.pdf` when publishing an updated copy.
