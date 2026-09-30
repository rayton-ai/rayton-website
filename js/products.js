// ===== RAYTON - Single source of product data =====
// Shared by index cards, product pages, sticky bar, and the contact form prefill.
// `id` matches the product-detail element id / ?product= query value.
// Prices are intentionally not published on the site — inquiries only.

window.RAYTON_PRODUCTS = {
  'falcon-k':        { name: 'Falcon K2',        family: 'falcon' },
  'falcon-k-lite':   { name: 'Falcon K Lite',    family: 'falcon' },
  'falcon-k2-ultra': { name: 'Falcon K2 Ultra',  family: 'falcon' },
  'robin-w':         { name: 'Robin W',          family: 'robin' },
  'robin-e1x-plus':  { name: 'Robin E1X Plus',   family: 'robin' },
  'hummingbird-180':   { name: 'Hummingbird HD1-180', family: 'hummingbird' },
  'hummingbird-mini':  { name: 'Hummingbird Mini',  family: 'hummingbird' },
  'hummingbird-auto':  { name: 'Hummingbird HD1',   family: 'hummingbird' },
  'hummingbird-robot': { name: 'Hummingbird HD1-R', family: 'hummingbird' },
};

// Back-compat alias for existing inline code that referenced `productData`.
window.productData = window.RAYTON_PRODUCTS;
