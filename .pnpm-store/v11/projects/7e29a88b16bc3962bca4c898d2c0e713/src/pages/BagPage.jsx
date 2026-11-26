import React from 'react';
import Icon from '../components/Icon.jsx';
import ProductArtwork from '../components/ProductArtwork.jsx';

export default function BagPage({ items, products, onChangeQuantity, onRemove, onNavigate }) {
  const lines = items.map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) })).filter((item) => item.product);
  const subtotal = lines.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const savings = lines.reduce((sum, item) => sum + (item.product.mrp - item.product.price) * item.quantity, 0);
  return <main className="bag-page page-shell">
    <div className="breadcrumbs"><button onClick={() => onNavigate('/')}>Home</button><span>/</span><span>Your bag</span></div>
    <div className="bag-heading"><div><span className="eyebrow">A GOOD PLACE TO PAUSE</span><h1>Your bag<span>.</span></h1></div><span className="bag-line-count">{lines.length} {lines.length === 1 ? 'piece' : 'pieces'}</span></div>
    {lines.length === 0 ? <div className="empty-state bag-empty"><span>♡</span><h2>Your bag is taking a little breather.</h2><p>When a piece feels right, you can find it here.</p><button className="button button-dark" onClick={() => onNavigate('/search')}>Explore the collection <Icon name="arrow" size={16} /></button></div> : <div className="bag-layout">
      <section className="bag-items" aria-label="Items in your bag">{lines.map(({ product, size, quantity }) => <article className="bag-item" key={product.id + size}>
        <button className="bag-item-image" onClick={() => onNavigate('/product/' + product.id)} aria-label={'View ' + product.name}><ProductArtwork product={product} /></button>
        <div className="bag-item-info"><span className="product-brand">{product.brand}</span><button className="bag-item-name" onClick={() => onNavigate('/product/' + product.id)}>{product.name}</button><span className="bag-size">Size · {size}</span><div className="quantity-stepper" aria-label={'Quantity for ' + product.name}><button onClick={() => onChangeQuantity(product.id, size, -1)} aria-label="Decrease quantity"><Icon name="minus" size={14} /></button><span>{quantity}</span><button onClick={() => onChangeQuantity(product.id, size, 1)} aria-label="Increase quantity"><Icon name="plus" size={14} /></button></div></div>
        <div className="bag-item-price"><b>₹{(product.price * quantity).toLocaleString('en-IN')}</b><del>₹{(product.mrp * quantity).toLocaleString('en-IN')}</del><button onClick={() => onRemove(product.id, size)} aria-label={'Remove ' + product.name}><Icon name="trash" size={16} /><span>Remove</span></button></div>
      </article>)}</section>
      <aside className="bag-summary"><span className="eyebrow">A QUICK RECAP</span><h2>Order note</h2><div className="summary-row"><span>Subtotal</span><b>₹{subtotal.toLocaleString('en-IN')}</b></div><div className="summary-row savings"><span>Your saved amount</span><b>− ₹{savings.toLocaleString('en-IN')}</b></div><div className="summary-total"><span>Total</span><b>₹{subtotal.toLocaleString('en-IN')}</b></div><p className="checkout-note">This is a front-end demo. Checkout and payment are not connected.</p><button className="button button-dark button-full" disabled>Checkout is not connected</button><button className="continue-shopping" onClick={() => onNavigate('/search')}>Keep looking around <Icon name="arrow" size={15} /></button></aside>
    </div>}
  </main>;
}
