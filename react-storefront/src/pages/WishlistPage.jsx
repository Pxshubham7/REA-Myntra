import React from 'react';
import { products } from '../data/products.js';
import Icon from '../components/Icon.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function WishlistPage({ wishlist, onToggleWishlist, onOpenProduct, onNavigate }) {
  const saved = products.filter((product) => wishlist.includes(product.id));
  return <main className="wishlist-page page-shell"><div className="breadcrumbs"><button onClick={() => onNavigate('/')}>Home</button><span>/</span><span>Saved pieces</span></div><div className="wishlist-title"><div><span className="eyebrow">A LITTLE COLLECTION OF YOUR OWN</span><h1>Saved <em>for later.</em></h1></div><span>{saved.length} {saved.length === 1 ? 'piece' : 'pieces'}</span></div>
    {saved.length ? <div className="product-grid">{saved.map((product, index) => <ProductCard key={product.id} product={product} index={index} onOpen={onOpenProduct} isWishlisted onToggleWishlist={onToggleWishlist} />)}</div> : <div className="empty-state"><span><Icon name="heart" size={35} /></span><h2>Your saved edit starts here.</h2><p>Tap the heart on a piece to keep it close.</p><button className="button button-dark" onClick={() => onNavigate('/search')}>Find a favourite <Icon name="arrow" size={16} /></button></div>}
  </main>;
}
