# Myntra public-site REA analysis

**Inspected:** 22 October 2026  
**Viewport:** 1280 × 720 desktop capture  
**Scope:** Public browsing only. No account sign-in, personal details, delivery PIN, checkout, or order submission.

## Executive summary

REA browser captures and a clean browser session were used to inspect Myntra’s homepage, search results for “men’s running shoes,” filtering, sorting, a product page, size selection, bag feedback, and the wishlist sign-in gate. The observed flow worked through **Add to Bag** without signing in or placing an order. The selected Puma shoe was shown at ₹1,119 (MRP ₹3,999, 72% off), with size UK 8 available and “2 left”; after adding it, the page showed “Added to bag,” the bag count became 1, and the action changed to “GO TO BAG.”

Myntra presents a dense desktop fashion storefront: a persistent category/header area, prominent search, large promotions, faceted product listings, price-led product cards, and a detailed product page with inventory and delivery checks. Counts and inventory are live values and changed slightly between captures. No visible search suggestion panel appeared during the recorded 1.5-second suggestion wait, so this only describes that captured state.

This is browser-visible analysis, not a claim about Myntra’s private implementation. REA captured DOM, accessibility, URL, and screenshots; no private API or source bundle was accessed. Framework and backend details remain unknown.

This review verified all **14 PNGs** on disk against their source REA screenshot artifacts. They are real Myntra browser captures, but four are failed/retry states rather than successful evidence of the action suggested by their filenames; those are identified in the audit below.

## Method and boundaries

- REA 6.7.0’s browser-scenario capture workflow was used with a separate, temporary Chrome profile. The installed REA CLI was available, although REA MCP tools were not loaded into this Codex session; the CLI supplied the requested REA browser observations instead.
- A separate clean in-app browser session was used to confirm that selecting the sorted first result opens its product in a new tab. The visible link has `target="_blank"`. The REA product-page screenshot itself was captured by opening the public product URL directly, so it documents the PDP but does not prove the transition from the result card.
- The browser was not signed in. No name, phone number, address, OTP, or PIN was entered. The wishlist flow was stopped at the blank phone-number login page. Bag interaction stopped before checkout.
- An initial headless homepage navigation did not yield a capture; switching to a visible/headful temporary browser produced the successful captures below. One REA checkbox `check` attempt timed out; clicking the visible Puma filter label applied the filter. These were tool/input issues, not Myntra error messages.
- The captured search-result total varied slightly (about 14.6k on the unfiltered query; 985–989 after Puma filtering) between live requests. Treat counts and inventory as time-specific observations.

## Evidence index

Screenshots are stored in `screenshots/`; REA scenario definitions and JSON captures are stored in `rea_evidence/` for reproducibility. Screenshots are the evidence for the visual descriptions; accessibility/DOM captures provide additional text and structure.

| Step | Action and observed result | Observed URL | Screenshot |
|---|---|---|---|
| Homepage | Opened public homepage; header, category nav, search, promotions and brand tiles visible. Footer links were present in the accessibility capture. | `https://www.myntra.com/` | [01-homepage.png](screenshots/01-homepage.png) |
| Search suggestions | Filled “men’s running shoes” and waited 1.5 s. No visible suggestion panel or textual suggestion list appeared in the captured state. | `https://www.myntra.com/` | [02-search-suggestions.png](screenshots/02-search-suggestions.png) |
| Search results | Submitted the query. Result heading, count, facet controls, sort control and four-column product grid appeared. | `https://www.myntra.com/men%27s-running-shoes?rawQuery=men%27s%20running%20shoes` | [03-search-results.png](screenshots/03-search-results.png) |
| Filter | Clicked the visible Puma label. Puma became checked and a selected-filter chip appeared; the result count fell to about 985–989. | `https://www.myntra.com/men%27s-running-shoes?f=Brand%3APuma&rawQuery=men%27s%20running%20shoes` | [04-filter-puma.png](screenshots/04-filter-puma.png) |
| Sort menu | Opened the sort menu and observed seven choices, including recommendation, popularity, discount, price directions, and rating. | Filtered results URL | [05-sort-menu.png](screenshots/05-sort-menu.png) |
| Sort applied | Selected Price: Low to High. The label changed and the URL gained `sort=price_asc`; Puma products appeared from lower prices upward. | `https://www.myntra.com/men%27s-running-shoes?sort=price_asc&f=Brand%3APuma&rawQuery=men%27s%20running%20shoes` | [06-sorted-low-to-high.png](screenshots/06-sorted-low-to-high.png) |
| Product | Opened the public product URL in an REA scenario and captured its details. Separately, a clean browser click on the sorted first card opened a new tab at this URL; its URL/title/content were confirmed live. | `https://www.myntra.com/sports-shoes/puma/puma-men-blue-willow-running-shoes/9064145/buy` | [07-product-details.png](screenshots/07-product-details.png) |
| Size selected | Selected UK 8; the control showed the selection and the page showed “2 left” and a 26.2 cm foot-length fit note. | Same product URL | [08-size-8-selected.png](screenshots/08-size-8-selected.png) |
| Added to bag | Clicked Add to Bag. “Added to bag” appeared, bag count became 1, and the button changed to “GO TO BAG.” No checkout was opened. | Same product URL | [09-added-to-bag.png](screenshots/09-added-to-bag.png) |
| Wishlist gate | Clicked Wishlist. Myntra navigated to Login or Signup with a blank +91 mobile-number field. No information was entered. | `https://www.myntra.com/login?referer=…` | [10-wishlist-login.png](screenshots/10-wishlist-login.png) |

### Screenshot directory audit

All 14 listed files exist. Their SHA-256 hashes match the screenshot bytes stored in the corresponding REA capture JSON. The screenshots visibly show Myntra pages; URL/origin metadata in the REA captures provides additional provenance. “Real capture” does not mean every image proves a successful action: failed attempts and duplicate retry frames are called out below.

| File | Exists | What the image actually shows | Evidence assessment |
|---|---:|---|---|
| `01-homepage.png` | Yes | Myntra desktop homepage: header, promotions, brand tiles and floating offer tab. | Core homepage evidence. Footer is below the captured viewport. |
| `02-search-suggestions.png` | Yes | Homepage with “men's running shoes” in the search field; no suggestion panel is visible. | Supports only “no suggestions visible in this captured state.” |
| `03-search-results.png` | Yes | Unfiltered results, showing 14,620 items, filters, sort and product cards. | Core search-results evidence. |
| `04-filter-attempt.png` | Yes | Unfiltered results, with Puma unchecked; this was captured around a failed REA checkbox action. | Genuine browser screenshot, but **not** evidence that the filter was applied. |
| `04-filter-puma.png` | Yes | Puma checked, selected chip visible, and 985 items shown. | Core filter evidence. |
| `05-sort-menu.png` | Yes | Filtered listing with the sort options menu open. | Core evidence for available sort choices. |
| `06-sorted-low-to-high.png` | Yes | Filtered listing with Price: Low To High selected; menu remains open; visible cards begin at ₹1,119, ₹1,349, ₹1,359, ₹1,399. | Core sort-state evidence. |
| `07-product-details.png` | Yes | Puma product page, image gallery and top of its detail panel. | Core PDP screenshot; it was captured by direct URL, not the result-card click. |
| `08-size-8-selected.png` | Yes | Size 8 selected with “2 left” and 26.2 cm fit note. | Core size-selection evidence. |
| `09-added-to-bag.png` | Yes | “Added to bag” toast, bag badge 1 and “GO TO BAG” button. | Core add-to-bag evidence. |
| `10-wishlist-login.png` | Yes | Login or Signup screen with blank mobile-number field. | Supports the observed wishlist sign-in gate; no details were entered. |
| `11-open-product-retry.png` | Yes | Filtered and sorted results page; product page did not appear. | Failed navigation capture; not product-page evidence. |
| `12-open-first-observed-product.png` | Yes | Same filtered and sorted results page. | Duplicate of `11-open-product-retry.png`; not product-page evidence. |
| `12-product-page-ready.png` | Yes | Same filtered and sorted results page. | Pixel-identical duplicate of the two prior retry screenshots; despite its name, not product-page evidence. |

The three `11`/`12` retry files have identical SHA-256 hashes. They are retained as an audit trail, not used to support the product-page claim. The product page is supported by `07-product-details.png` and its direct-URL REA capture; the result-card-to-new-tab transition was separately verified in the browser.

REA evidence IDs: homepage `ev_20ee89e76ad4ddcce4c8ca46b92408ea3155209f2031fe0857cd8ae80f880926`; search `ev_2eea6bd68a035497d39e11fb8f8662610ba5371c05b1a8c387072f6e09c6f012`; Puma filter `ev_6f29707c355c646bf9dd679e63ba0ab7f1a8377e0a3ea2bfe013350e45a87e2e`; sort `ev_a036f08fc0c6c11556a6e3377b5b635468d9c20814b4029b975af36fd661d4e4`; product `ev_ab8c6c5a242daefe97b024af6bc15e01128556e46805f5fe640122592e95b9a8`; size/add-to-bag `ev_827a76f539fac99566548a9033a1e4bcbd6742ef190cbc109977571487b0b492`; wishlist `ev_7abbc93130fa3c88cf8cb051811710a5617b5e5087138825e25167c0eb53848a`.

## Site structure and visual observations

### Homepage

- A broad white desktop header groups the Myntra wordmark, department links (Men, Women, Kids, Home, Beauty, Genz, Studio), a wide search field, and Profile, Wishlist, and Bag actions.
- Large promotional artwork occupies the upper page, followed by promotional/brand tiles and category-led shopping content. A floating offer tab is visible in the homepage capture; the notification bell appears in the results capture, not the homepage screenshot.
- The visual style uses a mostly white canvas, dark compact navigation text, pink/red accents and large image-led sale panels. The page is information-dense, with a horizontal header and tightly grouped shopping entry points.
- The accessibility capture exposes footer groups for online shopping, useful links, customer policies, app links, social accounts, guarantees/returns, popular searches, and company information. A separate footer screenshot was not captured.

![Myntra homepage capture](screenshots/01-homepage.png)

### Search and results

- Search was entered into the header field and submitted with Enter. The route uses a readable category/search slug and a `rawQuery` parameter.
- No textual autocomplete suggestions or open suggestion panel were visible after the recorded 1.5-second wait. A route-like link without visible text appeared in the accessibility/DOM capture; it is not enough to establish a working suggestion menu.
- Results show breadcrumbs and a result count, a left-side filter rail, additional horizontal facets, a sort menu and a multi-column card grid. In this desktop capture the grid has four columns.
- Left filter groups included Brand, Price, Color and Discount Range. Horizontal category facets included Arch Type, Bundles, Cleats, Country of Origin, Cushioning and Fastening, with more behind “+12 more.”
- Product cards included a product image, rating and rating count, brand, product name, current price, struck-through MRP, discount percentage and sometimes an AD marker. Examples in the captured listing included Puma, HRX, Reebok and other shoe brands.
- Selecting Puma added a checked state and selected-filter chip, changed the query URL, and reduced the result count. The sort menu showed Recommended, What’s New, Popularity, Better Discount, Price: High to Low, Price: Low to High and Customer Rating. Selecting low-to-high updated the URL and ordering.

![Search field with query and no visible suggestions](screenshots/02-search-suggestions.png)

![Search results capture](screenshots/03-search-results.png)

![Puma filter applied](screenshots/04-filter-puma.png)

![Sort options](screenshots/05-sort-menu.png)

![Price sort applied](screenshots/06-sorted-low-to-high.png)

### Product page and interactions

- The selected product page has a breadcrumb trail, a multi-image gallery, and a detail column containing brand, title, rating, price, MRP, discount, size choices, Add to Bag, Wishlist and delivery options.
- Observed product: Puma Men Blue Willow Running Shoes, rating 4.1 from 267 ratings, ₹1,119 against ₹3,999 MRP (72% off), including taxes.
- Sizes 6, 7, 9, 10 and 11 appeared unavailable/crossed out in the capture. Size 8 was selectable and showed “2 left”; after selection, the page also showed “To Fit Foot Length - 26.2cm.”
- Delivery lookup requires a PIN code. The page stated that a PIN is needed to check delivery time and Pay-on-Delivery availability; none was entered. It also showed 100% Original, possible Pay on Delivery, and easy 14-day returns/exchanges.
- Product details described a blue mid-top running shoe with lace-up detail, mesh upper, cushioned footbed and textured/patterned outsole. The specifications included Running, Lace-Ups, Mid-Top, No Cleats, Medium cushioning, Road Running, Medium distance and a three-month warranty. Care text said mesh and wipe with a clean, dry cloth.
- The page included offers, ratings/reviews, seller information (Omnitech Retail), Similar Products, Customers Also Liked, and the site footer. Similar Products contained running shoes; Customers Also Liked also included socks, apparel and accessories.
- Add to Bag succeeded without a login prompt in this observed session. Wishlist routed to a login/signup screen. This difference is limited to the tested product/session and should not be generalized to every product or account state.

![Product details](screenshots/07-product-details.png)

![Size 8 selected](screenshots/08-size-8-selected.png)

![Add-to-bag confirmation](screenshots/09-added-to-bag.png)

![Wishlist login gate](screenshots/10-wishlist-login.png)

## Verified browsing flow

```mermaid
flowchart LR
  H[Homepage] --> S[Search: men's running shoes]
  S --> R[Results list]
  R --> F[Apply Puma brand filter]
  F --> O[Sort price low to high]
  O --> P[Open first Puma product in new tab]
  P --> Z[Select size UK 8: 2 left]
  Z --> B[Add to Bag: confirmation and count 1]
```

The result card opens in a new tab (`target="_blank"`), so the results tab remains available for return navigation. The REA click capture initially stayed on results; the clean browser-visible click opened the second tab, and its URL/title/content were confirmed. The final bag state was confirmed in the REA capture. No order was submitted.

## UI inventory (visual groupings; production component boundaries are unknown)

| Component | Evidence and role |
|---|---|
| Global header and category navigation | Repeated at homepage, results and PDP; department links, search, Profile, Wishlist and Bag. |
| Search field | Accepts a text query and submits to a query/category route. Suggestions were not visible in the captured state. |
| Promotion and brand sections | Image-led home sale panels and brand/category tiles. |
| Breadcrumbs | Present on results and product pages and link to parent categories. |
| Filter rail and facet row | Brand/price/color/discount controls at left; category/product attributes across the results top. Selected filters are represented in the UI and URL. |
| Sort menu | Opens a list of seven observed sort choices; selected sort is reflected in label and query URL. |
| Product card and grid | Product image, rating, brand, title, prices/discount in a four-column desktop grid. A card-level wishlist affordance was not verified in the captured, non-hovered state. |
| Product gallery | Image-led multi-image display for the selected product. |
| Product detail panel | Brand/name, rating, price, stock/size controls, delivery PIN check, offers and purchase actions. |
| Detail sections | Product details, material/care, specifications, ratings/reviews, seller, similar items and cross-category recommendations. |
| Bag feedback | Add action produces a toast/state change and updates the header bag count. |
| Login gate | Wishlist interaction led to a login/signup form requiring a mobile number. |
| Footer and floating controls | Policy/information link groups, app/social destinations, guarantees, popular searches, offer tab and notification control. |

## Observed limitations and unverified behavior

- Mobile/responsive behavior was **not tested**. Findings and the four-column grid apply only to the 1280 × 720 desktop viewport.
- Search suggestions were not visible during the single captured 1.5-second wait; other timing/query states may differ.
- No dedicated screenshot of the footer was made, though its link groups and text were present in the homepage and product-page accessibility captures.
- Delivery estimates were not checked because doing so requires a postal PIN. No login, wishlist save, checkout, payment, or order flow was attempted.
- No empty search, no-results state, explicit loading skeleton, network error, or site error was observed in the successful run. A failed REA capture/action is tooling evidence, not evidence of a Myntra site error.
- Product availability, counts, prices, promotions, and review values may change. The recorded details are a snapshot, not durable catalog facts.

## Review recheck and evidence reconciliation

On 22 October 2026, the live filtered/sorted results URL was reopened in a clean in-app browser. The page showed the Puma filter active, Price: Low To High, and 985 items. The first card was Puma Men Willow IDP Sports at ₹1,119 (MRP ₹3,999, 72% off), linking to the observed product URL. Clicking that card opened a second tab; the new tab title and URL identified the Puma Men Blue Willow Running Shoes PDP. The PDP showed ₹1,119 and a size-8 option with “2 left.” This recheck confirms the current public UI path and destination; it does not make live inventory/count permanent.

The existing `09-added-to-bag.png` is the REA screenshot taken immediately after the add action and visibly shows the toast, bag badge and button change. Add-to-bag was not repeated during this review. The screenshot/REA capture is the evidence for that interaction.

Screenshot/report mismatches found and corrected here: `04-filter-attempt.png` did not show a selected filter; the three product-opening retry files stayed on results and are duplicates; the PDP screenshot is direct-URL evidence rather than a transition screenshot; and the notification bell is evidenced on results rather than in the homepage frame. The footer is text/accessibility evidence only, without its own screenshot.

## Facts versus technical hypotheses

**Observed:** URLs change when searching, filtering and sorting; filter and sort state appeared in query parameters. The result card link points to a product URL and opens a new tab. The page exposed visible controls and content described above. REA captured accessibility/DOM evidence and screenshots.

**Hypothesis:** The visible URL parameters likely encode shareable/searchable listing state. The repeated page shell suggests shared header/footer components in the production site. The changing UI and stateful controls imply client-side JavaScript, but these observations do not identify a framework, component library, server architecture, inventory API or data model. Those internals were not verified and should not be copied or assumed.

## Readiness for implementation

The findings are ready to guide an **original desktop-first browsing prototype**: the core search → filter → sort → product → size → bag journey has visible evidence. They are not a complete responsive or production specification. Before attempting a close layout match or production commerce behavior, capture mobile/tablet layouts and the footer, test autocomplete under more queries/timings, and define the intended account, delivery, inventory and checkout rules using your own authorized data and services.

## Recommendation for an original React storefront

Build a distinct fashion-commerce interface with original naming, colors, typography and licensed/original product imagery. Reuse the interaction patterns (search, facets, sort, product detail, size availability and bag feedback), not Myntra’s branding, proprietary source, or private services.

### Proposed project structure

```text
src/
  app/
    App.tsx
    routes.tsx
  components/
    SiteHeader.tsx
    CategoryNav.tsx
    SearchBox.tsx
    FilterSidebar.tsx
    FacetBar.tsx
    SortMenu.tsx
    ProductGrid.tsx
    ProductCard.tsx
    ProductGallery.tsx
    SizeSelector.tsx
    BagDrawer.tsx
    SiteFooter.tsx
  pages/
    HomePage.tsx
    SearchPage.tsx
    ProductPage.tsx
  data/
    products.ts
  state/
    bag-context.tsx
    wishlist-context.tsx
  styles/
    tokens.css
    global.css
```

### Step-by-step implementation guide

1. **Create the React app and visual system.** Use Vite with React and TypeScript. Define original design tokens for colors, spacing, type scale, borders and breakpoints. Start with semantic HTML and keyboard-visible focus styles.
2. **Create a mock catalog.** Give each local product an ID, brand, category, title, image paths, price, MRP, rating, review count, colors, sizes/stock and detail fields. Use original or licensed imagery; do not hotlink Myntra product photos.
3. **Build the shared shell.** Implement `SiteHeader`, category navigation, search, breadcrumb and footer once, then reuse them on home, results and product routes.
4. **Implement search and suggestions.** Filter mock data by product name/brand/category. Show an accessible suggestion list for non-empty input, support keyboard navigation and Enter, and make the no-results state explicit.
5. **Implement results, filters and sorting.** Add brand, price, color and discount filters plus sort options. Derive the visible list from catalog + URL parameters so the state survives refresh and can be shared. Use checkboxes with clickable labels and announce result-count changes accessibly.
6. **Build cards and product details.** Keep product cards reusable; show image, rating, price and discount. On the detail page add a gallery, stock-aware size buttons, description/specifications, and a clear unavailable-size state.
7. **Add a local shopping bag.** Use React context or a small state store and `localStorage` for the demo bag. Require a selected in-stock size, then update bag count and show a confirmation. Keep the demo checkout clearly local and non-payment.
8. **Make it responsive.** At tablet width collapse the desktop filter rail into a filter drawer; at mobile reduce the grid to two columns, simplify the header, and make size/bag actions touch-friendly. Test at desktop, tablet and phone widths.
9. **Verify the journey.** Walk Home → Search → Filter → Sort → Product → Size → Add to Bag. Check keyboard controls, selected filter chips, URL state, empty results, unavailable sizes and narrow layouts.

## Existing workspace implementation

This workspace already contains a separate Myntra-inspired plain HTML/CSS/JavaScript demo in `index.html`, `styles.css` and `script.js`; its instructions are in `README.md`. It uses mock products and local browser storage and does not call Myntra services. This analysis did not overwrite those files. The React structure above is a recommended migration/next implementation, not a description of the live site’s code.

## REA references

- [REA browser observation guide](https://github.com/morluto/rea/blob/main/docs/browser-observation.md)
- [REA browser scenario contract](https://github.com/morluto/rea/blob/main/docs/browser-scenario-contract.md)
- [REA repository and setup](https://github.com/morluto/rea)

