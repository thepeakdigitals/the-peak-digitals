# The Peak Digitals — website

A fast, simple, professional website for The Peak Digitals (website development, SEO, marketing automation and book production).

Built with **Eleventy** (a static site generator), hosted free on **Cloudflare Pages**, and editable through **Pages CMS** at `/admin`.

---

## The pieces

| Piece | Role | Cost |
|---|---|---|
| **GitHub** | Stores the site's files; every change is saved as a version | Free |
| **Cloudflare Pages** | Hosts the site and connects the domain + SSL | Free |
| **Pages CMS** | The login editor at `yoursite.com/admin` | Free |
| **thepeakdigitals.com** | The domain (registered at Cloudflare) | Already owned |

Flow: **you edit in Pages CMS → it saves to GitHub → Cloudflare rebuilds → the live site updates.**

---

## Edit the site

1. Go to `https://thepeakdigitals.com/admin`
2. Log in (invited by email).
3. Change text, pages, services, projects, testimonials or FAQs.
4. Save — the live site updates in a few minutes.

You can also ask your assistant to edit the files directly.

---

## Work on it locally (optional, for developers)

```bash
npm install     # install the build tool
npm run build   # build the site into _site/
npm start       # build + live-reload preview
```

---

## Structure

```
src/
  _data/          site settings (name, phone, email, social links)
  _includes/      page templates (layouts + partials)
  pages/          Home, About, Services, Projects, Contact, FAQ
  services/       the six services
  projects/       portfolio projects
  testimonials/   client feedback
  faqs/           frequently asked questions
  assets/         logo + styles
public/           robots.txt, headers
.pages.yml        Pages CMS configuration
```

Everything in `src/services`, `src/projects`, `src/testimonials` and `src/faqs`
is editable from the CMS without touching code.
