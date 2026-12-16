# emecafeX — project context

Website for **EME Café** (a real café in Cuba, Instagram: https://www.instagram.com/eme_cafe_), built by **Solvidx**
(software studio, https://solvidx.com) as a gift/proposal to the owners. They also run a market; its site comes later.
Live at **https://emecafe.solvidx.com** (GitHub Pages, repo `solvidx/emecafeX`; the local folder is still called `restaurantx`) until the owners approve it.

## Constraints
- **noindex until approved**: keep the robots meta tags, `robots.txt` and `X-Robots-Tag` headers.
- No server yet. Static site: plain HTML/CSS/JS, no dependencies, no build step. Must load fast on slow connections (Cuba).
- All café content lives in `data/cafe.js`. Use real data only from the owners or their Instagram; keep `[PLACEHOLDERS]` where unknown. Never invent reviews.
- Bookings only open WhatsApp with a prefilled message to the café's number; the site stores no customer data.
- Times use the `America/Havana` time zone.

## Conventions
- Commits: English, Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`), professional tone.
- Git identity for this repo is set locally: `akacrls04`. GitHub org: `solvidx`. Pushes use `gh auth git-credential`.
- The user writes in Spanish; reply in Spanish.

## Solvidx brand (only for the "Web hecha por solvidx" credit)
Identity "Destello": wordmark "solvid" + 4-point sparkle as the x. Space Grotesk (headings) + Inter (body).
Palette: #05070D bg, #0D1526 cards, #5CCBFF accent, #2B6FFF glow, #E6EEF8 text, #8193AD muted.
The café site has its own look (see below), not Solvidx's.

## EME Café look (agreed with the user — do not change without asking)
- **Max 3 colours, from the logo:** black `#121212`, white `#FFFFFF`, wine red `#8E1B1E` (+ greys `#6B6B6B`, `#F2F2F2`, `#E5E5E5`). No sage green, cream, terracotta, gradients of other hues.
- Fonts: Playfair Display (headings) + Archivo (body).
- Style: professional, premium, nothing that looks AI-made or templated. Motion elegant and smooth, never stiff.
- **Mobile first** (most customers open it from Instagram on a phone). Check 360, 390 and 430 px widths.
- Hero: real bar photo (full-bleed on mobile, split with headline on desktop) + wall-phrase marquee. No 3D cup, no decorative manifesto text (the user removed both).
- `#recorrido` ("Un día en EME"): pinned horizontal scroll on desktop, swipe carousel on mobile. Never repeat a photo in adjacent sections.
- Interactivity is wanted: the coffee tab of the menu shows an SVG glass that serves each coffee; `#prepara` ("Prepáralo tú") lets people build a coffee from ingredients. Recipes live in `data/cafe.js` (`receta` on each coffee). The glass layers may use natural coffee tones (like the photos); UI stays in the 3 colours.

## Performance budget (Cuba: slow, expensive mobile data)
- First load under ~800 KB. Photos ≤ 150 KB (JPG q72, ≤1100 px), renders WebP ≤ 110 KB. Lazy-load everything below the fold.
- No frame sequences / videos in the page unless they stay inside this budget (a 120-frame sequence made it 3.2 MB and it was removed).
- Bump the `?v=` number on the CSS/JS links in `index.html` on every deploy (GitHub Pages caches for 10 min).

## Design tools
- Skill **ui-ux-pro-max** (`.claude/skills/ui-ux-pro-max`, from github.com/nextlevelbuilder/ui-ux-pro-max-skill): use its UX rules and checklists, but **its colour palettes never override the 3-colour rule above**.
- 21st.dev components and Motion are React-based: use them as **inspiration** and rewrite in plain HTML/CSS/JS. Do not move this site to React without asking (it would add weight).

## Roadmap: online sales (when there is a server)
Solvidx earns a % of sales made through the site, so every web sale must be measurable.
- **Phase 1 (no server, can ship now):** cart on the site → WhatsApp message to the café with the order and a unique code (`EME-0001`…). Payment stays with the café (cash, Transfermóvil/EnZona QR). Money never passes through Solvidx.
- **Phase 2 (with server):** store every web order (code, items, total, currency, status: new / paid / delivered / cancelled), an owner panel to mark orders paid, and an automatic monthly report "sold via web" used to invoice the commission.
- Only orders with a web code count toward the commission. Agreement in writing: %, which sales, payment date, currency. Preferred model: small fixed monthly fee + lower %.
- Same pattern later for the market (their second business).
