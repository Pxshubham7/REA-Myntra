import React, { useEffect, useRef, useState } from 'react';
import { products } from '../data/products.js';
import Icon from './Icon.jsx';

function normalize(value) {
  return value.toLowerCase().replace(/men['’]s/g, 'men').replace(/[^a-z0-9]+/g, ' ').trim();
}

export default function Header({ query, bagCount, wishlistCount, onNavigate, onSearch }) {
  const [value, setValue] = useState(query || '');
  const [focused, setFocused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const inputRef = useRef(null);
  useEffect(() => setValue(query || ''), [query]);

  const terms = normalize(value).split(' ').filter(Boolean);
  const suggestions = value.trim() ? products.filter((product) => {
    const text = normalize([product.brand, product.name, product.category, product.department, product.type, ...(product.keywords || [])].join(' '));
    return terms.every((term) => text.includes(term));
  }).slice(0, 4) : [];

  function submit(event) {
    event.preventDefault();
    setFocused(false);
    onSearch(value.trim());
  }

  function chooseSuggestion(product) {
    setValue(product.name);
    setFocused(false);
    onNavigate('/product/' + product.id);
  }

  const navItems = [
    ['NEW ARRIVALS', 'All'], ['WOMEN', 'Women'], ['MEN', 'Men'], ['FOOTWEAR', 'Footwear'], ['BEAUTY', 'Beauty'], ['HOME', 'Home'],
  ];

  return <>
    <div className="topline"><span>MADE FOR THE WAY YOU MOVE</span><span className="topline-dot">✳</span><span>NEW NOTES, EVERY WEEK</span></div>
    <header className="site-header">
      <button className="icon-button mobile-menu-trigger" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
      <button className="wordmark" onClick={() => { setMenuOpen(false); onNavigate('/'); }} aria-label="Looma home"><span className="wordmark-mark">l</span>looma<span className="wordmark-period">.</span></button>
      <nav className={'main-nav' + (menuOpen ? ' is-open' : '')} aria-label="Main navigation">
        {navItems.map(([label, category]) => <button key={label} onClick={() => { setMenuOpen(false); onNavigate(category === 'All' ? '/search' : '/search?category=' + encodeURIComponent(category)); }}>{label}</button>)}
      </nav>
      <form className="search-box" role="search" onSubmit={submit}>
        <button aria-label="Search" type="submit"><Icon name="search" size={19} /></button>
        <input ref={inputRef} value={value} onChange={(event) => setValue(event.target.value)} onFocus={() => setFocused(true)} onBlur={() => window.setTimeout(() => setFocused(false), 150)} placeholder="Search pieces, brands and more" aria-label="Search pieces, brands and more" aria-autocomplete="list" aria-expanded={focused && suggestions.length > 0} />
        {value && <button className="search-clear" type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => { setValue(''); inputRef.current?.focus(); }} aria-label="Clear search"><Icon name="close" size={15} /></button>}
        {focused && value.trim() && <div className="suggestion-panel" role="listbox" aria-label="Search suggestions">
          {suggestions.length ? suggestions.map((product) => <button type="button" role="option" key={product.id} onMouseDown={(event) => event.preventDefault()} onClick={() => chooseSuggestion(product)}><span className="suggestion-icon"><Icon name="search" size={15} /></span><span><b>{product.name}</b><small>{product.brand} · {product.category}</small></span><Icon name="arrow" size={15} /></button>) : <div className="suggestion-empty">Press Enter to search for “{value}”</div>}
        </div>}
      </form>
      <div className="header-actions">
        <button className="header-action" onClick={() => onNavigate('/wishlist')} aria-label={'Wishlist, ' + wishlistCount + ' saved'}><span className="header-icon"><Icon name="heart" />{wishlistCount > 0 && <i className="count-badge">{wishlistCount}</i>}</span><small>Saved</small></button>
        <button className="header-action" onClick={() => onNavigate('/bag')} aria-label={'Shopping bag, ' + bagCount + ' items'}><span className="header-icon"><Icon name="bag" />{bagCount > 0 && <i className="count-badge">{bagCount}</i>}</span><small>Bag</small></button>
      </div>
    </header>
  </>;
}
