import React from 'react';
import { products } from '../data/products.js';
import Icon from '../components/Icon.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ProductArtwork from '../components/ProductArtwork.jsx';

const departments = [
  { title: 'A softer layer', category: 'Women', art: 'top', tone: 'sand', number: '01' },
  { title: 'Everyday movers', category: 'Footwear', art: 'sneaker', tone: 'sage', number: '02' },
  { title: 'Small good things', category: 'Accessories', art: 'bag', tone: 'clay', number: '03' },
  { title: 'The quiet corner', category: 'Home', art: 'cushion', tone: 'blue', number: '04' },
];

function DepartmentArt({ item }) {
  const sample = { id: item.number, name: item.title, art: item.art, color: item.tone === 'clay' ? '#a8745d' : item.tone === 'blue' ? '#788a91' : item.tone === 'sage' ? '#758779' : '#a7a08b', accent: '#ead8b2' };
  return <ProductArtwork product={sample} />;
}

export default function HomePage({ onNavigate, onOpenProduct, wishlist, onToggleWishlist }) {
  const feature = products.find((product) => product.id === 'stride-runner');
  return <main>
    <section className="home-hero page-shell">
      <div className="hero-message">
        <span className="eyebrow"><i /> THE EVERYDAY EDIT · 01</span>
        <h1>Wear what<br /><em>feels like you.</em></h1>
        <p>Good pieces, thoughtfully found. A little colour, a lot of comfort, and room to make it your own.</p>
        <button className="button button-dark" onClick={() => onNavigate('/search')}>Explore the collection <Icon name="arrow" size={16} /></button>
        <div className="hero-note"><span>01 — 03</span><i /><span>NEW SEASON, EASY RHYTHM</span></div>
      </div>
      <div className="hero-art-wrap">
        <div className="hero-oval" />
        <div className="hero-art-label"><span>LOOMA / FIELD NOTES</span><b>№ 026</b></div>
        <div className="hero-main-art"><ProductArtwork product={{ ...feature, color: '#70817a', accent: '#d6bf8a' }} variant={1} /></div>
        <div className="hero-side-card"><span>THE GOOD<br />EVERYDAY</span><b>✳</b></div>
        <span className="hero-vertical">A MORE PERSONAL KIND OF STYLE</span>
      </div>
    </section>

    <section className="benefit-row page-shell" aria-label="Store promises">
      <div><span>✳</span><p><b>Thoughtful finds</b><small>Fresh edits, often</small></p></div>
      <div><span>↗</span><p><b>Easy by design</b><small>Simple bag and returns</small></p></div>
      <div><span>♡</span><p><b>Made to rewear</b><small>Pieces for real life</small></p></div>
      <div><span>₹</span><p><b>Good value</b><small>Considered price points</small></p></div>
    </section>

    <section className="section-block page-shell">
      <div className="section-heading"><div><span className="eyebrow">START SOMEWHERE</span><h2>Find your kind <em>of thing.</em></h2></div><button className="text-button" onClick={() => onNavigate('/search')}>View all <Icon name="arrow" size={15} /></button></div>
      <div className="department-grid">
        {departments.map((item) => <button key={item.number} className={'department-card tone-' + item.tone} onClick={() => onNavigate('/search?category=' + encodeURIComponent(item.category))}>
          <DepartmentArt item={item} /><span className="department-index">{item.number} / LOOMA</span><span className="department-title">{item.title}</span><span className="department-arrow"><Icon name="arrow" size={17} /></span>
        </button>)}
      </div>
    </section>

    <section className="promo-band page-shell">
      <div><span className="eyebrow">A SMALL REASON TO LOOK AGAIN</span><h2>Little things.<br /><em>Lovely prices.</em></h2><p>Fresh finds under ₹1,000, picked for the everyday.</p><button className="button button-outline" onClick={() => onNavigate('/search?max=1000')}>Shop the edit <Icon name="arrow" size={16} /></button></div>
      <div className="promo-shapes"><span className="promo-circle" /><span className="promo-square">under<br /><b>₹1,000</b></span><i>✳</i></div>
    </section>

    <section className="section-block page-shell" id="new-arrivals">
      <div className="section-heading"><div><span className="eyebrow">A FEW GOOD STARTS</span><h2>Fresh from <em>the edit.</em></h2></div><button className="text-button" onClick={() => onNavigate('/search')}>See all pieces <Icon name="arrow" size={15} /></button></div>
      <div className="product-grid home-product-grid">{products.slice(0, 4).map((product, index) => <ProductCard key={product.id} product={product} index={index} onOpen={onOpenProduct} isWishlisted={wishlist.includes(product.id)} onToggleWishlist={onToggleWishlist} />)}</div>
    </section>

    <section className="journal-strip page-shell"><span className="journal-mark">L.</span><div><span className="eyebrow">THE LOOMA NOTEBOOK</span><h2>Style is a practice,<br /><em>not a performance.</em></h2></div><p>Wear it, live in it, make it yours. A wardrobe can be an invitation to slow down and choose well.</p><button className="round-arrow" onClick={() => onNavigate('/search')} aria-label="Explore more"><Icon name="arrow" /></button></section>
  </main>;
}
