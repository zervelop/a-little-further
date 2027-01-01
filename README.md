# Common Ground

A shared workshop notebook by sa3d, sa3eed and samee3. Astro builds a plain, static site from Markdown and MDX. No account, database, analytics, or client-side JavaScript is needed.

## Preview and publish

Use Node 22 (version 22.12 or later):

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Write a post in `src/content/post/<url-slug>/index.mdx` (or `index.md`). The frontmatter needs `title`, `description`, `author` (one of `sa3d`, `sa3eed`, `samee3`) and `date` (`YYYY-MM-DD`); `tags` is optional. Preview locally, then commit and push. `public: false` keeps a post out of the built site, but does **not** make it private in Git. Keep unpublished private material outside this repo. Use `archived: true` to move a public post to the archive rather than the main list.

## Hosting

Production uses **Cloudflare Workers Static Assets**. Workers Builds runs `npm run build` and then `npm run deploy:worker` for pushes to `main`. Use the Node release in `.nvmrc`. The Cloudflare CLI deploys `dist/` without a server adapter or runtime Worker code. The production hostname is `blog.zerv.top`. Keep the existing Worker name and legacy `sa3d.zerv.top` custom domain to support redirects and preserve the existing GitHub auto-deploy integration. The domains are declared in `cloudflare.config.ts`.

Run `npm run build && npm run deploy:worker -- --dry-run` to validate locally without credentials or changing traffic.

The canonical site URL is set in `astro.config.ts`. Production builds generate `/rss.xml`, `/sitemap.xml`, and `/robots.txt`. Public archive entries appear in the sitemap, not the feed; drafts appear in neither.
