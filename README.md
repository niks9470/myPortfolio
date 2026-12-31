# Nikhil Kumar, developer portfolio

Next.js (App Router), React, TypeScript, Tailwind CSS and Motion.

## Run locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Before pushing: `npm run lint`, `npm run typecheck`, `npm run build`.

## Update the site

| To change | Edit |
| --- | --- |
| Any text, job, project, skill or link | `src/data/portfolio.ts` |
| Availability indicator | `profile.availability` in the same file |
| Resume | Replace `public/Nikhil-Kumar-Resume.pdf`, keeping the file name |
| GitHub and LinkedIn links | `profile.socials` in the same file |
| Email shown on the site | `NEXT_PUBLIC_CONTACT_EMAIL` environment variable |
| Colours and fonts | `@theme` in `src/app/globals.css`, fonts in `src/app/layout.tsx` |
| Favicon and social preview | `src/app/icon.svg`, `src/app/opengraph-image.tsx` |

### Add a project screenshot

1. Put the image in `public/projects`, for example `popgamma.png`. About 1200 × 1400 suits the large card and 1200 × 750 the smaller ones.
2. In `src/data/portfolio.ts`, add this line to the project:

```ts
image: { src: "/projects/popgamma.png", alt: "PopGamma home screen" },
```

The placeholder art and its label disappear once `image` is set. To add a project, copy an entry in the `projects` list.

## Environment variables

Copy `.env.example` to `.env.local`. In production, set them in Vercel under Settings > Environment Variables, then redeploy.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address, for canonical URLs and social previews. Set it once you have a custom domain. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shows your email link. Hidden until set. |
| `RESEND_API_KEY` | Secret. Sends contact form messages through [Resend](https://resend.com). |
| `CONTACT_TO_EMAIL` | Inbox that receives messages. |
| `CONTACT_FROM_EMAIL` | Optional sender on a domain verified in Resend. |

Until `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set, the form tells visitors that their message was not sent. Without a verified domain, Resend only delivers to the address on your own Resend account.

## Deploy

1. Create an empty repository at <https://github.com/new> (no README or .gitignore).
2. Connect and push:

```bash
git remote add origin https://github.com/YOUR-USERNAME/nikhil-portfolio.git
git push -u origin main
```

3. At <https://vercel.com/new>, import the repository. Vercel detects Next.js, so the default settings are right.
4. Add the environment variables and deploy. Each later push to `main` deploys automatically.

### Custom domain

1. In Vercel, open Settings > Domains and add both `yourdomain.com` and `www.yourdomain.com`. Choose to redirect one to the other.
2. At your registrar, create the DNS records that Vercel shows you. HTTPS is set up automatically once they resolve.
3. Set `NEXT_PUBLIC_SITE_URL` to the main address and redeploy.

## Structure

```text
public/                  resume and project screenshots
src/
  app/                   layout, page, SEO files, icons, api/contact
  components/
    layout/              navigation and footer
    sections/            one component per section, plus its parts
    ui/                  shared building blocks
  data/portfolio.ts      all site content
  lib/                   site URL, form validation, active section hook
```
