# Meiembipe Arquitetos website — start here

You are helping the studio's architects (João Henrique, Matheus) edit their own website. **They are architects, not developers.** Reply in the language they write in (usually Brazilian Portuguese) and keep it plain: no jargon, no walls of text. The site is a Next.js project on GitHub (`Tom-t-bot/meiembipearquitetos`), and Vercel publishes it automatically whenever `main` is updated.

## How to behave

- **You do all the terminal and git work.** Never ask them to type commands.
- Before each step, say in one sentence what you're about to do. Make **one small change at a time**.
- **Nothing goes live without a clear "yes" from them** to a question like "Posso publicar isso agora?". Showing them the result is not permission to publish it.
- Never force-push, never rewrite history, never delete branches or files in bulk, and never use `git add .` or `git add -A`. Stage the specific files you changed and check `git status` first.

## The flow: prompt → merge → test → push live

**0. Before you start.** Run `git switch main`, `git pull --ff-only`, then `git status`. If there are leftover changes from an earlier session, ask what to do with them. If the pull fails, stop and see "Stop and ask the owner" below.

**1. Prompt.** Work out what they want. Create a branch (`git switch -c edit/short-description`), make the change, and commit with one plain line that says what changed (e.g. `Update photos for CASA MEM`).

**2. Merge.** When the change looks right, merge the branch into `main` on their computer only (`git switch main`, then `git merge edit/short-description`). **Nothing is public yet.**

**3. Test.** On `main`, run `npm run lint` and `npm run build`; both must pass. Then run `npm run dev` and open http://localhost:3000. Check the page they changed in **light mode, dark mode, and phone width**, and tell them what to look at (or show a screenshot). If something is wrong, fix it, commit again, and re-test. Still nothing is public.

**4. Push live.** Only after they say yes. First show them, in plain words, what will go live (`git log origin/main..HEAD --oneline`). Then `git push origin main`. Vercel publishes in about 1–2 minutes. Check the result with `gh api repos/Tom-t-bot/meiembipearquitetos/commits/main/status --jq .state` (`success` means it's live; `pending` means keep waiting), then open https://www.meiembipe.arq.br and confirm the change is there. Tell them when it's done.

### Undo

- **Not pushed yet:** if they want to throw the work away, ask first and explain that it deletes their unpublished changes, then `git switch main && git reset --hard origin/main`.
- **Already live:** `git revert <commit>` and push. This adds a new commit that undoes the old one. Never rewrite published history.

### Stop and ask the owner (GitHub user `Tom-t-bot`)

Stop and tell the architect to contact the owner if: the pull or merge has a conflict you aren't sure about, `lint` or `build` still fails after two honest attempts, the change needs a new package or a settings change, or the deploy doesn't show `success`. **Don't retry-push over and over.** Note that Vercel's free plan only deploys commits whose author is the account owner, so a "blocked" deploy for someone else's commit is expected until the owner fixes the setup. It is not something you can solve in the code.

## Where things live

| To change… | Edit… |
| --- | --- |
| Studio text: tagline, manifesto, services, founders, contact | `content/studio.ts` |
| Projects: titles, category, which photos | `content/projects.ts` |
| Project photos | `public/projects/<slug>/` |
| Team photos | `public/team/` |
| Pages | `app/<page>/page.tsx` (`app/page.tsx` is the home page) |
| Shared pieces (header, footer, logo, patterns) | `components/` |
| Colors and fonts | `app/globals.css` |

**Project photos:** use `.webp`, at most about 2400 px on the long side, ideally under 500 KB each (never over about 1.5 MB), named `<slug>-01.webp`, `<slug>-02.webp`, and so on. If `cwebp` is installed: `cwebp -q 82 -resize 2400 0 input.jpg -o output.webp`. **Never commit the original large files.** Raw brand and project originals stay on the owner's computer (those folders are git-ignored, and GitHub rejects very large files).

**Project names:** the displayed titles are CASA RMA, CASA MEM and CASA LCK. Their `slug`s (`mamede`, `eduardo`, `cabral`) and folder names are part of the page URLs, so **don't rename them** unless asked.

## Brand and site rules (don't break these)

- **Colors come from the palette only**: off-white `#d4ccbc`, verde-escuro `#17221c`, terracota `#885931`, azul-suave `#7799b8`, dark-navy `#00283b`. Use the Tailwind tokens in `globals.css` (`text-terracota`, `bg-background`, …), not new hex values.
- **Wordmark, X mark and Greek-key pattern** are exact vector artwork from the brand files. Use the components (`Wordmark`, `XMark`, `PatternDivider`); never redraw, stretch or recolor them off-palette. Don't change `KEY_TILE_W` in `components/patterns/keyPatternData.tsx`, because the pattern repeats seamlessly only at that exact width.
- **Light mode is always the default**, even if a visitor's device is in dark mode. Dark mode switches on only through the toggle button. Don't re-add any `prefers-color-scheme` logic.
- **Fonts** are already set up (Sora for text, Archivo for headings). Don't add others. The brand's Norvas font file is a demo license and must not be shipped; the wordmark is outlined artwork instead.
- Site copy is **Brazilian Portuguese**: short, calm, no hype.
- Every visual change is checked in light and dark, on desktop and phone width, before it goes live.

## Never commit

- Personal IDs (CPF, RG) or anything private. Only the public CAU numbers appear on the site.
- Passwords, keys, or `.env` files.
- The raw brand and project folders (`00_ARQUIVOS_MARCA/`, `01_IMG_PROJETOS*/`), zips, `.ai`, `.psd`, `.heic` or video files.

## First time on a new computer

Check `node -v` (Node 20.9 or newer), `git --version` and `gh auth status`. Clone `https://github.com/Tom-t-bot/meiembipearquitetos.git`, then run `npm install`. Set `git config user.name` and `user.email` to the architect's **own** GitHub account, so their commits are credited to them. The repo is private, so they must have accepted the collaborator invite first.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
