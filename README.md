HEAD
# Friends Event Management — Website

Static HTML/CSS/JS website for Friends Event Management, Dharashiv (Osmanabad), Maharashtra.

## What's inside

```
index.html              Homepage (Hero, About, Services, Function Halls, Gallery preview,
                         Packages, Why Us, Testimonials, Contact form + map)
gallery.html             Full filterable photo gallery with lightbox (37 real event photos)
privacy-policy.html      Privacy Policy
terms.html               Terms & Conditions
robots.txt               Search engine crawl rules
sitemap.xml              XML sitemap for Google Search Console
vercel.json              Deployment + caching config for Vercel
css/style.css            Shared stylesheet (royal purple / gold / white theme)
js/main.js               Nav menu, WhatsApp form, gallery filter, lightbox
images/                  Real event photos, organized by category
  wedding/               19 wedding stage decoration photos
  namkaran/              9 naming-ceremony (बारसे) decoration photos
  catering/              6 catering/food photos
  gallery/               3 general decoration photos
  thumbs/                Compressed thumbnails used in grids for fast loading
```

## What was done with your uploaded photos

- 42 original photos reviewed individually.
- 5 removed: one had a different company's branding/phone number on it, one was an
  Instagram-story screenshot, two had a watermark band that couldn't be cropped without
  cutting into the photo itself.
- Remaining 37 had any camera/app watermark band cropped off, then resized and compressed
  for fast web loading (full site is ~6.9 MB, mobile-friendly).

## Deploying to Vercel (free)

**Option A — no coding tools, drag and drop:**
1. Go to [vercel.com](https://vercel.com) and sign up (free).
2. Click **Add New → Project → Deploy without Git** (or "browse" to upload a folder).
3. Drag in this whole folder (or the unzipped contents).
4. Click Deploy. Vercel gives you a live `*.vercel.app` URL immediately.
5. Later, go to Project → Settings → Domains and add `friendsevent.in` once you buy the domain.

**Option B — with GitHub (recommended for future edits):**
1. Create a new GitHub repository and push this folder to it.
2. In Vercel, click **Add New → Project → Import Git Repository**, pick the repo.
3. Framework preset: choose **Other** (this is plain static HTML, no build step needed).
4. Deploy.

## Buying and connecting a domain

1. Buy `friendsevent.in` from any registrar (GoDaddy, BigRock, Namecheap, etc.).
2. In Vercel → Project → Settings → Domains, add `friendsevent.in`.
3. Vercel will show you DNS records (usually an A record or CNAME) — add those in your
   registrar's DNS settings.
4. Wait a few hours for DNS to update; Vercel auto-issues a free SSL certificate (https).

## After going live

- Submit `https://friendsevent.in/sitemap.xml` in **Google Search Console** so Google indexes
  all pages quickly.
- Create/claim a **Google Business Profile** for "Friends Event Management" with the same
  address and phone number used on the site — this is the single biggest factor for ranking
  in local searches like "event management Dharashiv."
- Keep the WhatsApp number (9860979884) consistent everywhere — Search Console, Google
  Business Profile, and the website — since mismatched numbers hurt local SEO.

## Editing content later

Everything is plain HTML — open any `.html` file in a text editor and change the text directly.
No build step, no `npm install`, nothing to compile. Just edit and re-upload/redeploy.

# friends-event-management

