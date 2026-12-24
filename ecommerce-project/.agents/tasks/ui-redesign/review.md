# Omnivo aubergine/saffron UI redesign

The change replaces a minimal green-and-white storefront with a three-row fixed header (top bar / main header / category navbar), a hero section, trust badges, a featured-products scroll, and an all-products grid — all in the aubergine (#3B1C4A) and saffron (#FFA62B) palette the brief specified. The two-commit sequence is split cleanly: the main feature commit lays down the full redesign, and the follow-up fixes three small issues flagged in a prior review pass (missing `.header-topbar-right` flex rule, `OrdersPage` margin correction, dead `flex-wrap` on a grid container). Product.jsx was not modified in this change — its styling is fully inherited from the reworked `HomePage.css` and `index.css`.

**Watch for:** TrackingPage still uses the old 90 px margin-top and will render under the new 129 px header (confirmed). `OrdersPage.css` was modified outside the stated scope of files, though the change is a correct and necessary fix.

**Verdict**: NEEDS_CHANGES

---

## High-level view

The header restructure wraps three stacked rows in a `.header-wrapper` with `position: fixed`, making the total height roughly 129 px (topbar ≈27 px + main header 64 px + navbar 38 px). `HomePage` and `OrdersPage` received matching `margin-top: 129px` corrections, but `TrackingPage.css` still has `margin-top: 90px`. Any page routed through the main `Header` component will show content hidden behind the header on that route.

The category navbar uses `/?search=<keyword>` routing — "Electronics" navigates to a text search for the string "electronics". This works as a stub for a future categories API but "New Arrivals", "Best Sellers", and "Sale" links in `.navbar-highlights` will return results only if products carry those exact strings, which is unlikely in a real catalog.

Product.jsx was listed in the task as a file that should be changed (white card, saffron Add to Cart button, ivory image container, deep teal added message), but it was not modified in this PR. The visual result matches the brief because `HomePage.css` applies the styling via scoped selectors, but the component carries no structural changes.

The hero section's "Shop Now" button uses a plain `<a href="/">` which triggers a full page reload inside a React Router SPA, losing any in-memory state on navigation.

---

<details>
<summary>Issues (3)</summary>

1. **TrackingPage header overlap** — `TrackingPage.css` still has `margin-top: 90px`. Pages using the main `Header` component need 129 px. Update `.tracking-page` margin-top to 129px.
2. **Shop Now full-page reload** — `<a href="/">` causes a full page reload in a React Router SPA. Replace with `<Link to="/">` from `react-router` to stay within the client-side router.
3. **OrdersPage.css outside stated scope** — the fix is correct and necessary, but the commit scope claim ("no files outside the six listed") is inaccurate. `TrackingPage.css` was also left out of this fix pass, which is the source of issue 1.

</details>

---

<details>
<summary>Details</summary>

## Three-row fixed header and offset correctness

The new structure stacks three rows under one `position: fixed` wrapper. The CSS comment in `HomePage.css` documents the arithmetic: topbar 27 px + main 64 px + navbar 38 px = ~129 px. `HomePage.css` and `OrdersPage.css` both set `margin-top: 129px`. The fix commit corrected `OrdersPage` from 90 px.

`TrackingPage.css` still has `margin-top: 90px` (confirmed). `TrackingPage.jsx` imports `Header` from `../components/Header`, so it renders the same three-row fixed bar. At 90 px offset, approximately 39 px of page content sits behind the navbar on that route. `CheckoutPage` uses a separate `CheckoutHeader` component and sets `margin-top: 140px`, so it is unaffected.

## Category navbar as search stub

Each category link navigates to `/?search=<keyword>`. `HomePage` feeds this into `/api/products?search=`, so results depend entirely on whether product names in the database contain those keywords. The "New Arrivals", "Best Sellers", and "Sale" links in `.navbar-highlights` will return results only if products carry those exact strings — unlikely in a real catalog. Worth documenting as a known gap rather than a blocker.

## Hero CTA routing

```jsx
<a href="/" className="hero-cta button-primary">Shop Now</a>
```

A plain `<a href="/">` triggers a full page reload — the browser requests the root URL from the server rather than navigating client-side. Any in-memory state (cart, scroll position) is lost. `<Link to="/">` from `react-router` would stay within the router. "View All" correctly uses `href="/#all-products"`, though `<Link to="/#all-products">` would be more consistent.

## Product.jsx scope gap

The task brief listed `Product.jsx` as one of the six files to modify. The diff confirms it was not touched — unchanged since the initial commit. The visual changes work because `HomePage.css` defines `.home-page .add-to-cart-button` with saffron styling and `.home-page .product-image-container` with the ivory background. All four `data-testid` attributes and the full props interface are intact as pre-existing code, not additions in this PR.

</details>

---

<details>
<summary>File map</summary>

| File | What changed |
|---|---|
| `src/components/Header.jsx` | Replaced single-row header with three-row wrapper; swapped logo imports for Omnivo-logo.png; added category navbar |
| `src/components/Header.css` | Full rewrite for three-row layout, aubergine palette, saffron search button, responsive rules |
| `src/pages/home/HomePage.jsx` | Added hero section, trust badges, featured-products slice, all-products grid with section headers |
| `src/pages/home/HomePage.css` | Full rewrite for all new sections; product card white/ivory/saffron styles; responsive grid rules |
| `src/index.css` | Body background → ivory; body text → ink; button-primary → saffron with ink text; focus outline → saffron |
| `src/pages/orders/OrdersPage.css` | margin-top corrected from 90 px to 129 px to clear new header height |

> Full diff: `git diff 14f8212 HEAD`

</details>
