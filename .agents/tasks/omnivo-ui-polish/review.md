# Review: Omnivo UI Polish

**Commit:** e50b83e  
**Files reviewed:** Header.jsx, Header.css, HomePage.jsx, HomePage.css, OrdersPage.css  
**Build evidence:** Commit message records "npm run build — 124 modules transformed, 0 errors (2.11s)" ✓

---

## Requirement Checklist

| # | Requirement | Result |
|---|-------------|--------|
| 1 | Every section uses container max-width 1280px, margin 0 auto, padding 0 24px | **FAIL** — trust-badges section missing (see blocker) |
| 2 | Logo img height 40px, filter brightness(0) invert(1), no bg/border/padding/shadow | PASS |
| 3 | Top bar fully removed from Header.jsx and Header.css | PASS |
| 4 | "My Account" link in main header right section | PASS |
| 5 | margin-top updated from 129px to 102px in both CSS files | PASS |
| 6 | Category bar bg #FBF7F0, link #3B1C4A, hover #FFA62B, active #FFA62B, Sale #C2185B bold, border-top 1px solid #e8e0d8 | PASS |
| 7 | Search SVG circle cx=11 cy=11 r=8, aria-label on input and button | PASS |
| 8 | Hero max-height 320px, no "on Omnivo", no ₹ or $, CSS-only 2×2 grid of rounded squares | PASS |
| 9 | Trust badges: inline SVG icons, no emoji, no subtitle claims, icon color #3B1C4A | PASS |
| 10 | "View All" color #3B1C4A, saffron hover | PASS |
| 11 | Mobile category bar scrollable with hidden scrollbar | PASS |
| 12 | npm run build passed with 0 errors | PASS |

---

## Blocker

### B1 — Trust-badges section not wrapped in a container (Requirement 1)

**File:** `ecommerce-project/src/pages/home/HomePage.jsx`, lines 52–77  
**File:** `ecommerce-project/src/pages/home/HomePage.css`, `.trust-badges` rule

**Evidence:**  
```jsx
<section className="trust-badges">
    <div className="trust-badge">…</div>
    <div className="trust-badge">…</div>
    <div className="trust-badge">…</div>
    <div className="trust-badge">…</div>
</section>
```
The `trust-badges` section renders as a full-width `display: grid` with no `.page-container` (or any equivalent `max-width: 1280px; margin: 0 auto; padding: 0 24px`) wrapper. Every other section — hero (`hero-content page-container`), featured (`page-container` div inside), all-products (`page-container` div inside) — uses the container. The trust-badges strip will span to the full viewport width on wide screens, breaking the alignment requirement that every section uses the unified container.

**Consequence:** On viewports wider than 1280px the four badge cells stretch beyond the content column, misaligning with the rest of the page.

**Correction:** Wrap the four badge divs in a container div:
```jsx
<section className="trust-badges">
  <div className="page-container trust-badges-inner">
    <div className="trust-badge">…</div>
    <div className="trust-badge">…</div>
    <div className="trust-badge">…</div>
    <div className="trust-badge">…</div>
  </div>
</section>
```
Move the grid display rule from `.trust-badges` to `.trust-badges-inner` (or keep it on `.trust-badges` and add a container div solely for the max-width constraint — either approach works). The background/border styling can remain on the outer `section`.

---

## Verdict: CHANGES_REQUESTED
