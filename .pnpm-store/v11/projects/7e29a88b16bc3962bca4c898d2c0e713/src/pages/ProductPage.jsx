import React, { useEffect, useState } from 'react';
import Icon from '../components/Icon.jsx';
import ProductArtwork from '../components/ProductArtwork.jsx';

export default function ProductPage({ product, onNavigate, onAddToBag, isWishlisted, onToggleWishlist }) {
  const [size, setSize] = useState('');
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [message, setMessage] = useState('');
  useEffect(() => { setSize(''); setGalleryIndex(0); setMessage(''); }, [product?.id]);
  if (!product) return <main className="page-shell not-found"><h1>That piece has moved on.</h1><button className="button button-dark" onClick={() => onNavigate('/search')}>Explore the edit</button></main>;

  const discount = Math.round((1 - product.price / product.mrp) * 100);
  function add() {
    if (!size) { setMessage('Choose a size to add this piece to your bag.'); return; }
    onAddToBag(product, size);
    setMessage('Added to your bag.');
  }

  return <main className="product-page page-shell">
    <div className="breadcrumbs"><button onClick={() => onNavigate('/')}>Home</button><span>/</span><button onClick={() => onNavigate('/search?category=' + encodeURIComponent(product.category))}>{product.category}</button><span>/</span><span>{product.name}</span></div>
    <div className="product-detail-layout">
      <section className="product-gallery" aria-label="Product image gallery">
        <div className="gallery-main"><ProductArtwork product={product} variant={galleryIndex} className="detail-art" /><span className="gallery-count">{galleryIndex + 1} / 3</span><button className="gallery-next" onClick={() => setGalleryIndex((galleryIndex + 1) % 3)} aria-label="Next product image"><Icon name="arrow" size={18} /></button></div>
        <div className="gallery-thumbs">{[0, 1, 2].map((index) => <button key={index} className={galleryIndex === index ? 'is-active' : ''} onClick={() => setGalleryIndex(index)} aria-label={'Show image ' + (index + 1)} aria-pressed={galleryIndex === index}><ProductArtwork product={product} variant={index} /></button>)}</div>
      </section>
      <section className="product-info">
        <span className="eyebrow product-category-label">{product.department} / {product.type}</span>
        <h1>{product.brand}</h1><h2>{product.name}</h2>
        <div className="detail-rating"><Icon name="star" size={14} filled /><b>{product.rating}</b><span>·</span><span>{product.reviews} thoughtful reviews</span></div>
        <div className="detail-price"><strong>₹{product.price.toLocaleString('en-IN')}</strong><del>₹{product.mrp.toLocaleString('en-IN')}</del><span>{discount}% off</span></div>
        <p className="tax-note">Inclusive of all taxes</p>
        <div className="detail-divider" />
        <div className="size-title"><div><b>Choose your size</b><span>Fit notes included</span></div><button className="text-button" onClick={() => setMessage('Use the fit notes below to find your comfortable size.')}>Size guide <span>↗</span></button></div>
        <div className="size-list" role="group" aria-label="Available sizes">{product.sizes.map((item, index) => <button key={item} className={'size-option' + (size === item ? ' is-selected' : '')} onClick={() => { setSize(item); setMessage(''); }} aria-pressed={size === item}><b>{item}</b>{index === 2 && product.category === 'Footwear' && <small>popular</small>}</button>)}</div>
        <div className="purchase-actions"><button className="button button-dark add-button" onClick={add}><Icon name="bag" size={17} /> Add to bag <span>₹{product.price.toLocaleString('en-IN')}</span></button><button className={'save-product' + (isWishlisted ? ' is-saved' : '')} onClick={() => { onToggleWishlist(product.id); setMessage(isWishlisted ? 'Removed from your saved pieces.' : 'Saved to your wishlist.'); }} aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={isWishlisted}><Icon name="heart" filled={isWishlisted} /></button></div>
        {message && <p className="interaction-message" role="status">{message}</p>}
        <div className="delivery-box"><div><span className="delivery-icon">↗</span><b>A little extra care</b></div><p>Easy returns on eligible pieces. Delivery estimates can be added when a store location is connected.</p></div>
        <div className="description-block"><h3>A note on this piece</h3><p>{product.description}</p><ul>{product.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div>
        <div className="product-meta"><span>LOOMA EDIT / {product.id.toUpperCase()}</span><span>Original illustration · Mock catalog</span></div>
      </section>
    </div>
    <section className="related-section"><div className="section-heading"><div><span className="eyebrow">KEEP EXPLORING</span><h2>Good company <em>for this.</em></h2></div><button className="text-button" onClick={() => onNavigate('/search')}>Back to the edit <Icon name="arrow" size={15} /></button></div></section>
  </main>;
}
