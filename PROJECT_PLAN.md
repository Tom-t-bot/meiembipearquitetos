# Meiembipe Arquitetos — Website Project Plan (v1)

Produced from [WEBSITE_PROMPT.md](WEBSITE_PROMPT.md). This is the plan only — no code yet. Review Section 9 (open questions) and confirm before build starts.

---

## 1. Sitemap

| Path | Page | Notes |
|---|---|---|
| `/` | Home | |
| `/projetos` | Projetos (portfolio grid) | client-side filter, no backend |
| `/projetos/[slug]` | Project detail | one per project |
| `/sobre` | Sobre (studio + founders) | |
| `/contato` | Contato | |
| `/sitemap.xml`, `/robots.txt` | generated, not content pages | Next.js native support |

Not built in v1 (see Section 3 Phase 2): `/acervo` (full searchable archive), `/blog`, `/imprensa`, `/en/*`.

---

## 2. Section-by-section breakdown

**Home `/`**
1. Header — logo (transparent PNG) + fullscreen overlay menu trigger (grid icon, Marchetti Bonetti pattern)
2. Hero — full-bleed image (or short compressed looping video) from strongest render, studio name + one-line tagline
3. Philosophy teaser — 2–3 sentence excerpt from Sobre, "Conheça o estúdio →"
4. Featured projects — grid/carousel of the 3 current projects (image, name, city, category), links to detail pages
5. Services strip — short list of what the studio does (pending confirmation of scope)
6. CTA band — "Vamos conversar sobre o seu projeto" with WhatsApp + email buttons
7. Footer — logo mark, city, social icons, contact line, © + legal micro-copy

**Projetos `/projetos`**
1. One-paragraph intro framing the kind of work shown (Brasil Arquitetura / Olson Kundig pattern)
2. Filter pills — Todos / Residencial / Comercial / Interiores (client-side; skip if all 3 projects are residential — confirm)
3. Responsive grid — 2 col mobile → 3 col desktop; each card: image, name, city/state, year

**Project detail `/projetos/[slug]`**
1. Back link to `/projetos`
2. Full-bleed hero + gallery (lightbox or horizontal scroll)
3. Title + category tag + location
4. Credits block (trimmed Marchetti Bonetti pattern): Arquitetos, Área, Local, Ano, Status (concluído / em obra / render conceitual), crédito de fotografia/render
5. Narrative paragraph(s) — concept/story
6. Remaining gallery images
7. Next/prev project nav
8. CTA footer — "Gostou? Vamos criar o seu projeto" + WhatsApp button

**Sobre `/sobre`**
1. Pull-quote style philosophy statement
2. Narrative — how the studio started, design approach (2–4 paragraphs)
3. 3–4 core values, short-form (lighter than Marchetti Bonetti's full Missão/Visão/Valores triptych — can expand later)
4. Founders section — 2 cards: photo, name, formação, **registro no CAU** (legally expected for Brazilian architecture firms — confirm), short bio, specialty if any
5. "Como trabalhamos" — optional 3–4 step process strip (briefing → conceito → projeto executivo → obra)
6. CTA → Contato

**Contato `/contato`**
1. Intro line
2. Primary channels — WhatsApp button, email (`mailto:`), Instagram — zero-cost, load-bearing CTAs
3. Simple contact form (nome, email, telefone, mensagem) — nice-to-have, not a launch blocker
4. Service area line — city + region served
5. LGPD micro-copy near the form
6. Map — Phase 2 (adds weight, skip v1)

**Footer (global)** — logo mark, nav repeat, social icons, contact line, © year, CAU numbers, optional "site by" credit.

---

## 3. Feature list

**MVP (v1 launch)**
- Responsive fullscreen nav
- Home, Projetos (+ filter), 3 project detail pages, Sobre, Contato
- WhatsApp/email/Instagram CTAs; simple form optional
- `next/image` optimized, lazy-loaded, responsive images
- SEO basics: per-page meta, **OpenGraph images per project** (important — traffic will mostly arrive via Instagram bio link and WhatsApp shares, so link previews matter)
- Vercel Web Analytics (free tier)
- Favicon/site icons from the logo
- Custom 404 page
- LGPD micro-copy on the form

**Phase 2 (later, don't build now)**
- Full filterable/searchable "Acervo" archive once there are 8–10+ projects
- Blog/Jornal for SEO content
- English version
- Press/awards page
- Newsletter signup
- Google Maps embed
- Segmented contact (BIG-style: "novo projeto" vs. other inquiries)
- Client testimonials
- Careers (low priority indefinitely for a 2-person studio)

---

## 4. Content & asset gaps

| Item | Status | Owner |
|---|---|---|
| Founders' names, bios, headshots, CAU registration numbers | Missing | Studio |
| Studio tagline / positioning line | Missing | Studio |
| Confirmed service scope (residential-only vs. +comercial/interiores) | Missing | Studio |
| Project naming decision — real client surnames vs. invented names (privacy norm in this industry, see Marchetti Bonetti's "Casa Nórdica" style) | Missing | Studio |
| Per-project narrative/concept copy | Missing — only images exist today | Studio |
| Per-project metadata (cidade/estado, área m², ano, status) | Missing | Studio |
| Final photography vs. renders — timeline | Unclear | Studio |
| WhatsApp number, studio email, Instagram handle | Missing | Studio |
| Domain name decision | Pending — user registering separately | You |
| Norvas font — demo file, needs license or substitute | Blocking for display type | You/Studio |
| Brand deck (161MB PDF) — too large to auto-read | Needs manual export of key slides, or a tone/voice summary | You |
| 4 duplicate `01_IMG_PROJETOS*` folders, `.HEIC`/zipped originals | Needs consolidation + conversion to `.webp`/`.jpg` | Mechanical — can be done once approved |

---

## 5. Tech stack

- **Framework**: Next.js (App Router) + TypeScript
- **Styling**: Tailwind CSS, theme tokens set to the exact brand hex values
- **Content**: local MDX/JSON per project in the repo — no headless CMS at this scale, zero recurring cost, no extra login for the studio to manage. (If the architects want to edit content themselves without touching code later, revisit a free-tier CMS like Sanity as a Phase 2 upgrade.)
- **Fonts**: Sora via `next/font/google`; Norvas held back until licensed — use a comparable licensed display face as placeholder
- **Images**: `next/image`, pre-compressed WebP sources, blur placeholders
- **Forms**: WhatsApp deep link + `mailto:` as primary CTAs (free, no backend); if a real form is wanted, a free-tier handler (Web3Forms or Formspree) rather than custom backend
- **Hosting**: Vercel Hobby tier, deployed from GitHub, automatic PR preview deploys
- **Analytics**: Vercel Web Analytics (free tier)

Every choice above avoids a recurring bill and avoids anything that needs a database or persistent server — matching the $0-budget constraint.

---

## 6. Domain & DNS guidance

- Standard choice for a Brazilian studio: **`.com.br` via Registro.br** (~R$40/year, requires CPF/CNPJ). Alternative: `.com` via Cloudflare Registrar (sold at-cost, no markup) or Namecheap (~$10–15/year).
- Consider reserving both `meiembipe.com.br` and `meiembipearquitetos.com.br` if cheap/available, and redirecting one to the other.
- Once purchased: add the domain in **Vercel → Project → Settings → Domains**. Vercel will display the exact current DNS records to add at your registrar (typically an A record for the apex domain and a CNAME for `www`, or you can delegate nameservers to Vercel directly) — use whatever Vercel shows at setup time as the source of truth, not fixed values written here.
- Registro.br validation/propagation can take 24–48h — factor that into launch timing.

---

## 7. SEO / performance / accessibility checklist

**SEO**
- Unique title + meta description per page (PT-BR, includes city + "arquitetura")
- OpenGraph/Twitter card image per project (critical for Instagram/WhatsApp link previews)
- `sitemap.xml` + `robots.txt` (native Next.js support)
- One `<h1>` per page, clean heading hierarchy
- Alt text on every project image
- `LocalBusiness`/`ProfessionalService` JSON-LD with city, for local search

**Performance**
- Compress all images at build time (target well under ~200KB per hero image)
- Lazy-load below-the-fold images
- Keep any hero video short/compressed with a poster fallback, or skip video if it hurts mobile LCP
- Target Lighthouse 90+ on mobile (Performance/Best Practices/SEO)

**Accessibility**
- Check terracota/azul suave text-on-background pairs against WCAG AA contrast (verde escuro on off-white is likely fine)
- Keyboard-navigable fullscreen menu (focus trap, Esc to close)
- Visible focus states, labeled form fields

**Brazil-specific compliance**
- LGPD micro-copy wherever the contact form collects personal data
- CAU registration number display for the responsible architects — confirm requirement/format with the studio

---

## 8. Build milestones

1. **Foundation** — scaffold Next.js+TS+Tailwind, wire brand color/font tokens, deploy an empty shell to Vercel to prove the GitHub→Vercel pipeline end-to-end
2. **Content prep** — consolidate the 4 image folders into one per-project structure, convert HEIC→webp, define the project JSON/MDX schema, placeholder copy wherever real copy is missing
3. **Static pages** — Home, Sobre, Contato built against the section breakdown above, with placeholders
4. **Portfolio** — Projetos grid + project detail template, wired to the 3 existing projects
5. **Polish** — responsive QA, image optimization, SEO meta/OG/sitemap, accessibility pass, analytics wired in
6. **Content swap** — replace placeholders once the studio supplies real bios/copy/metadata
7. **Launch** — connect the purchased domain, verify SSL, final smoke test across devices
8. **Backlog (Phase 2)** — only once there's a concrete need: archive/filter upgrade, blog, testimonials, etc.

---

## 9. Open questions before build starts

1. Both architects' full names, short bios, headshots, and CAU registration numbers?
2. One-line studio positioning/tagline?
3. Services to list — residential only, or also comercial/interiores?
4. Can we publish client surnames (Mamede, Cabral, "Eduardo") as project names, or do we need invented names like "Casa Nórdica" for privacy?
5. Narrative copy and exact metadata (cidade/estado, área, ano, status) for each of the 3 projects?
6. Is final photography coming later, or are the renders the permanent images?
7. WhatsApp number, studio email, and Instagram handle to feature?
8. Norvas license — buy it, or pick a substitute display font?
9. Can you export a few key slides from the 161MB brand deck (or summarize its voice/tone guidance) so it can inform copy and layout?
10. Any domain name(s) already decided, so DNS guidance can be made concrete?

---

**Status: plan complete, awaiting approval.** Once confirmed (or answered as best you can for now), next step is Milestone 1 — repo scaffold and an empty deploy to Vercel to prove the pipeline works before any real design goes in.
