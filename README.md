# Artist portfolio starter

A multilingual (English/Czech) artist portfolio built with Astro, Pages CMS and GitHub Pages.

## What is included
- Responsive Scandinavian-inspired design
- Works grid with category filter
- Individual artwork pages
- Exhibition archive
- English and Czech URL sections (`/en/` and `/cs/`)
- Pages CMS configuration for paintings and exhibitions
- GitHub Actions deployment workflow

## First setup
1. Create a free GitHub account at https://github.com/join. Choose a username and verify your email address.
2. Create a public GitHub repository (for example, `portfolio`) and upload these files.
3. In GitHub, open Settings → Pages and set Build and deployment → Source to **GitHub Actions**.
4. In `astro.config.mjs`, replace `https://example.com` with the final custom domain. For a GitHub Pages custom domain, do not set Astro's `base` option.
5. Add the same domain in GitHub Settings → Pages and configure the DNS records at your domain registrar using GitHub's current instructions.
6. Add a `public/CNAME` file containing only the domain name, e.g. `www.example.com`.
7. Commit and push. The workflow builds and deploys the site.
8. Visit https://app.pagescms.org/, sign in with GitHub, install the Pages CMS app for the repository and open the project. The `.pages.yml` file configures Paintings and Exhibitions.
9. Replace the sample content and upload real images.
10. To let the second person edit the site, open Collaborators in Pages CMS and invite them by email. They do not need a GitHub account; they will receive access to edit the content and media configured in the CMS.

## Run locally (optional)
Install Node.js LTS, then run:

```sh
npm install
npm run dev
```

Open the local address printed in the terminal. To check a production build, run `npm run build`.

## Multilingual content
This starter currently includes English (`en`) and Czech (`cs`) as examples. For translated artwork or exhibition text, create one entry per language and keep the same image and artwork details. The current starter has English (`en`) and Czech (`cs`) URL sections. Navigation labels live in `src/data/i18n.ts`. To use different languages, update the language list and labels in that file, the `language` field options in `.pages.yml`, and the language schema in `src/content.config.ts`.

## Important before launch
- Replace `ARTIST NAME` and all placeholder copy.
- Replace `hello@example.com` in `src/pages/[lang]/contact.astro`.
- Replace the example content and sample image paths with real photographs.
- Add a `public/CNAME` file only when the domain is known.
- The current starter has no consent banner, analytics or contact form backend. The contact page uses an email link.

## Image guidance
Use well-lit, colour-accurate photographs. Keep originals backed up separately. For the website, use optimized JPG or WebP images, ideally around 1800–2400 px on the longest edge.
