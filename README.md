# gpnalin.com

Nalin Perera’s portfolio and technical writing. The site uses Next.js 16, React 19, TypeScript, Tailwind CSS and MDX. Fontsource bundles DM Sans and Instrument Serif locally.

## Development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To check the production build, run the following commands.

```sh
npm run lint
npm run build
npm start
```

## Editing the site

- Edit roles in `src/data/experience.ts`. The home page and print résumé use the same entries. Check the print preview on A4 and US Letter after adding a role.
- Edit skill categories in `src/data/skills.ts`, the profile, awards and education in `src/components/sections/About.tsx`, and the current title and contact links in `src/lib/constants.ts`. When the title changes, refresh the social preview in `public/images/og-default.png` as well.
- The city control switches between Dubai and Colombo and shows the local time for each. The illustrations in `public/images` share a 3:2 aspect ratio and use a white background for the day and night themes.
- The browser remembers the visitor’s theme. All portfolio and article content is rendered at build time.

## Publishing an article

Add an MDX file under `content/blog/`. Its filename without the extension becomes the article slug.

```yaml
---
title: "Post title"
date: "2026-01-15"
excerpt: "A short description for the index and RSS feed."
tags:
  - magento
  - php
published: true
---
```

Only published posts appear on the home page, under `/blog`, in `/feed.xml` and in the sitemap. Use fenced code blocks with a language for syntax highlighting and a copy button. The Varnish article shows how to embed a local interactive component using `<CacheDemo />`.

Vercel deploys production from `main`. Cloudflare manages DNS.
