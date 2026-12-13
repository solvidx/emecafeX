# emecafeX — project context

Website for **EME Café** (a real café in Cuba, Instagram: https://www.instagram.com/eme_cafe_), built by **Solvidx**
(software studio, https://solvidx.com) as a gift/proposal to the owners. They also run a market; its site comes later.
Served from a subdomain of solvidx.com (planned: `emecafe.solvidx.com`) until the owners approve it.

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
The café site has its own look (cream, espresso, caramel; Fraunces display), not Solvidx's.

## Roadmap: online sales (when there is a server)
Solvidx earns a % of sales made through the site, so every web sale must be measurable.
- **Phase 1 (no server, can ship now):** cart on the site → WhatsApp message to the café with the order and a unique code (`EME-0001`…). Payment stays with the café (cash, Transfermóvil/EnZona QR). Money never passes through Solvidx.
- **Phase 2 (with server):** store every web order (code, items, total, currency, status: new / paid / delivered / cancelled), an owner panel to mark orders paid, and an automatic monthly report "sold via web" used to invoice the commission.
- Only orders with a web code count toward the commission. Agreement in writing: %, which sales, payment date, currency. Preferred model: small fixed monthly fee + lower %.
- Same pattern later for the market (their second business).
