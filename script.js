const products = [
  { id: 1, brand: "SASSAFRAS", name: "Relaxed fit cotton shirt", category: "Women", type: "Tops", price: 899, mrp: 1799, discount: 50, badge: "Just in", rating: 4.7, image: "photo-1541099649105-f69ad21f3246" },
  { id: 2, brand: "HIGHLANDER", name: "Everyday textured overshirt", category: "Men", type: "Shirts", price: 1199, mrp: 2399, discount: 50, badge: "Bestseller", rating: 4.5, image: "photo-1551028719-00167b16eac5" },
  { id: 3, brand: "ROADSTER", name: "Weekend relaxed denim", category: "Women", type: "Jeans", price: 1299, mrp: 2599, discount: 50, badge: "Trending", rating: 4.6, image: "photo-1544441893-675973e31985" },
  { id: 4, brand: "HERE&NOW", name: "Sculpted everyday sneakers", category: "Footwear", type: "Sneakers", price: 1499, mrp: 2999, discount: 50, badge: "Just in", rating: 4.8, image: "photo-1542291026-7eec264c27ff" },
  { id: 5, brand: "MANGO", name: "The soft-structure shoulder bag", category: "Accessories", type: "Bag", price: 1899, mrp: 3799, discount: 50, badge: "Editor's pick", rating: 4.6, image: "photo-1548036328-c9fa89d128fa" },
  { id: 6, brand: "MAYBELLINE", name: "Lifter gloss hydrating lip gloss", category: "Beauty", type: "Makeup", price: 599, mrp: 799, discount: 25, badge: "Beauty find", rating: 4.7, image: "photo-1596462502278-27bfdc403348" },
  { id: 7, brand: "ANOUK", name: "Printed easy-breezy kurta", category: "Women", type: "Ethnic wear", price: 1099, mrp: 2199, discount: 50, badge: "New season", rating: 4.4, image: "photo-1515886657613-9f3515b0c78f" },
  { id: 8, brand: "THE BEAR HOUSE", name: "Classic linen blend shirt", category: "Men", type: "Shirts", price: 1399, mrp: 2799, discount: 50, badge: "Easy favourite", rating: 4.5, image: "photo-1529139574466-a303027c1d8b" },
  { id: 9, brand: "NIVEA", name: "Daily glow skincare set", category: "Beauty", type: "Skincare", price: 749, mrp: 999, discount: 25, badge: "Beauty find", rating: 4.6, image: "photo-1608248543803-ba4f8c70ae0b" },
  { id: 10, brand: "H&M", name: "Everyday crew-neck cotton tee", category: "Men", type: "T-shirts", price: 699, mrp: 999, discount: 30, badge: "Wardrobe staple", rating: 4.3, image: "photo-1521572163474-6864f9cf17ab" },
  { id: 11, brand: "ELLE", name: "Mini hoops, made for every day", category: "Accessories", type: "Jewellery", price: 499, mrp: 999, discount: 50, badge: "Little treat", rating: 4.4, image: "photo-1535632066927-ab7c9ab60908" },
  { id: 12, brand: "HOME CENTRE", name: "Soft cotton cushion cover set", category: "Living", type: "Home decor", price: 899, mrp: 1499, discount: 40, badge: "Feel at home", rating: 4.5, image: "photo-1616486338812-3dadae4b4ace" }
];

const heroSlides = [
  {
    eyebrow: "THE NEW SEASON, YOUR WAY",
    title: "Good style<br>is a feeling.",
    description: "Meet the pieces you'll reach for on repeat.",
    cta: "Explore the edit",
    image: "photo-1539109136881-3be0616acf4b",
    alt: "Model wearing a relaxed spring look",
    caption: "Soft structure",
    issue: "Spring / Summer 26",
    category: "Women"
  },
  {
    eyebrow: "FOR THE DAYS THAT GO PLACES",
    title: "Out the door.<br>Into your own.",
    description: "Easy layers for wherever today takes you.",
    cta: "Find your next look",
    image: "photo-1529139574466-a303027c1d8b",
    alt: "Modern everyday fashion look",
    caption: "The everyday edit",
    issue: "Looks for right now",
    category: "Men"
  },
  {
    eyebrow: "A FRESH TAKE ON YOUR FAVOURITES",
    title: "Make room<br>for a little joy.",
    description: "New textures, warm colours, all the good things.",
    cta: "Shop new arrivals",
    image: "photo-1515886657613-9f3515b0c78f",
    alt: "Model in a bright statement outfit",
    caption: "Colour, considered",
    issue: "The colour story",
    category: "Women"
  }
];

const money = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;
const safeRead = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
};

let cart = safeRead("rea-myntra-cart", []);
let wishlist = new Set(safeRead("rea-myntra-wishlist", []));
let categoryFilter = "All";
let searchTerm = "";
let favoritesOnly = false;
let slideIndex = 0;
let toastTimer;
let heroTimer;
let selectedProductSize = "M";

const productGrid = document.querySelector("#productGrid");
const searchInput = document.querySelector("#searchInput");
const bagDrawer = document.querySelector("#bagDrawer");
const scrim = document.querySelector("#scrim");
const productDialog = document.querySelector("#productDialog");
const profileDialog = document.querySelector("#profileDialog");
const mobileMenu = document.querySelector("#mobileMenu");

function imageUrl(photoId, width = 800) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=82`;
}

function productCard(product) {
  const saved = wishlist.has(product.id);
  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-image-wrap" data-open-product="${product.id}" tabindex="0" role="button" aria-label="View ${product.brand} ${product.name}">
        <img class="product-image" src="${imageUrl(product.image)}" alt="${product.brand} ${product.name}" loading="lazy">
        <span class="product-badge ${product.discount >= 50 ? "product-badge--sale" : ""}">${product.badge}</span>
        <button class="wishlist-toggle ${saved ? "is-saved" : ""}" data-wishlist="${product.id}" aria-label="${saved ? "Remove from" : "Add to"} wishlist" aria-pressed="${saved}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 5.8a5 5 0 0 0-7.1 0L12 7.1l-1.3-1.3a5 5 0 0 0-7.1 7.1L12 21l8.4-8.1a5 5 0 0 0 0-7.1Z"/></svg>
        </button>
        <span class="product-rating"><span>★</span> ${product.rating} <span aria-hidden="true">·</span> New</span>
        <button class="quick-add" data-add="${product.id}"><span>＋</span> Add to bag</button>
      </div>
      <div class="product-info">
        <p class="product-brand">${product.brand}</p>
        <p class="product-name">${product.name}</p>
        <div class="product-price-row"><span class="product-price">${money(product.price)}</span><span class="product-mrp">${money(product.mrp)}</span><span class="product-discount">(${product.discount}% off)</span></div>
      </div>
    </article>`;
}

function filteredProducts() {
  let results = products.filter((product) => {
    const matchesCategory = categoryFilter === "All" || product.category === categoryFilter;
    const matchesSearch = !searchTerm || `${product.brand} ${product.name} ${product.category} ${product.type}`.toLowerCase().includes(searchTerm);
    const matchesWishlist = !favoritesOnly || wishlist.has(product.id);
    return matchesCategory && matchesSearch && matchesWishlist;
  });

  const sort = document.querySelector("#sortSelect").value;
  if (sort === "price-low") results = results.sort((a, b) => a.price - b.price);
  if (sort === "price-high") results = results.sort((a, b) => b.price - a.price);
  if (sort === "discount") results = results.sort((a, b) => b.discount - a.discount);
  return results;
}

function renderProducts() {
  const results = filteredProducts();
  productGrid.innerHTML = results.map(productCard).join("");
  document.querySelector("#emptyState").hidden = results.length > 0;
  document.querySelector("#loadMore").hidden = results.length === 0;
  const note = document.querySelector("#activeFilterNote");
  const parts = [];
  if (categoryFilter !== "All") parts.push(categoryFilter === "Living" ? "Home & living" : categoryFilter);
  if (favoritesOnly) parts.push("your wishlist");
  if (searchTerm) parts.push(`results for “${searchInput.value.trim()}”`);
  note.textContent = parts.length ? `Showing ${parts.join(" · ")} — ${results.length} ${results.length === 1 ? "find" : "finds"}` : "";
  updateFilterButtons();
}

function updateFilterButtons() {
  document.querySelectorAll(".filter-chip").forEach((button) => {
    const active = button.dataset.category === categoryFilter && !favoritesOnly;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function setCategory(category) {
  categoryFilter = category || "All";
  favoritesOnly = false;
  renderProducts();
}

function persist() {
  localStorage.setItem("rea-myntra-cart", JSON.stringify(cart));
  localStorage.setItem("rea-myntra-wishlist", JSON.stringify([...wishlist]));
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function updateBag() {
  const units = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const badge = document.querySelector("#bagCount");
  badge.textContent = units;
  badge.hidden = units === 0;
  document.querySelector("#drawerItemCount").textContent = `(${units})`;
  document.querySelector("#bagSubtotal").textContent = money(total);
  document.querySelector("#bagSummary").hidden = units === 0;
  document.querySelector("#emptyBag").hidden = units > 0;
  document.querySelector("#bagItems").innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    if (!product) return "";
    return `<article class="bag-item">
      <img src="${imageUrl(product.image, 240)}" alt="${product.brand} ${product.name}">
      <div class="bag-item-info"><strong>${product.brand}</strong><p>${product.name}</p><b>${money(product.price * item.quantity)}</b><small>${money(product.mrp * item.quantity)}</small>
        <div class="bag-item-qty"><button data-qty="${product.id}" data-change="-1" aria-label="Remove one ${product.name}">−</button><span>${item.quantity}</span><button data-qty="${product.id}" data-change="1" aria-label="Add one ${product.name}">+</button></div>
      </div>
      <button class="remove-item" data-remove="${product.id}" aria-label="Remove ${product.name}">×</button>
    </article>`;
  }).join("");
  persist();
}

function updateWishlistBadge() {
  const badge = document.querySelector("#wishlistCount");
  badge.textContent = wishlist.size;
  badge.hidden = wishlist.size === 0;
}

function addToBag(productId, size = "M") {
  const product = products.find((entry) => entry.id === Number(productId));
  if (!product) return;
  const existing = cart.find((entry) => entry.id === product.id && entry.size === size);
  if (existing) existing.quantity += 1;
  else cart.push({ id: product.id, quantity: 1, size, price: product.price });
  updateBag();
  showToast(`${product.brand} added to your bag`);
}

function openBag() {
  closeProfile();
  closeProduct();
  scrim.hidden = false;
  requestAnimationFrame(() => scrim.classList.add("is-visible"));
  bagDrawer.classList.add("is-open");
  bagDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("has-overlay");
  document.querySelector(".close-bag").focus();
}

function closeBag() {
  bagDrawer.classList.remove("is-open");
  bagDrawer.setAttribute("aria-hidden", "true");
  closeMobileMenu();
  if (!productDialog.open && !profileDialog.open) hideScrim();
}

function hideScrim() {
  scrim.classList.remove("is-visible");
  window.setTimeout(() => {
    if (!bagDrawer.classList.contains("is-open") && !mobileMenu.classList.contains("is-open")) scrim.hidden = true;
  }, 230);
  document.body.classList.remove("has-overlay");
}

function openProduct(productId) {
  const product = products.find((entry) => entry.id === Number(productId));
  if (!product) return;
  selectedProductSize = "M";
  const sizes = product.category === "Footwear" ? ["5", "6", "7", "8", "9"] : ["XS", "S", "M", "L", "XL"];
  document.querySelector("#productDetail").innerHTML = `
    <div class="product-detail-layout">
      <img src="${imageUrl(product.image, 1000)}" alt="${product.brand} ${product.name}">
      <div class="product-detail-copy">
        <span class="eyebrow">${product.category.toUpperCase()} · ${product.type.toUpperCase()}</span>
        <h2>${product.brand}</h2><p>${product.name}</p>
        <div class="detail-price">${money(product.price)} <del>${money(product.mrp)}</del><em>${product.discount}% off</em></div>
        <div class="size-label"><span>Select size</span><span>Size guide ↗</span></div>
        <div class="size-list">${sizes.map((size) => `<button class="size-choice ${size === "M" ? "is-selected" : ""}" data-size="${size}">${size}</button>`).join("")}</div>
        <button class="button button--dark button--full" data-detail-add="${product.id}">Add to bag <span>＋</span></button>
      </div>
    </div>`;
  closeBag();
  if (productDialog.showModal) productDialog.showModal();
  else productDialog.setAttribute("open", "");
}

function closeProduct() {
  if (productDialog.open) productDialog.close();
  if (!bagDrawer.classList.contains("is-open") && !profileDialog.open) hideScrim();
}

function openProfile() {
  closeBag();
  if (profileDialog.showModal) profileDialog.showModal();
  else profileDialog.setAttribute("open", "");
}

function closeProfile() {
  if (profileDialog.open) profileDialog.close();
}

function showSlide(index) {
  slideIndex = (index + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[slideIndex];
  document.querySelector("#heroEyebrow").textContent = slide.eyebrow;
  document.querySelector("#heroTitle").innerHTML = slide.title;
  document.querySelector("#heroDescription").textContent = slide.description;
  const cta = document.querySelector("#heroCta");
  cta.innerHTML = `${slide.cta} <span aria-hidden="true">↗</span>`;
  cta.dataset.category = slide.category;
  const heroImage = document.querySelector("#heroImage");
  heroImage.style.opacity = "0.25";
  window.setTimeout(() => {
    heroImage.src = imageUrl(slide.image, 1500);
    heroImage.alt = slide.alt;
    heroImage.style.opacity = "1";
  }, 120);
  const caption = document.querySelector(".hero-caption");
  caption.querySelector("span:first-child").textContent = String(slideIndex + 1).padStart(2, "0");
  caption.querySelector("strong").textContent = slide.caption;
  caption.querySelector("small").textContent = slide.issue;
  document.querySelector("#heroCount").textContent = `${String(slideIndex + 1).padStart(2, "0")} / ${String(heroSlides.length).padStart(2, "0")}`;
  document.querySelector("#heroDots").innerHTML = heroSlides.map((_, dotIndex) => `<button class="hero-dot ${dotIndex === slideIndex ? "is-active" : ""}" data-slide="${dotIndex}" aria-label="Show feature ${dotIndex + 1}" aria-pressed="${dotIndex === slideIndex}"></button>`).join("");
}

function restartHeroTimer() {
  window.clearInterval(heroTimer);
  heroTimer = window.setInterval(() => showSlide(slideIndex + 1), 6500);
}

function openMobileMenu() {
  mobileMenu.classList.add("is-open");
  mobileMenu.setAttribute("aria-hidden", "false");
  document.querySelector(".mobile-menu-button").setAttribute("aria-expanded", "true");
  scrim.hidden = false;
  requestAnimationFrame(() => scrim.classList.add("is-visible"));
  document.body.classList.add("has-overlay");
}

function closeMobileMenu() {
  mobileMenu.classList.remove("is-open");
  mobileMenu.setAttribute("aria-hidden", "true");
  document.querySelector(".mobile-menu-button").setAttribute("aria-expanded", "false");
  if (!bagDrawer.classList.contains("is-open") && !productDialog.open && !profileDialog.open) hideScrim();
}

document.querySelector("#filterRow").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (button) setCategory(button.dataset.category);
});

document.querySelectorAll("[data-category]:not(#heroCta)").forEach((link) => {
  link.addEventListener("click", () => {
    setCategory(link.dataset.category);
    closeMobileMenu();
  });
});

document.querySelector("#heroCta").addEventListener("click", (event) => {
  setCategory(event.currentTarget.dataset.category || "All");
});

document.querySelector(".category-grid").addEventListener("click", (event) => {
  const tile = event.target.closest("[data-category]");
  if (tile) {
    setCategory(tile.dataset.category);
    document.querySelector("#new-arrivals").scrollIntoView({ behavior: "smooth" });
  }
});

document.querySelector("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  searchTerm = searchInput.value.trim().toLowerCase();
  renderProducts();
  document.querySelector("#new-arrivals").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim().toLowerCase();
  renderProducts();
});

document.querySelector("#sortSelect").addEventListener("change", renderProducts);
document.querySelector("#clearFilters").addEventListener("click", () => {
  searchInput.value = "";
  searchTerm = "";
  setCategory("All");
});

productGrid.addEventListener("click", (event) => {
  const wishlistButton = event.target.closest("[data-wishlist]");
  if (wishlistButton) {
    event.stopPropagation();
    const productId = Number(wishlistButton.dataset.wishlist);
    if (wishlist.has(productId)) wishlist.delete(productId);
    else wishlist.add(productId);
    persist();
    updateWishlistBadge();
    renderProducts();
    const product = products.find((entry) => entry.id === productId);
    showToast(wishlist.has(productId) ? `${product.brand} saved to your wishlist` : "Removed from your wishlist");
    return;
  }
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    event.stopPropagation();
    addToBag(addButton.dataset.add, "M");
    return;
  }
  const openTarget = event.target.closest("[data-open-product]");
  if (openTarget) openProduct(openTarget.dataset.openProduct);
});

productGrid.addEventListener("keydown", (event) => {
  const openTarget = event.target.closest("[data-open-product]");
  if (openTarget && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openProduct(openTarget.dataset.openProduct);
  }
});

document.querySelector("#heroPrev").addEventListener("click", () => { showSlide(slideIndex - 1); restartHeroTimer(); });
document.querySelector("#heroNext").addEventListener("click", () => { showSlide(slideIndex + 1); restartHeroTimer(); });
document.querySelector("#heroDots").addEventListener("click", (event) => {
  const dot = event.target.closest("[data-slide]");
  if (dot) { showSlide(Number(dot.dataset.slide)); restartHeroTimer(); }
});

document.querySelector(".bag-button").addEventListener("click", openBag);
document.querySelectorAll(".close-bag").forEach((button) => button.addEventListener("click", closeBag));
document.querySelector("#bagDrawer").addEventListener("click", (event) => {
  const qtyButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");
  if (qtyButton) {
    const entry = cart.find((item) => item.id === Number(qtyButton.dataset.qty));
    if (entry) entry.quantity += Number(qtyButton.dataset.change);
    cart = cart.filter((item) => item.quantity > 0);
    updateBag();
  }
  if (removeButton) {
    cart = cart.filter((item) => item.id !== Number(removeButton.dataset.remove));
    updateBag();
  }
});

document.querySelector("#checkoutButton").addEventListener("click", () => showToast("Demo storefront — checkout can be connected next."));
document.querySelector(".wishlist-header-button").addEventListener("click", () => {
  favoritesOnly = !favoritesOnly;
  categoryFilter = "All";
  renderProducts();
  document.querySelector("#new-arrivals").scrollIntoView({ behavior: "smooth" });
  if (favoritesOnly && wishlist.size === 0) showToast("Tap a heart on any look to save it here");
});

document.querySelector(".account-button").addEventListener("click", openProfile);
document.querySelector("#loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  closeProfile();
  showToast("This demo is ready to connect to account sign-in.");
});

document.querySelector("#productDetail").addEventListener("click", (event) => {
  const sizeButton = event.target.closest("[data-size]");
  if (sizeButton) {
    selectedProductSize = sizeButton.dataset.size;
    document.querySelectorAll(".size-choice").forEach((button) => button.classList.toggle("is-selected", button === sizeButton));
  }
  const addButton = event.target.closest("[data-detail-add]");
  if (addButton) {
    addToBag(addButton.dataset.detailAdd, selectedProductSize);
    closeProduct();
    openBag();
  }
});

document.querySelector(".dialog-close").addEventListener("click", closeProduct);
document.querySelector(".profile-dialog .dialog-close").addEventListener("click", closeProfile);
productDialog.addEventListener("click", (event) => { if (event.target === productDialog) closeProduct(); });
profileDialog.addEventListener("click", (event) => { if (event.target === profileDialog) closeProfile(); });

document.querySelector(".mobile-menu-button").addEventListener("click", openMobileMenu);
document.querySelector(".mobile-menu-close").addEventListener("click", closeMobileMenu);
scrim.addEventListener("click", () => { closeBag(); closeMobileMenu(); });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") { closeBag(); closeMobileMenu(); }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); searchInput.focus(); }
});

document.querySelector(".announcement__close").addEventListener("click", () => document.querySelector(".announcement").remove());
document.querySelector("#newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.reset();
  showToast("You're on the list. Watch your inbox for a little inspiration!");
});

document.querySelector("#newsletterEmail").addEventListener("invalid", () => showToast("Add a valid email address to join the list."));

document.addEventListener("error", (event) => {
  if (event.target instanceof HTMLImageElement) {
    event.target.style.opacity = "0";
    event.target.parentElement?.classList.add("image-unavailable");
  }
}, true);

renderProducts();
updateBag();
updateWishlistBadge();
showSlide(0);
restartHeroTimer();
