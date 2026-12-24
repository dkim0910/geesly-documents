# Geesly

**Geesly** is a dating app — meet new people, match, and chat. This is the
official website and help center.

👉 **Visit us at [geesly.net](https://geesly.net/)**

## What you'll find here

- **[Home](https://geesly.net/)** — what Geesly is and how to get the app
- **[About](https://geesly.net/about.html)** — our story and what we're about
- **[Safety Tips](https://geesly.net/safety.html)** — how to stay safe while dating
- **[Guides](https://geesly.net/guides.html)** — tips for making the most of Geesly
- **[Privacy Policy](https://geesly.net/privacy.html)** — how we handle your data
- **[Terms of Service](https://geesly.net/terms.html)** — the rules for using Geesly
- **[Delete Your Account](https://geesly.net/deletion.html)** — remove your account and data

## Need help?

Reach us anytime at **geesly@nelera.net** and we'll get back to you.

## For developers

Plain HTML pages, no framework, no build step for the pages. Every public page
uses one stylesheet, `lib/site.css`, and the drawings in `lib/images/art.svg`.
`admin.html` is the exception: its CSS is written by hand inside the file.

```bash
npm run dev             # serve the site locally at http://localhost:8080
npm run build:sitemap   # regenerate sitemap.xml (lastmod from git — run after committing)
```

Pushing to `main` publishes to [geesly.net](https://geesly.net/) via GitHub
Pages; there is no CI step. Each page is standalone, so shared markup (nav,
footer, analytics, meta) has to be changed in every file. The questions on the
home page also stand in its `FAQPage` data in the head: change both together.

---

<sub>This site is hosted on GitHub Pages.</sub>
