import React, { useMemo, useState } from 'react';
import { categories, products } from '../data/products.js';
import Icon from '../components/Icon.jsx';
import ProductCard from '../components/ProductCard.jsx';

function normalize(value) {
  return value.toLowerCase().replace(/men['’]s/g, 'men').replace(/[^a-z0-9]+/g, ' ').trim();
}

export default function CatalogPage({ search, onNavigate, onOpenProduct, wishlist, onToggleWishlist }) {
  const params = new URLSearchParams(search);
  const query = params.get('q') || '';
  const category = params.get('category') || 'All';
  const sort = params.get('sort') || 'recommended';
  const [filterOpen, setFilterOpen] = useState(false);
  const [minDraft, setMinDraft] = useState(params.get('min') || '');
  const [maxDraft, setMaxDraft] = useState(params.get('max') || '');

  function updateParams(changes) {
    const next = new URLSearchParams(search);
    Object.entries(changes).forEach(([key, value]) => value === null || value === '' || value === 'All' ? next.delete(key) : next.set(key, value));
    onNavigate('/search' + (next.toString() ? '?' + next.toString() : ''), false);
  }

  const visibleProducts = useMemo(() => {
    const tokens = normalize(query).split(' ').filter(Boolean);
    const min = Number(params.get('min') || 0);
    const max = Number(params.get('max') || 12000);
    let list = products.filter((product) => {
      const text = normalize([product.brand, product.name, product.category, product.department, product.type, ...(product.keywords || [])].join(' '));
      const matchesText = tokens.every((token) => text.includes(token));
      const matchesCategory = category === 'All' || product.category === category || product.department === category;
      return matchesText && matchesCategory && product.price >= min && product.price <= max;
    });
    if (sort === 'price-low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-high') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === 'discount') list = [...list].sort((a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp);
    return list;
  }, [query, category, sort, params.get('min'), params.get('max')]);

  function clearFilters() {
    setMinDraft('');
    setMaxDraft('');
    updateParams({ category: null, min: null, max: null, sort: 'recommended' });
  }

  const activeFilters = [category !== 'All' ? category : '', params.has('min') || params.has('max') ? 'Price' : ''].filter(Boolean);
  return <main className="catalog-page page-shell">
    <div className="breadcrumbs"><button onClick={() => onNavigate('/')}>Home</button><span>/</span><span>{query ? 'Search' : category === 'All' ? 'All pieces' : category}</span></div>
    <div className="catalog-title-row"><div><span className="eyebrow">THE LOOMA COLLECTION</span><h1>{query ? 'Results for “' + query + '”' : category === 'All' ? 'All the good things' : category + ', considered.'}</h1><p>{visibleProducts.length} {visibleProducts.length === 1 ? 'piece' : 'pieces'} to explore</p></div><button className="filter-open button button-outline" onClick={() => setFilterOpen(true)}><Icon name="filter" size={17} /> Filters{activeFilters.length > 0 && <span className="filter-count">{activeFilters.length}</span>}</button></div>
    <div className="catalog-layout">
      <aside className={'filter-sidebar' + (filterOpen ? ' is-open' : '')} aria-label="Product filters">
        <div className="filter-heading"><b>REFINE YOUR EDIT</b><button className="filter-close" onClick={() => setFilterOpen(false)} aria-label="Close filters"><Icon name="close" size={18} /></button><button className="clear-filter" onClick={clearFilters}>Clear all</button></div>
        <fieldset className="filter-group"><legend>Category</legend>{categories.filter((item) => item !== 'All').map((item) => <label className="filter-option" key={item}><input type="radio" name="category" checked={category === item} onChange={() => { updateParams({ category: item }); setFilterOpen(false); }} /><span className="custom-radio" /><span>{item}</span></label>)}<label className="filter-option"><input type="radio" name="category" checked={category === 'All'} onChange={() => updateParams({ category: null })} /><span className="custom-radio" /><span>All categories</span></label></fieldset>
        <fieldset className="filter-group"><legend>Price range</legend><div className="price-inputs"><label><span>Min ₹</span><input inputMode="numeric" type="number" min="0" max="12000" value={minDraft} placeholder="0" onChange={(event) => setMinDraft(event.target.value)} /></label><span className="price-dash">—</span><label><span>Max ₹</span><input inputMode="numeric" type="number" min="0" max="12000" value={maxDraft} placeholder="12,000" onChange={(event) => setMaxDraft(event.target.value)} /></label></div><input className="price-range" aria-label="Maximum price" type="range" min="500" max="12000" step="100" value={Math.min(12000, Number(maxDraft || 12000))} onChange={(event) => setMaxDraft(event.target.value)} /><button className="apply-price" onClick={() => { updateParams({ min: minDraft, max: maxDraft }); setFilterOpen(false); }}>Apply price</button><div className="range-hint">From ₹0 to ₹12,000</div></fieldset>
        <div className="filter-aside-note"><span>✳</span><p>Pick what feels right.<br /><small>You can always change your mind.</small></p></div>
      </aside>
      {filterOpen && <button className="filter-scrim" onClick={() => setFilterOpen(false)} aria-label="Close filters" />}
      <section className="catalog-results" aria-label="Product results">
        <div className="results-toolbar"><div className="active-chips">{activeFilters.map((item) => <button key={item} className="active-chip" onClick={() => item === 'Price' ? updateParams({ min: null, max: null }) : updateParams({ category: null })}>{item}<Icon name="close" size={13} /></button>)}</div><label className="sort-control"><span>Sort by</span><select aria-label="Sort products" value={sort} onChange={(event) => updateParams({ sort: event.target.value })}><option value="recommended">Recommended</option><option value="newest">What's new</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="discount">Best discount</option><option value="rating">Customer rating</option></select><Icon name="chevron" size={15} /></label></div>
        {visibleProducts.length > 0 ? <div className="product-grid">{visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} onOpen={onOpenProduct} isWishlisted={wishlist.includes(product.id)} onToggleWishlist={onToggleWishlist} />)}</div> : <div className="empty-state"><span>✳</span><h2>No pieces found</h2><p>Try a different search or clear the filters to see the full edit.</p><button className="button button-dark" onClick={clearFilters}>Clear filters</button></div>}
      </section>
    </div>
  </main>;
}
