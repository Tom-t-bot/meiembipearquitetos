# Website Design & Build Brief — Meiembipe Arquitetos

Paste this whole document as the opening prompt to whichever AI coding agent builds the site (Claude Code, v0, Cursor, Lovable, Bolt, etc.). If the tool has file access to this repo, tell it so — the asset paths below are real. If it doesn't, the summaries below stand in for the files.

---

## 0. Role & first deliverable

You are acting as a senior web designer and Next.js front-end engineer building a **foundational (v1) marketing/portfolio website** for a small architecture studio. Do not write code yet. Your first deliverable is a **systematic project plan** (spec in Section 6). Wait for explicit approval of that plan before generating any code or visual design.

## 1. About the studio

**Meiembipe Arquitetos** is a two-person architecture studio (a duo of founding architects, one of whom is my brother) based in Brazil. This is their first real website — a professional portfolio to showcase built/rendered work, communicate the studio's design philosophy, and turn visitors into client inquiries (via WhatsApp, email, or a contact form).

**Known facts:**
- Studio name (confirmed from brand files): MEIEMBIPE ARQUITETOS
- Sample work so far is entirely residential (houses/cabins) — confirm with the studio whether commercial/interiors work should also be featured
- Brazilian Portuguese is the primary language

**Facts to confirm with the studio before/during planning (flag these as open questions in your plan, don't block on guessing):**
- Both architects' full names, roles, and short bios/photos
- City/state the studio is based in and the region(s) it serves
- A one-line positioning statement / tagline
- Primary services (residential only? + commercial, interiors, urbanism?)
- Contact channels to lead with (WhatsApp number, email, Instagram handle, phone)
- Whether real client surnames can be used publicly for project names, or whether projects need invented names for privacy (common practice in this industry — see Section 3.1, Marchetti Bonetti uses names like "Casa Nórdica" rather than client surnames)
- Candidate domain name(s) under consideration

## 2. Available material (in this repo)

### 2.1 Brand system — `00_ARQUIVOS_MARCA/`
- **Logo** — `01_LOGOTIPO/`: ~30 lockup variations, split into CMYK (print) and RGB (digital), each with versions with/without background. Use the transparent PNGs in the `PNG - SEM PLANO DE FUNDO` subfolders for web. Editable source: the `.ai`/`.pdf` files.
- **Color palette** — `02_PALETA/` (also `Paleta de Cores - MEIEMBIPE ARQUITETOS.pdf`):
  - Off-white `#d4ccbc`
  - Verde escuro (dark green) `#17221c`
  - Terracota `#885931`
  - Azul suave (soft blue) `#7799b8`
  - Each color ships with a 4-step tint/shade ramp in the PNGs — pull exact values from there rather than guessing.
- **Typography** — `03_TIPOGRAFIA/`:
  - Display face: **Norvas** (expanded). ⚠️ The file is `NorvasDEMO-Expanded-....ttf` — a demo/trial cut. Do not ship it in production. Flag this back to me: we need to either buy a proper web license for Norvas or pick a comparable licensed/free alternative for headings before launch.
  - Body/UI face: **Sora** (full variable family incl. Thin→ExtraBold, this is a normal open-source Google Font) — safe to use as-is, including via `next/font/google`.
- **Pattern** — `06_PATTERN/`: a repeatable brand pattern (source `.ai`/`.pdf` + rendered PNGs). Purpose isn't specified — treat as an optional texture/divider/social-template asset, not a required page element.
- **Brand presentation deck** — `07_APRESENTAÇÃO/Apresentação da Identidade Visual - MEIEMBIPE 2.pdf` (161MB, too large to auto-parse). **Ask me to export a few key slides as images**, or open it manually — it likely contains logo usage rules, voice/tone guidance, and mockups worth mining for positioning language and layout cues.

### 2.2 Project media — `01_IMG_PROJETOS*/`
Currently spread across four similarly-named folders (`01_IMG_PROJETOS`, `01_IMG_PROJETOS 2`, `3`, `4`) that look like partial duplicates/syncs from the same source — **consolidate into one clean folder per project before building**, e.g. `/content/projects/<slug>/`. Three projects currently have media:

| Folder codename | Likely project | Content |
|---|---|---|
| `01_MAMEDE` | House | Exterior renders (front facade, rear, day + night), plus 2 unconverted `.HEIC` phone photos |
| `02_EDUARDO` | "Residência EM" | Interior renders — suite, bathroom, closet, living room, office — plus zipped originals |
| `03_CABRAL` | "Cabana LK" | Cabin renders — hero scene + details |

Notes for the build:
- Several source files are `.HEIC` (iPhone format) or wrapped in `.zip` — convert everything to `.webp`/optimized `.jpg` before use.
- These appear to be **3D renders**, not finished on-site photography — confirm with the studio whether final photography is coming later so we know whether to caption images as renders or swap them post-launch.
- Only 3 projects have media today. Design the portfolio grid/IA so it looks intentional and complete at 3 entries, but scales cleanly to 10–20+ later.

## 3. Inspiration sites — study, don't copy

Study these four studios for **structural and UX patterns only**. Do not reuse their copy, photography, layouts pixel-for-pixel, or code, and don't scrape/download their assets — this must end up as fully original design and content for Meiembipe Arquitetos. Use them to shape the sitemap, section rhythm, and feature list in your plan.

### 3.1 marchettibonetti.com.br — closest reference in scale
Mid-size Brazilian residential/commercial studio. Concrete patterns worth borrowing:
- **Nav**: fullscreen overlay menu (grid icon → Home / Sobre / Projetos / Contato + social icons including a direct `wa.me` WhatsApp link) — clean for a small site with few top-level pages.
- **Portfolio**: `Projetos` grid filterable by category (Todos / Residenciais / Comerciais / Interiores), each card shows project name + city/state + month/year.
- **Project detail page**: a compact credits block — *Autoria* (lead architects), *Equipe de Projeto*, *Área*, *Local*, *Ano de Conclusão*, *Construtora*, *Consultores* (broken out by discipline: elétrico, estrutural, paisagismo, etc.), *Fotografias* (credit) — followed by a short narrative paragraph about the project's concept. This is a strong, professional template to adapt (scaled down — we won't have this much crew/consultant info for every project).
- **Sobre (About)**: philosophy narrative → Missão / Visão / Valores block → team grid (photo + name + role). For a 2-person studio this becomes a simpler founders' bio section.

### 3.2 brasilarquitetura.com — legacy/institutional reference, borrow selectively
45-year-old practice — most of its scale isn't relevant to a v1 site, but two ideas transfer:
- `Projetos` is split into **"Selecionados"** (small curated set) vs **"Acervo"** (full searchable/filterable archive with search box + type filter + year filter). For v1, build the equivalent of "Selecionados" only (3–8 featured projects); leave the IA open to add a full filterable archive later once there are enough projects to justify it.
- `Escritório` / "Nossa História" is framed as a narrative story, not a bullet list — good tone reference for the About page copy.
- Large, full-bleed single hero photo per project detail page.

### 3.3 olsonkundig.com — aspirational only, not v1 scope
A large global practice. Useful only as a north star for later growth:
- Clean editorial typographic hierarchy and a one-paragraph intro atop each project-type listing.
- **Explicitly out of scope for v1**: multi-facet filters (sector/designer/region), a Journal/"Play" editorial section, Careers page, multi-person leadership/team pages. Don't build these now — note them as Phase 2+ in your plan if relevant.

### 3.4 big.dk — aspirational only, not v1 scope
A very large global practice — mostly useful as an example of what to deliberately *not* build yet (multi-office directory, infinite project feed, press/sustainability sections, cmd-K search). One idea worth borrowing in simplified form: segmenting the contact page/CTA by inquiry type (e.g., "Novo projeto" vs. general contact) if it fits a duo studio without feeling oversized.

## 4. Constraints

- **Budget**: effectively $0 recurring.
  - Hosting: **Vercel Hobby (free) tier**, deployed from a **GitHub repo**.
  - No paid CMS, no paid database, no paid form backend. Pick free-tier-safe tools: e.g. content as MDX/JSON/Markdown committed to the repo (no headless CMS needed at this scale), and a free-tier form handler (Formspree, Web3Forms, or a Vercel serverless function that emails via a free-tier transactional email API) or — simplest and free forever — a WhatsApp deep link (`wa.me`) and a `mailto:` as the primary CTAs, with a real form as a nice-to-have.
  - Mind Vercel Hobby's free-tier limits (bandwidth, image optimization, serverless invocations) — pre-compress/resize images at build time rather than relying purely on runtime optimization, and don't add anything that needs a persistent server or database.
- **Domain**: I will register the domain myself — not in scope for you to purchase. Do include in your plan: recommended registrar(s) for a `.com.br` (via Registro.br) and/or `.com`, rough cost, and the exact DNS records needed to point it at Vercel.
- **Content is incomplete**: real case-study copy, architect bios, and final (non-render) photography don't exist yet. Your plan must explicitly list what's missing and who needs to supply it (me / the brother), and propose a sensible placeholder strategy so the build isn't blocked waiting on content.
- **Language**: Brazilian Portuguese is primary. Note in your plan whether/when an English version makes sense (e.g., if the studio wants international clients) — not required for v1.
- **Mobile-first**: assume a large share of visitors arrive from an Instagram bio link on a phone.

## 5. Tech stack (recommendation to validate, not a hard requirement)

Next.js (App Router) + TypeScript + Tailwind CSS, content as local MDX/JSON, `next/font/google` for Sora, deployed on Vercel from GitHub with automatic preview deployments per PR. Push back on any of this in your plan if you think a simpler static approach (e.g. Astro) serves a low-maintenance portfolio site better — optimize for "the brother can barely touch it again after launch," not for extensibility we don't need.

## 6. What I need from you first: a systematic project plan

Before writing any code, produce a written plan covering:

1. **Sitemap** — every page and its URL slug.
2. **Section-by-section breakdown per page** — wireframe-level (what blocks/sections exist and in what order), not visual design.
3. **Feature list**, split into **MVP (v1 launch)** vs **Phase 2 (later)** — be explicit about what you're deliberately deferring and why.
4. **Content & asset gap list** — every piece of missing text/photo/bio, tagged with who needs to supply it.
5. **Tech stack recommendation** — framework, styling, image pipeline, form handling, analytics — each justified against the $0-budget / Vercel+GitHub constraint.
6. **Domain & DNS setup guidance** — registrar options, rough cost, and the DNS records to connect the domain to Vercel once I've bought it.
7. **SEO, performance, and accessibility baseline checklist** for an image-heavy portfolio site.
8. **Build milestones** — the step order you'll follow once the plan is approved.
9. **Open questions for me / the studio** — pull these from Section 1's "facts to confirm" plus anything else you need before building.

Wait for my go-ahead on this plan before generating any code or visual design.
