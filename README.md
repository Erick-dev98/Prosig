# ProSig Next.js website

This project recreates the seven ProSig WordPress pages as a Next.js App Router site. It uses a static export so the finished files can be uploaded to a cPanel document root.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build for cPanel

```bash
npm run build
```

Next.js writes the static website to `out/`. Upload the **contents** of `out/` to the cPanel document root. With the configured trailing slashes, each page is emitted as a directory containing `index.html`.

The build uses these optional environment variables:

- `NEXT_PUBLIC_BASE_PATH` sets a URL prefix at build time. Leave it unset for a site served from the domain root; set it to `/prosig` when the site is hosted in that subfolder.
- `NEXT_PUBLIC_SITE_URL` sets the canonical and social sharing URL origin, such as `https://client-domain.co.ke`.
- `NEXT_PUBLIC_ALLOW_INDEXING` defaults to `false`. Set it to `true` only for the client launch build.

For the current Afripixel staging path, copy `.env.staging.example` to `.env.production.local` before building. For the client domain, use `.env.client.example` as a guide, replace the example domain, and leave `NEXT_PUBLIC_BASE_PATH` unset if the app will live at the domain root.

These values are embedded in the static files, so make a new build when changing the path or domain. Next.js documents that static export produces HTML/CSS/JavaScript in `out/` for standard web servers: <https://nextjs.org/docs/app/guides/static-exports>.

## Contact form

The Contact page preserves the current behavior: it validates the fields and opens the visitor's email app with a pre-filled message to `info@prosig.co.ke`. It does not send email from the website itself. A cPanel-hosted PHP handler or an email form service would be needed if enquiries must send without the visitor's mail app.

## Source content and assets

- Original page snippets: `src/content/pages/`
- Shared header and footer: `src/content/`
- Images: `public/assets/images/`
- Logos: `public/assets/logo/`
