# Looma storefront

An original, responsive fashion-commerce prototype built with Vite, React and local mock data. It has search suggestions, category and price filters, sorting, product detail pages, size selection, saved pieces, and a browser-local shopping bag. Checkout and payments are intentionally not connected.

## Run locally

From this folder:

```sh
pnpm install
pnpm dev
```

Open the local URL printed by Vite (normally `http://127.0.0.1:5173/`). To create a production bundle, run `pnpm build`.

## Try the shopping flow

1. Search for `men's running shoes` from the header and submit with Enter.
2. Use the Category and Price range filters. Filter values and sorting are reflected in the URL.
3. Choose Price: low to high and open the Stride mesh running shoes product.
4. Select a size and press Add to bag.
5. Open Bag from the header, change quantity, or remove the item.
6. Save a product with its heart button and open Saved to view the wishlist.

Bag and wishlist data live in this browser's localStorage. Clear the `looma-bag` and `looma-wishlist` keys in browser storage to reset the demo.

## Assets and project structure

Product and campaign artwork is original vector illustration authored in `src/components/ProductArtwork.jsx`. The catalog in `src/data/products.js` is mock data; it is not connected to Myntra or any other retailer. No Myntra logos, product photographs, private APIs, payment services, or Unsplash photos are used. This avoids compiling stock images to mimic a similar shopping service; see [Unsplash's guidance](https://help.unsplash.com/en/articles/2612331-why-can-t-i-compile-photos-from-unsplash-to-replicate-a-similar-or-competing-service).

Reusable page components are in `src/pages/`; shared controls, artwork and navigation are in `src/components/`; global responsive styles are in `src/styles.css`.
