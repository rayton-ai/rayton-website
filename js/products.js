// ===== RAYTON - Single source of product data =====
// Shared by index cards, product pages, sticky bar, and the contact form prefill.
// `id` matches the product-detail element id / ?product= query value.

window.RAYTON_PRODUCTS = {
  'falcon-k':        { name: 'Falcon K2',        family: 'falcon',      price: '₩15,700,000', inquiry: false },
  'falcon-k-lite':   { name: 'Falcon K Lite',    family: 'falcon',      price: '₩13,070,000', inquiry: false },
  'falcon-k2-ultra': { name: 'Falcon K2 Ultra',  family: 'falcon',      price: '출시 예정', inquiry: true  },
  'robin-w':         { name: 'Robin W',          family: 'robin',       price: '₩8,560,000',  inquiry: false },
  'robin-e1x-plus':  { name: 'Robin E1X Plus',   family: 'robin',       price: '₩8,560,000',  inquiry: false },
  'hummingbird-180':   { name: 'Hummingbird 180',   family: 'hummingbird', price: '출시 예정', inquiry: true  },
  'hummingbird-mini':  { name: 'Hummingbird Mini',  family: 'hummingbird', price: '출시 예정', inquiry: true  },
  'hummingbird-auto':  { name: 'Hummingbird HD1',   family: 'hummingbird', price: '₩2,230,000',  inquiry: false },
  'hummingbird-robot': { name: 'Hummingbird HD1-R', family: 'hummingbird', price: '₩2,230,000',  inquiry: false },
};

// Back-compat alias for existing inline code that referenced `productData`.
window.productData = window.RAYTON_PRODUCTS;
