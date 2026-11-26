import React, { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { getProduct, products } from './data/products.js';
import HomePage from './pages/HomePage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import BagPage from './pages/BagPage.jsx';
import WishlistPage from './pages/WishlistPage.jsx';

function currentRoute() {
  return { pathname: window.location.pathname, search: window.location.search };
}

function readStorage(key, fallback) {
  try { return JSON.parse(window.localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);
  const [bag, setBag] = useState(() => readStorage('looma-bag', []));
  const [wishlist, setWishlist] = useState(() => readStorage('looma-wishlist', []));
  const query = new URLSearchParams(route.search).get('q') || '';
  const bagCount = useMemo(() => bag.reduce((sum, item) => sum + item.quantity, 0), [bag]);

  useEffect(() => {
    const onPopState = () => setRoute(currentRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => { window.localStorage.setItem('looma-bag', JSON.stringify(bag)); }, [bag]);
  useEffect(() => { window.localStorage.setItem('looma-wishlist', JSON.stringify(wishlist)); }, [wishlist]);

  function navigate(path, scroll = true) {
    window.history.pushState({}, '', path);
    setRoute(currentRoute());
    if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function searchFor(value) {
    navigate(value ? '/search?q=' + encodeURIComponent(value) : '/search');
  }

  function toggleWishlist(productId) {
    setWishlist((current) => current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId]);
  }

  function addToBag(product, size) {
    setBag((current) => {
      const existing = current.find((item) => item.productId === product.id && item.size === size);
      return existing ? current.map((item) => item === existing ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { productId: product.id, size, quantity: 1 }];
    });
  }

  function updateQuantity(productId, size, change) {
    setBag((current) => current.map((item) => item.productId === productId && item.size === size ? { ...item, quantity: Math.max(1, item.quantity + change) } : item));
  }

  function removeFromBag(productId, size) {
    setBag((current) => current.filter((item) => !(item.productId === productId && item.size === size)));
  }

  const path = route.pathname;
  let page;
  if (path.startsWith('/product/')) {
    const id = decodeURIComponent(path.split('/').filter(Boolean).pop() || '');
    const product = getProduct(id);
    page = <ProductPage key={id} product={product} onNavigate={navigate} onAddToBag={addToBag} isWishlisted={product ? wishlist.includes(product.id) : false} onToggleWishlist={toggleWishlist} />;
  } else if (path === '/search') {
    page = <CatalogPage search={route.search} onNavigate={navigate} onOpenProduct={(product) => navigate('/product/' + product.id)} wishlist={wishlist} onToggleWishlist={toggleWishlist} />;
  } else if (path === '/bag') {
    page = <BagPage items={bag} products={products} onChangeQuantity={updateQuantity} onRemove={removeFromBag} onNavigate={navigate} />;
  } else if (path === '/wishlist') {
    page = <WishlistPage wishlist={wishlist} onToggleWishlist={toggleWishlist} onOpenProduct={(product) => navigate('/product/' + product.id)} onNavigate={navigate} />;
  } else {
    page = <HomePage onNavigate={navigate} onOpenProduct={(product) => navigate('/product/' + product.id)} wishlist={wishlist} onToggleWishlist={toggleWishlist} />;
  }

  useEffect(() => {
    const suffix = path.startsWith('/product/') ? 'Product' : path === '/bag' ? 'Bag' : path === '/wishlist' ? 'Saved pieces' : path === '/search' ? 'Collection' : 'A softer kind of style';
    document.title = 'Looma — ' + suffix;
  }, [path]);

  return <div className="app-shell">
    <Header query={query} bagCount={bagCount} wishlistCount={wishlist.length} onNavigate={navigate} onSearch={searchFor} />
    {page}
    <Footer onNavigate={navigate} />
  </div>;
}
