import React from 'react';

function ArtworkShape({ product, variant }) {
  const dark = product.color || '#7d8c82';
  const light = product.accent || '#e8d8c2';
  switch (product.art) {
    case 'sneaker':
      return <g transform={'rotate(' + (variant === 1 ? '-6' : variant === 2 ? '5' : '0') + ' 180 185)'}>
        <path d="M64 210c24-4 49-11 63-32l19-42c7-15 17-20 28-12l36 38c12 13 29 20 48 23 20 3 36 14 43 31l8 17c4 9-2 18-13 18H75c-20 0-30-19-11-41Z" fill={dark} />
        <path d="M66 226c49 4 121-6 199-3 24 1 40 7 47 22 4 8-1 16-12 17H82c-22 0-34-17-16-36Z" fill={light} />
        <path d="m142 179 45 4m-37-17 48 5m-39-18 47 6" stroke="#f8f5eb" strokeWidth="8" strokeLinecap="round" />
        <path d="M73 227c65 8 154-9 229-4" stroke="#576168" strokeWidth="4" opacity=".32" />
      </g>;
    case 'dress':
      return <g>
        <path d="M145 63c9 14 23 20 36 20s27-6 36-20l28 24 37 163c-38 20-163 20-201 0l37-163 27-24Z" fill={dark} />
        <path d="m146 63 10-25h50l11 25c-8 16-20 23-36 23s-28-7-35-23Z" fill={light} />
        <path d="M140 129c27 12 63 12 93 0m-118 71c43 15 101 15 145 0" stroke={light} strokeWidth="5" opacity=".8" />
        <path d="M178 84v63" stroke="#fff" strokeWidth="3" opacity=".7" />
      </g>;
    case 'bag':
      return <g>
        <path d="M103 114h154l24 127c2 12-7 21-19 21H98c-12 0-21-9-19-21l24-127Z" fill={dark} />
        <path d="M139 117V93c0-25 17-42 41-42s41 17 41 42v24" fill="none" stroke={light} strokeWidth="12" strokeLinecap="round" />
        <path d="M104 144h152" stroke={light} strokeWidth="4" opacity=".8" />
        <circle cx="180" cy="183" r="7" fill={light} />
      </g>;
    case 'pants':
      return <g>
        <path d="M111 53h138l-6 79-18 139h-53l-12-114-13 114H94l19-139-2-79Z" fill={dark} />
        <path d="M111 54h138v35H111z" fill={light} opacity=".85" />
        <path d="M180 89v64m-58-58-12 88m127-88 12 88" stroke="#f6f3eb" strokeWidth="4" opacity=".45" />
        <path d="M172 92h16m-16 12h16" stroke="#3f535e" strokeWidth="3" />
      </g>;
    case 'bottle':
      return <g>
        <rect x="151" y="55" width="58" height="25" rx="5" fill={light} />
        <path d="M157 80h46l17 30v128c0 16-10 26-25 26h-30c-15 0-25-10-25-26V110l17-30Z" fill={dark} />
        <rect x="152" y="149" width="54" height="47" rx="3" fill="#f7f3e8" opacity=".9" />
        <path d="M164 163h30m-25 10h20" stroke={dark} strokeWidth="4" strokeLinecap="round" />
        <path d="M162 111h36" stroke={light} strokeWidth="5" />
      </g>;
    case 'jewellery':
      return <g fill="none" stroke={dark} strokeWidth="12">
        <circle cx="135" cy="154" r="43" /><circle cx="225" cy="154" r="43" />
        <path d="M135 95v14m90-14v14" strokeWidth="7" strokeLinecap="round" />
        <circle cx="135" cy="154" r="28" stroke={light} strokeWidth="4" /><circle cx="225" cy="154" r="28" stroke={light} strokeWidth="4" />
      </g>;
    case 'cushion':
      return <g>
        <path d="m91 89 178 4 15 157-185 7-19-168Z" fill={dark} />
        <path d="m105 103 148 3 11 131-151 8-8-142Z" fill="none" stroke={light} strokeWidth="5" opacity=".8" />
        <path d="M105 178c43-37 84 41 151 3" fill="none" stroke={light} strokeWidth="5" opacity=".5" />
      </g>;
    case 'top':
      return <g>
        <path d="m124 70 33-19h46l34 19 41 27-23 42-23-13v116c-33 15-90 15-124 0V126l-22 13-23-42 61-27Z" fill={dark} />
        <path d="M157 51c3 21 10 31 23 31s20-10 23-31" fill="none" stroke={light} strokeWidth="8" />
        <path d="M138 112v103m83-103v103" stroke={light} strokeWidth="3" opacity=".5" />
      </g>;
    case 'shirt':
    default:
      return <g>
        <path d="m125 59 34-20h42l33 20 49 39-27 38-25-17v125c-34 16-89 16-123 0V119l-25 17-27-38 49-39Z" fill={dark} />
        <path d="m160 40 20 28 20-28m-20 28v175" fill="none" stroke={light} strokeWidth="6" />
        <circle cx="181" cy="103" r="3" fill={light} /><circle cx="181" cy="132" r="3" fill={light} /><circle cx="181" cy="161" r="3" fill={light} />
      </g>;
  }
}

const backdrops = ['#eee9de', '#e5e9e4', '#efe6e1'];

export default function ProductArtwork({ product, variant = 0, className = '' }) {
  const bg = backdrops[variant % backdrops.length];
  return <div className={'product-artwork art-' + product.art + ' ' + className} style={{ '--art-bg': bg }}>
    <svg viewBox="0 0 360 300" role="img" aria-label={product.name}>
      <ellipse cx="180" cy="251" rx="110" ry="13" fill="#18241f" opacity=".08" />
      <ArtworkShape product={product} variant={variant} />
      <circle cx="286" cy="52" r="18" fill={product.accent} opacity=".45" />
      <path d="M52 56h20m-10-10v20" stroke={product.color} strokeWidth="2" opacity=".35" />
    </svg>
    <span className="artwork-caption">LOOMA / OBJECT STUDY {String(variant + 1).padStart(2, '0')}</span>
  </div>;
}
