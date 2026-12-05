# Procreate Tips Website

Marketing site for Procreate Tips at procreatetips.com. A daily showcase of Procreate art, inspiration, and technique for beginner to intermediate hobbyist artists.

## Stack

- Astro with TypeScript, static output
- Content collections in `src/content/tips/` for tip posts in Markdown
- Site copy, socials, and contact details in `src/config/site.ts`
- Firebase Hosting, project ID `procreate-tips-website`
- Production branch: `main`

## Local run

```bash
npm install
npm run dev
```

Build and preview the production output:

```bash
npm run build
npm run preview
```

The build writes static files to `dist/`, which is the Firebase Hosting public directory in `firebase.json`.

## Adding a tip

Add a Markdown file to `src/content/tips/` with `title`, `description`, `pubDate`, `category`, `readTime`, `level`, `accent`, and `featured` in the frontmatter. It appears on `/tips` and gets its own page at `/tips/<file-name>` automatically.

## Deploy

Do not deploy until Jason has reviewed screenshots and said deploy.

From a machine signed in with `firebase login`:

```bash
npm run build
firebase deploy --only hosting --config firebase.json --project procreate-tips-website
```

No secrets belong in this repo. Firebase access stays in the local Firebase login or in Cloud Agent secrets.

## DNS checklist (after first successful deploy)

Domain is registered at Squarespace Domains. The site itself is hosted on Firebase Hosting.

1. In the Firebase console for project `procreate-tips-website`, open Hosting and add the custom domain `procreatetips.com`.
2. Copy the exact DNS records Firebase shows. Firebase typically asks for A records for the apex domain, and may show AAAA records as well. Enter exactly what Firebase shows in Squarespace Domains DNS settings for `procreatetips.com`. Do not guess values.
3. Add `www.procreatetips.com` in Firebase Hosting as a second custom domain, or redirect it to the apex. Firebase usually provides a CNAME target for `www`. Enter exactly that record in Squarespace.
4. Pick one primary address. Recommended: `https://procreatetips.com` is primary, and `www` redirects to it.
5. Wait for SSL. Firebase provisions certificates automatically after DNS verifies. This can take a few hours and sometimes up to 24 hours.
6. Verify both `https://procreatetips.com` and `https://www.procreatetips.com` load, show a valid lock, and land on the same site.

See `GO-LIVE-CHECKLIST.md` for the short version.
