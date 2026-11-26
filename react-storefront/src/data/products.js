export const categories = ['All', 'Women', 'Men', 'Footwear', 'Beauty', 'Accessories', 'Home'];

export const products = [
  {
    id: 'stride-runner', brand: 'NORTHLINE', name: 'Stride mesh running shoes', category: 'Footwear', department: 'Men', type: 'Running shoes',
    price: 1890, mrp: 3490, rating: 4.7, reviews: 284, badge: 'JUST IN', art: 'sneaker', color: '#65747b', accent: '#d9c07b',
    keywords: ['men running shoes mens sports trainer gym sneaker active'], sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    description: 'A light, everyday runner with a breathable knit upper and a cushioned sole made for long city days.',
    details: ['Breathable engineered mesh upper', 'Soft, removable comfort footbed', 'Flexible rubber outsole', 'Made for road running and daily wear'],
  },
  {
    id: 'form-knit-top', brand: 'SUNDAY STUDIO', name: 'Form rib-knit tank', category: 'Women', department: 'Women', type: 'Top',
    price: 890, mrp: 1490, rating: 4.5, reviews: 136, badge: 'BESTSELLER', art: 'top', color: '#a7a88c', accent: '#f2d9bf',
    keywords: ['women sleeveless top knit tank'], sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'A soft rib-knit layer with a clean neckline and an easy fit that works from weekday to weekend.',
    details: ['Cotton-rich rib knit', 'Scoop neckline', 'Regular fit', 'Machine wash cold'],
  },
  {
    id: 'solstice-dress', brand: 'MORNING DEW', name: 'Solstice tie-waist dress', category: 'Women', department: 'Women', type: 'Dresses',
    price: 2290, mrp: 3990, rating: 4.8, reviews: 92, badge: 'NEW COLOUR', art: 'dress', color: '#c98572', accent: '#f2d9b9',
    keywords: ['women summer midi dress floral'], sizes: ['XS', 'S', 'M', 'L'],
    description: 'An airy midi dress in a warm, sun-washed print, finished with a self-tie waist and relaxed sleeves.',
    details: ['Lightweight woven cotton', 'Midi length with side pockets', 'Self-tie waist', 'Lined through the body'],
  },
  {
    id: 'arc-bag', brand: 'OBJECTS FOR NOW', name: 'Arc soft-shoulder bag', category: 'Accessories', department: 'Women', type: 'Bags',
    price: 2490, mrp: 4290, rating: 4.6, reviews: 61, badge: 'EDITOR PICK', art: 'bag', color: '#9f735c', accent: '#dfc6a6',
    keywords: ['women brown handbag purse shoulder bag'], sizes: ['One size'],
    description: 'A softly structured shoulder bag with a curved profile and room for the things you carry every day.',
    details: ['Textured vegan leather', 'Magnetic top closure', 'Interior slip pocket', 'Adjustable shoulder strap'],
  },
  {
    id: 'linen-shirt', brand: 'FIELD NOTES', name: 'Easy linen-blend shirt', category: 'Men', department: 'Men', type: 'Shirts',
    price: 1590, mrp: 2790, rating: 4.4, reviews: 118, badge: 'EASY LAYER', art: 'shirt', color: '#7b8d83', accent: '#e9ddbf',
    keywords: ['men shirt linen casual button down'], sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'An easy-going shirt in a breathable linen blend. Wear it buttoned or open over a favourite tee.',
    details: ['Linen-cotton blend', 'Relaxed fit', 'Button-front closure', 'Responsibly sourced fibres'],
  },
  {
    id: 'city-runner', brand: 'NORTHLINE', name: 'City pace retro runner', category: 'Footwear', department: 'Men', type: 'Running shoes',
    price: 2390, mrp: 3990, rating: 4.6, reviews: 203, badge: 'GOOD FIND', art: 'sneaker', color: '#b5784f', accent: '#d8d7c9',
    keywords: ['men running shoes casual sneaker jogger'], sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    description: 'A retro-inspired runner with a supportive shape, tonal panels and enough cushion for everyday miles.',
    details: ['Suede-look and mesh panels', 'Padded collar', 'Grippy rubber outsole', 'Comfort footbed'],
  },
  {
    id: 'wide-leg-denim', brand: 'SUNDAY STUDIO', name: 'Weekend wide-leg denim', category: 'Women', department: 'Women', type: 'Jeans',
    price: 1790, mrp: 2990, rating: 4.5, reviews: 74, badge: 'MOST LOVED', art: 'pants', color: '#6e8190', accent: '#d5c7ab',
    keywords: ['women jeans blue denim wide leg'], sizes: ['26', '28', '30', '32', '34'],
    description: 'A relaxed, high-rise jean with a generous leg and a softly washed blue finish.',
    details: ['Midweight cotton denim', 'High-rise waist', 'Wide-leg silhouette', 'Five-pocket styling'],
  },
  {
    id: 'studio-sneaker', brand: 'FORM / FUNCTION', name: 'Everyday court sneaker', category: 'Footwear', department: 'Women', type: 'Sneakers',
    price: 1990, mrp: 3290, rating: 4.3, reviews: 58, badge: 'NEW', art: 'sneaker', color: '#dedbd0', accent: '#c48263',
    keywords: ['women white sneakers shoes court'], sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
    description: 'A clean court silhouette with a soft lining and understated contrast details.',
    details: ['Smooth synthetic upper', 'Padded textile lining', 'Cushioned insole', 'Wipe clean'],
  },
  {
    id: 'dew-serum', brand: 'GOOD FORMULA', name: 'Dew drop daily serum', category: 'Beauty', department: 'Beauty', type: 'Skincare',
    price: 790, mrp: 1190, rating: 4.7, reviews: 311, badge: 'DAILY RITUAL', art: 'bottle', color: '#d7b794', accent: '#738b7a',
    keywords: ['beauty skincare face serum glow'], sizes: ['30 ml'],
    description: 'A lightweight daily serum for a comfortable, hydrated feel. Patch test before use.',
    details: ['30 ml glass bottle', 'Lightweight gel texture', 'For external use only', 'Store away from direct sunlight'],
  },
  {
    id: 'gold-hoops', brand: 'OBJECTS FOR NOW', name: 'Small orbit hoops', category: 'Accessories', department: 'Women', type: 'Jewellery',
    price: 690, mrp: 1190, rating: 4.4, reviews: 45, badge: 'LITTLE THING', art: 'jewellery', color: '#c79c56', accent: '#ead8b2',
    keywords: ['gold earrings jewellery hoops'], sizes: ['One size'],
    description: 'Lightweight, polished hoops with a softly rounded profile for everyday wear.',
    details: ['Gold-tone plated metal', 'Push-back fastening', 'Avoid water and perfume', 'Comes in a keepsake pouch'],
  },
  {
    id: 'soft-cushion', brand: 'SLOW HOUSE', name: 'Soft cotton cushion cover', category: 'Home', department: 'Home', type: 'Home decor',
    price: 990, mrp: 1590, rating: 4.6, reviews: 39, badge: 'HOME EDIT', art: 'cushion', color: '#b6a394', accent: '#e8ddc8',
    keywords: ['home living decor cushion cover'], sizes: ['45 × 45 cm'],
    description: 'A textured cotton cushion cover to add a quiet note of colour to your favourite corner.',
    details: ['100% cotton shell', 'Concealed zip closure', 'Insert sold separately', 'Gentle wash'],
  },
];

export const getProduct = (id) => products.find((product) => product.id === id);
