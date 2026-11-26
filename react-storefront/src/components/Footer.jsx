import React from 'react';
import Icon from './Icon.jsx';

export default function Footer({ onNavigate }) {
  return <footer className="site-footer">
    <div className="footer-main page-shell"><div className="footer-brand"><button className="wordmark footer-wordmark" onClick={() => onNavigate('/')}><span className="wordmark-mark">l</span>looma<span className="wordmark-period">.</span></button><p>Good pieces for the days that make up a life.</p><span className="footer-stamp">CONSIDERED, NOT COMPLICATED.</span></div>
      <div className="footer-links"><b>EXPLORE</b><button onClick={() => onNavigate('/search')}>All pieces</button><button onClick={() => onNavigate('/search?category=Women')}>Women</button><button onClick={() => onNavigate('/search?category=Men')}>Men</button><button onClick={() => onNavigate('/search?category=Footwear')}>Footwear</button></div>
      <div className="footer-links"><b>YOUR EDIT</b><button onClick={() => onNavigate('/wishlist')}>Saved pieces</button><button onClick={() => onNavigate('/bag')}>Shopping bag</button><button onClick={() => onNavigate('/search?category=Beauty')}>Beauty</button><button onClick={() => onNavigate('/search?category=Home')}>Home</button></div>
      <div className="footer-note"><span className="eyebrow">A NOTE FROM LOOMA</span><p>Thoughtful style starts with the pieces you reach for again.</p><button className="footer-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <Icon name="arrow" size={15} /></button></div>
    </div>
    <div className="footer-bottom page-shell"><span>© 2026 LOOMA STUDIO · DEMO STOREFRONT</span><span>Original mock catalog & illustrations</span></div>
  </footer>;
}
