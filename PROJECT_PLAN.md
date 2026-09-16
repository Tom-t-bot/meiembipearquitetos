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
| Founders' names + CAU registration numbers | **Confirmed** — see Section 10 | — |
| Founders' bios, headshots | Still missing | Studio |
| Studio tagline / manifesto | **Confirmed** — see Section 10 | — |
| Confirmed service scope | **Confirmed**: Residencial, Comercial, Interiores, Paisagismo | — |
| Project naming decision | **Confirmed** — use real names as-is: Mamede, Eduardo, Cabral | — |
| Per-project narrative/concept copy | Missing — only images exist today | Studio |
| Per-project metadata (cidade/estado, área m², ano, status) | Explicitly deprioritized by the studio — not important for v1 | — |
| Final photography vs. renders | **Confirmed** — sticking with renders for v1, no photography timeline | — |
| WhatsApp number, studio email, Instagram handle | **Confirmed** — see Section 10 | — |
| Domain name decision | **Confirmed**: `meiembipe.arq.br` — user registers, connects DNS after Vercel is live | You |
| Norvas font — demo file, needs license or substitute | **Resolved** — Archivo (500, `wdth 125`) confirmed as a close, free, open-license match; see Section 10 | — |
| Brand deck (161MB PDF) — too large to auto-read | Largely superseded by the manifesto text now supplied directly; only revisit if there's *visual* layout guidance in it worth mining | Optional |
| 4 duplicate `01_IMG_PROJETOS*` folders, `.HEIC`/zipped originals | **Done** — see Section 10 for what was found and how it was resolved | — |

---

## 5. Tech stack

- **Framework**: Next.js (App Router) + TypeScript
- **Styling**: Tailwind CSS, theme tokens set to the exact brand hex values
- **Content**: local MDX/JSON per project in the repo — no headless CMS at this scale, zero recurring cost, no extra login for the studio to manage. (If the architects want to edit content themselves without touching code later, revisit a free-tier CMS like Sanity as a Phase 2 upgrade.)
- **Fonts**: Sora (body/UI) + **Archivo** (display/headlines) via `next/font/google`, both fully open-license (SIL OFL) and free for commercial use. Archivo at weight 500 with `font-variation-settings: 'wdth' 125` was visually tested against the actual Norvas demo file and is a close structural match (same geometric squared letterforms, same weight, same proportions) — Norvas itself is dropped, since its only local file is an unlicensed demo cut.
- **Images**: `next/image`, pre-compressed WebP sources, blur placeholders
- **Forms**: WhatsApp deep link + `mailto:` as primary CTAs (free, no backend); if a real form is wanted, a free-tier handler (Web3Forms or Formspree) rather than custom backend
- **Hosting**: Vercel Hobby tier, deployed from GitHub, automatic PR preview deploys
- **Analytics**: Vercel Web Analytics (free tier)

Every choice above avoids a recurring bill and avoids anything that needs a database or persistent server — matching the $0-budget constraint.

---

## 6. Domain & DNS guidance

- **Confirmed domain: `meiembipe.arq.br`** — `.arq.br` is Registro.br's restricted TLD for professionals registered with CAU (Conselho de Arquitetura e Urbanismo), which fits perfectly since both founders have valid CAU numbers. Registered via Registro.br, ~R$40/year.
- **Registered, DNS delegated to Vercel** — Registro.br's nameservers were initially set to a UOLHost "service provider" association that neither of us chose (auto-selected during registration); that was cancelled. The domain's nameservers now point directly to `ns1.vercel-dns.com` / `ns2.vercel-dns.com`, so Vercel owns the whole DNS zone — no manual A/CNAME records needed. Registro.br flagged a ~2h transition window for this to take effect on their end.
- Remaining step: add `meiembipe.arq.br` (and optionally `www.meiembipe.arq.br`) under **Vercel → Project → Settings → Domains** if not already added — Vercel auto-detects the delegated nameservers and provisions DNS + SSL once it shows "Valid Configuration."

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

1. **Foundation** ✅ — scaffold Next.js+TS+Tailwind, wire brand color/font tokens, deploy an empty shell to Vercel to prove the GitHub→Vercel pipeline end-to-end
2. **Content prep** ✅ — consolidate the 4 image folders into one per-project structure, convert HEIC→webp, define the project schema, real studio content wired (no placeholders needed — the studio supplied real copy)
3. **Static pages** ✅ — Home, Sobre, Contato built with real content: manifesto, founders/CAU, services, contact channels
4. **Portfolio** ✅ — Projetos grid + project detail template (credits block, gallery, next/prev nav), wired to Mamede/Eduardo/Cabral
5. **Polish** — in progress: responsive QA done (mobile + desktop breakpoints checked), SEO meta/OG/sitemap/robots.txt/JSON-LD done, accessibility (Esc-to-close menu, focus management) done, analytics not yet wired
6. **Content swap** — remaining gap is just founders' bios + headshots, everything else is real
7. **Launch** — connect the purchased domain once you've registered `meiembipe.arq.br`, verify SSL, final smoke test across devices
8. **Backlog (Phase 2)** — only once there's a concrete need: archive/filter upgrade, blog, testimonials, etc.

---

## 9. Open questions — status

Only one item from the original list is still open:

1. ~~Both architects' full names, CAU registration numbers~~ → **Confirmed**, see Section 10
2. ~~One-line studio positioning/tagline~~ → **Confirmed**, see Section 10
3. ~~Services to list~~ → **Confirmed**: Residencial, Comercial, Interiores, Paisagismo
4. ~~Project naming~~ → **Confirmed**: use real names as-is
5. ~~Narrative copy and exact per-project metadata~~ → **Deprioritized by the studio**, not needed for v1
6. ~~Final photography vs. renders~~ → **Confirmed**: renders for now
7. ~~WhatsApp/email/Instagram~~ → **Confirmed**, see Section 10
8. ~~Norvas license or substitute~~ → **Resolved**: Archivo (free) replaces it
9. ~~Brand deck slides~~ → largely moot now that the manifesto text is in hand
10. ~~Domain~~ → **Confirmed**: `meiembipe.arq.br`

**Still open: architects' bios and headshots.** Everything else needed to proceed is in hand.

---

## 10. Confirmed studio content (reference)

**Manifesto / tagline**
> Meiembipe: Arquitetura que nasce da natureza.

> Acreditamos que a arquitetura nasce do encontro. Entre a terra e o mar. Entre o natural e o construído. Entre o que se sonha e o que se torna real.
> Meiembipe carrega origem. Um nome que vem da história, do território, daquilo que já existia antes de qualquer traço. É mais do que construir — é respeitar, compreender e transformar.
> Projetamos espaços que não são replicáveis. Cada linha, cada escolha, cada detalhe existe por um motivo: traduzir pessoas em forma, em matéria, em experiência.
> Para nós, arquitetura não é apenas estética. É conexão. É inteligência. É responsabilidade com o ambiente e com o futuro.
> Buscamos o equilíbrio entre técnica e sensibilidade. Entre precisão e fluidez. Entre permanência e transformação.
> Criamos com propósito. Executamos com compromisso. E entregamos com verdade.
> Porque acreditamos que bons projetos constroem mais do que espaços — constroem relações, memórias e legados.
> Meiembipe. Arquitetura que nasce da natureza.

This is strong, ready-to-use copy for the Sobre page hero/philosophy section, and the tagline works well as the Home hero line.

**Founders** (bios still pending)
- Matheus Mansur Elias — CAU A128155-0
- João Henrique Garcia Camisão — CAU A313670-1

*(CPFs were provided but are deliberately not stored in this repo or any site content — they're personal tax IDs, not meant for public display, and aren't needed for anything in this plan. Only CAU numbers, which Brazilian architects are expected to display professionally, are used.)*

**Contact**
- Endereço: Rua Vereador Jacob Knabben da Silva, 3050, Pagani, Palhoça/SC
- Email: meiembipearquitetos@gmail.com
- WhatsApp: wa.me/5548984134001
- Instagram: [@meiembipearquitetos](https://www.instagram.com/meiembipearquitetos/)

**Services**: Residencial, Comercial, Interiores, Paisagismo

**Projects** (use real names as-is, no pseudonyms): Mamede, Eduardo, Cabral

**Domain**: `meiembipe.arq.br` (you register + connect DNS after the Vercel deploy is live)

**Project image consolidation (Milestone 2, done)**
The 4 duplicate `01_IMG_PROJETOS*` folders turned out to contain, per project:
- **Mamede**: 4 finished 4K exterior renders (front facade + rear, day + night) — used. Also 4 `.HEIC` phone photos, which turned out to be mid-construction site documentation (scaffolding, workers) — excluded from the site per "stick to renders for now," kept as local raw material only.
- **Eduardo**: 2 exterior renders + 6 interior scene renders (suite, banheiro, closet, sala, escritório) — all used. The "drive-download" `.zip` files in this project's folders are **not renders** — they're ~5.5GB of raw DJI drone survey photos/videos (29 JPGs + 19 MP4s), almost certainly site documentation footage, not curated content. Left untouched, not used on the site.
- **Cabral**: 3 exterior/scene renders + 5 detail renders — all used.

All 20 usable renders were resized (max 2400px) and converted to WebP, now living in `public/projects/<slug>/` and wired up via `content/projects.ts`. Total footprint: ~7.3MB across all three projects.

---

**Status: content unblocked.** Bios are the only remaining gap, and they don't block building real pages — everything else needed for Home, Sobre, Contato, and the portfolio is confirmed.
