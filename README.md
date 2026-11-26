# Myntra-inspired storefront

A responsive, single-page fashion storefront prototype built with plain HTML, CSS, and JavaScript. It uses a small local product catalog and browser storage so you can try the shopping interactions without a backend.

## Run it with XAMPP

1. Save this project inside XAMPP's web root. For this workspace, the folder is `C:\xampp\htdocs\REA Myntra`.
2. Open **XAMPP Control Panel** and start **Apache**. MySQL is not needed for this frontend prototype.
3. Open this address in your browser: [http://localhost/REA%20Myntra/](http://localhost/REA%20Myntra/).
4. If Apache is using a different port, add that port to the address, for example `http://localhost:8080/REA%20Myntra/`.

You can also open `index.html` directly, but using Apache is closer to how a hosted website behaves.

## Try the storefront

1. Select **Women**, **Men**, **Beauty**, or another department from the navigation or category tiles.
2. Use the filter chips to narrow the product grid. Type in search to filter by brand, product name, type, or category.
3. Change **Sort by** to reorder the visible products.
4. Select a heart to save or remove a product from your wishlist. The heart icon in the header shows saved items.
5. Select a product photo to open its details, choose a size, and add it to your bag. **Add to bag** on a card adds the default size.
6. Open **Bag** in the header to change quantities or remove items.
7. Try the profile and newsletter forms. They show demo messages and do not create accounts or send email.

Cart and wishlist choices are stored in this browser's `localStorage`. Use the browser's site-data controls to clear them and start fresh.

## Project files

- `index.html` — page sections, navigation, product grid mount point, dialogs, and drawer.
- `styles.css` — layout, colors, responsive breakpoints, and interaction states.
- `script.js` — sample products, search/filter/sort behavior, carousel, wishlist, bag, and demo form responses.

## Customize the catalog

1. Open `script.js` in an editor.
2. Edit the objects in the `products` array. Each product has an `id`, `brand`, `name`, `category`, `type`, `price`, `mrp`, `discount`, `badge`, `rating`, and Unsplash photo ID.
3. To use your own product photo, replace `image` with a photo ID that exists on Unsplash, or change `imageUrl()` and the product image field to use a local file path.
4. Keep category values consistent with the filters and category links in `index.html` (`Women`, `Men`, `Footwear`, `Beauty`, `Accessories`, and `Living`).
5. Save the file and refresh the page. No build step is required.

To change the colors, edit the CSS variables at the top of `styles.css`. The page uses Google Fonts and Unsplash images, so those remote assets need an internet connection; the UI and local interactions are served by Apache.

## What is connected

The page is a frontend prototype. It does not call Myntra services or include a product API, payment checkout, real account login, order placement, or email subscription service. The sample catalog and form responses are local demo behavior. Connect your own authorized API and backend to add those features.

## Optional: inspect a live website with REA

REA is an analysis tool, separate from this storefront. Its website tools inspect browser evidence such as page structure, scripts, network metadata, and screenshots. This project does not need REA to run.

1. Install a supported Node.js release and npm. The REA README currently lists Node.js 22.19+, 24.11+, or 26+.
2. In a terminal, run `npx rea-agents setup`, choose Codex, review the setup changes, and restart Codex.
3. Start a separate Chrome-family browser with remote debugging enabled and open the public page you are authorized to inspect. Keep the debugging endpoint on loopback and use a separate browser profile.
4. In the terminal, list the available page targets with `rea list-browser-targets http://127.0.0.1:9222 --json`.
5. Copy the target ID for the page, then inspect it with `rea inspect-web-page http://127.0.0.1:9222 TARGET_ID --observation-ms 1000 --json`.
6. For static analysis of the selected page's JavaScript bundles, run `rea analyze-web-bundle http://127.0.0.1:9222 TARGET_ID --json`.

Replace `TARGET_ID` with the value returned in step 4. REA's browser observation guide documents the exact options, evidence limits, and browser setup. Use it for lawful research on pages you are authorized to examine; a browser capture does not reveal private server-side implementation.
