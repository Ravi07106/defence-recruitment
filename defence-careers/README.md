# Defence Careers — India

A live recruitment, rank-explorer, and forces portal for the Indian Army, Navy,
Air Force, CRPF, BSF, CISF, ITBP, SSB, and Assam Rifles.

## What's in this folder

- `index.html` — the public site (home, forces, rank explorer, recruitment
  database with filters, about). Fetches live data from `/api/recruitments`.
- `admin.html` — password-gated panel to add / edit / delete recruitment
  listings. Changes are live for every visitor immediately, no redeploy.
- `netlify/functions/recruitments.mts` — API: `GET /api/recruitments`
  (public, seeds the database on first read) and `POST /api/recruitments`
  (admin-only, create).
- `netlify/functions/recruitment-item.mts` — API:
  `PUT /api/recruitments/:id` and `DELETE /api/recruitments/:id`
  (admin-only, update/delete).
- `netlify/functions/admin-verify.mts` — checks the admin key without
  exposing it, used by the admin login screen.
- `netlify.toml` — tells Netlify to publish the root folder and load
  functions from `netlify/functions`.

## Deploying

This project is already linked to a Netlify site:

- **Site name:** defence-careers-india
- **Site ID:** 3ee9c264-a6c2-4576-bcd4-61c4663447ef
- **Live URL:** https://defence-careers-india.netlify.app

To deploy from this folder:

```
netlify login
netlify link --id 3ee9c264-a6c2-4576-bcd4-61c4663447ef
netlify deploy --prod
```

Or drag-and-drop this whole folder onto https://app.netlify.com/drop
(Netlify will detect `netlify.toml` and wire up the functions automatically).

If you'd rather start a fresh site instead of using the one above, just run
`netlify init` from this folder and follow the prompts — the code doesn't
depend on the specific site ID.

## Admin access

- Admin panel: `/admin.html` on your deployed site
  (e.g. `https://defence-careers-india.netlify.app/admin.html`)
- **Admin key:** `i4DZG6p0KxqIMVct`

This key is stored as the `ADMIN_KEY` environment variable on the Netlify
site (Site settings → Environment variables). **Change it** once you've
deployed — generate a new random string, update the env var in the Netlify
dashboard, and use the new value to log into `/admin.html`.

The admin gate is intentionally lightweight (a shared key checked against an
env var) — enough to stop random visitors from editing listings, not a full
user-auth system. If this becomes a public, multi-editor project, swap it for
Netlify Identity or a proper auth provider before handing out access widely.

## Data notes

- The database seeds itself on first load with real, sourced recruitment
  notifications (verified 15 Aug 2026) — not placeholder data. After that,
  all changes come from the admin panel.
- Data lives in **Netlify Blobs**, a persistent key-value store scoped to
  this site — no external database needed.
- There is no automated scraper. Several official portals are session-based
  or change layout without notice, so an unattended scraper failing silently
  would be worse than no data — listings are meant to be verified and
  entered by a person via the admin panel on a regular cadence.

## Stack

Static HTML/CSS/JS frontend, Netlify Functions (TypeScript) for the API,
Netlify Blobs for storage. No build step, no separate backend to host.
