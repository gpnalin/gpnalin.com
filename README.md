# gpnalin.com

Personal portfolio and blog for Nalin Perera — Senior Magento Developer based in Dubai.

Built with **Next.js 16**, **Tailwind CSS v4**, and **MDX**. Deployed on **Vercel**.

## Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4
- **Blog**: MDX with `next-mdx-remote` + `rehype-pretty-code`
- **Hosting**: Vercel (free tier)
- **Domain**: gpnalin.com via Cloudflare DNS

## Development

```bash
npm run dev      # start dev server at localhost:3000
npm run build    # production build
npm run lint     # lint
```

## Adding Blog Posts

Create a new `.mdx` file in `content/blog/` with this frontmatter:

```yaml
---
title: "Post Title"
date: "2025-01-15"
excerpt: "Short description shown in the blog listing."
tags:
  - magento
  - php
published: true
---
```

Push to `main` → Vercel auto-deploys.
