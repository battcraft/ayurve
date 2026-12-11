import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  calculateCartTotals,
  calculatePackPrice,
  filterAndSortCatalog,
  validateCheckoutForm,
  type CartItem,
  type Product,
} from './commerce';
import { CATALOG_PRODUCTS } from '../data/catalog';

const sampleProducts: Product[] = [
  {
    id: 35,
    code: '#035',
    name: 'Ashwagandha',
    botanicalName: 'Withania somnifera',
    category: 'Roots & Rhizomes',
    form: 'Whole Dried Root',
    basePricePer100g: 160,
    image: '/src/assets/images/cat_roots_rhizomes_1796993352981.jpg',
    description: 'Sun-dried mature root.',
    sourcingNote: 'Harvested in Neemuch, Madhya Pradesh.',
    featured: true,
    inStock: true,
  },
  {
    id: 132,
    code: '#132',
    name: 'Elakki',
    botanicalName: 'Cardamom, Elettaria cardamomum',
    category: 'Seeds & Spices',
    form: 'Whole Green Pods',
    basePricePer100g: 420,
    image: '/src/assets/images/cat_seeds_spices_1796993353572.jpg',
    description: 'Aromatic whole cardamom pods.',
    sourcingNote: 'Idukki hills harvest.',
    featured: true,
    inStock: true,
  },
  {
    id: 94,
    code: '#094',
    name: 'Bramhi',
    botanicalName: 'Centella asiatica',
    category: 'Leaves & Flowers',
    form: 'Shade-Dried Herb',
    basePricePer100g: 140,
    image: '/src/assets/images/cat_flowers_leaves_1796993354165.jpg',
    description: 'Whole shade-dried leaves.',
    sourcingNote: 'Clean wetland harvest.',
    inStock: true,
  },
];

test('calculatePackPrice applies multi-pack discounts rounded to 5', () => {
  assert.equal(calculatePackPrice(100, '100g'), 100);
  assert.equal(calculatePackPrice(100, '250g'), 235);
  assert.equal(calculatePackPrice(100, '500g'), 440);
  assert.equal(calculatePackPrice(100, '1kg'), 820);
});

test('calculateCartTotals computes subtotal, weight, and free shipping threshold', () => {
  const items: CartItem[] = [
    {
      productId: 35,
      code: '#035',
      name: 'Ashwagandha',
      botanicalName: 'Withania somnifera',
      category: 'Roots & Rhizomes',
      image: '/src/assets/images/cat_roots_rhizomes_1796993352981.jpg',
      packSize: '250g',
      unitPrice: 375,
      quantity: 2,
    },
  ];

  const underThreshold = calculateCartTotals(items);
  assert.equal(underThreshold.itemCount, 2);
  assert.equal(underThreshold.totalWeightGrams, 500);
  assert.equal(underThreshold.subtotal, 750);
  assert.equal(underThreshold.deliveryFee, 60);
  assert.equal(underThreshold.amountToFreeDelivery, 249);
  assert.equal(underThreshold.grandTotal, 810);

  const overThreshold = calculateCartTotals([
    ...items,
    {
      productId: 132,
      code: '#132',
      name: 'Elakki',
      botanicalName: 'Elettaria cardamomum',
      category: 'Seeds & Spices',
      image: '/src/assets/images/cat_seeds_spices_1796993353572.jpg',
      packSize: '100g',
      unitPrice: 420,
      quantity: 1,
    },
  ]);
  assert.equal(overThreshold.subtotal, 1170);
  assert.equal(overThreshold.deliveryFee, 0);
  assert.equal(overThreshold.amountToFreeDelivery, 0);
  assert.equal(overThreshold.grandTotal, 1170);
});

test('validateCheckoutForm enforces required delivery fields', () => {
  const invalid = validateCheckoutForm({
    fullName: 'A',
    phone: '123',
    address: 'Short',
    pincode: '12',
    notes: '',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.phone);
  assert.ok(invalid.address);
  assert.ok(invalid.pincode);

  const valid = validateCheckoutForm({
    fullName: 'Ananya Rao',
    phone: '9845012345',
    address: '42 Malleswaram 8th Cross, Bengaluru',
    pincode: '560003',
    notes: 'Deliver after 4 PM',
  });
  assert.deepEqual(valid, {});
});

test('buildWhatsAppOrderMessage and buildWhatsAppUrl format clean itemized payloads', () => {
  const items: CartItem[] = [
    {
      productId: 35,
      code: '#035',
      name: 'Ashwagandha',
      botanicalName: 'Withania somnifera',
      category: 'Roots & Rhizomes',
      image: '/src/assets/images/cat_roots_rhizomes_1796993352981.jpg',
      packSize: '100g',
      unitPrice: 160,
      quantity: 2,
    },
  ];
  const customer = {
    fullName: 'Ananya Rao',
    phone: '9845012345',
    address: '42 Malleswaram 8th Cross, Bengaluru',
    pincode: '560003',
    notes: '',
  };
  const totals = calculateCartTotals(items);
  const message = buildWhatsAppOrderMessage(items, customer, totals, 'AK-4021');
  assert.match(message, /AK-4021/);
  assert.match(message, /Ashwagandha \(#035\) — 100g x 2 = ₹320/);
  assert.match(message, /Ananya Rao/);

  const url = buildWhatsAppUrl('+91 98450-00478', message);
  assert.ok(url.startsWith('https://wa.me/919845000478?text='));
});

test('filterAndSortCatalog matches botanical names, catalog codes, and sort orders', () => {
  const byBotanical = filterAndSortCatalog(sampleProducts, {
    query: 'Withania',
    category: 'All',
    sort: 'catalog-asc',
  });
  assert.equal(byBotanical.length, 1);
  assert.equal(byBotanical[0].id, 35);

  const byCode = filterAndSortCatalog(sampleProducts, {
    query: '132',
    category: 'All',
    sort: 'catalog-asc',
  });
  assert.equal(byCode.length, 1);
  assert.equal(byCode[0].name, 'Elakki');

  const sortedByPriceDesc = filterAndSortCatalog(sampleProducts, {
    query: '',
    category: 'All',
    sort: 'price-desc',
  });
  assert.deepEqual(
    sortedByPriceDesc.map((p) => p.id),
    [132, 35, 94],
  );
});

test('CATALOG_PRODUCTS contains all 478 unique botanical items with valid images', () => {
  assert.equal(CATALOG_PRODUCTS.length, 478);
  const ids = new Set(CATALOG_PRODUCTS.map((p) => p.id));
  assert.equal(ids.size, 478);
  for (const product of CATALOG_PRODUCTS) {
    assert.ok(product.name.length > 0);
    assert.ok(product.botanicalName.length > 0);
    assert.ok(product.image.startsWith('/src/assets/images/'));
    assert.ok(product.basePricePer100g >= 60);
  }
});
