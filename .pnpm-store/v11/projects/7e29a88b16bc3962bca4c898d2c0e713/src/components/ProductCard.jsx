import React from 'react';
import Icon from './Icon.jsx';
import ProductArtwork from './ProductArtwork.jsx';

export default function ProductCard({ product, onOpen, isWishlisted, onToggleWishlist, index = 0 }) {
  const discount = Math.round((1 - product.price / product.mrp) * 100);
  return <article className="product-card">
    <div className="product-card-visual">
      <button className="product-image-button" onClick={() => onOpen(product)} aria-label={'View ' + product.name}>
        <ProductArtwork product={product} variant={index % 3} />
      </button>
      <span className="product-badge">{product.badge}</span>
      <button className={'wishlist-toggle' + (isWishlisted ? ' is-saved' : '')} onClick={() => onToggleWishlist(product.id)} aria-label={isWishlisted ? 'Remove ' + product.name + ' from saved items' : 'Save ' + product.name} aria-pressed={isWishlisted}><Icon name="heart" filled={isWishlisted} size={18} /></button>
      <span className="rating-pill"><Icon name="star" size={12} filled /> {product.rating} <span>· {product.reviews}</span></span>
    </div>
    <button className="product-card-copy" onClick={() => onOpen(product)}>
      <span className="product-brand">{product.brand}</span>
      <span className="product-name">{product.name}</span>
      <span className="product-prices"><b>₹{product.price.toLocaleString('en-IN')}</b><del>₹{product.mrp.toLocaleString('en-IN')}</del><em>{discount}% off</em></span>
    </button>
  </article>;
}
