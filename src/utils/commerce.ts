export type BotanicalCategory =
  | 'Roots & Rhizomes'
  | 'Seeds & Spices'
  | 'Leaves & Flowers'
  | 'Barks & Woods'
  | 'Powders, Resins & Minerals';

export type PackSize = '100g' | '250g' | '500g' | '1kg';

export type SortOption = 'catalog-asc' | 'name-asc' | 'price-asc' | 'price-desc';

export interface Product {
  id: number;
  code: string;
  name: string;
  botanicalName: string;
  category: BotanicalCategory;
  form: string;
  basePricePer100g: number;
  image: string;
  description: string;
  sourcingNote: string;
  featured?: boolean;
  inStock: boolean;
}

export interface CartItem {
  productId: number;
  code: string;
  name: string;
  botanicalName: string;
  category: BotanicalCategory;
  image: string;
  packSize: PackSize;
  unitPrice: number;
  quantity: number;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  address: string;
  pincode: string;
  notes: string;
}

export interface CartTotals {
  itemCount: number;
  totalWeightGrams: number;
  subtotal: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  amountToFreeDelivery: number;
  grandTotal: number;
}

export const PACK_SIZES: PackSize[] = ['100g', '250g', '500g', '1kg'];

export const PACK_GRAMS: Record<PackSize, number> = {
  '100g': 100,
  '250g': 250,
  '500g': 500,
  '1kg': 1000,
};

const PACK_MULTIPLIERS: Record<PackSize, number> = {
  '100g': 1,
  '250g': 2.35,
  '500g': 4.4,
  '1kg': 8.2,
};

export const FREE_DELIVERY_THRESHOLD = 999;
export const STANDARD_DELIVERY_FEE = 60;
export const STORE_WHATSAPP_NUMBER = '919845000478';

export function calculatePackPrice(basePricePer100g: number, pack: PackSize): number {
  const raw = basePricePer100g * PACK_MULTIPLIERS[pack];
  return Math.max(20, Math.round(raw / 5) * 5);
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function calculateCartTotals(items: CartItem[]): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalWeightGrams = items.reduce(
    (sum, item) => sum + PACK_GRAMS[item.packSize] * item.quantity,
    0,
  );
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  const amountToFreeDelivery =
    subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : FREE_DELIVERY_THRESHOLD - subtotal;
  const grandTotal = subtotal + deliveryFee;

  return {
    itemCount,
    totalWeightGrams,
    subtotal,
    deliveryFee,
    freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
    amountToFreeDelivery,
    grandTotal,
  };
}

export function validateCheckoutForm(customer: CustomerDetails): Record<string, string> {
  const errors: Record<string, string> = {};
  if (customer.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const digits = customer.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Enter a valid 10-digit WhatsApp or mobile number.';
  }
  if (customer.address.trim().length < 8) {
    errors.address = 'Please enter a complete street address and city.';
  }
  if (!/^[A-Za-z0-9\s-]{5,10}$/.test(customer.pincode.trim())) {
    errors.pincode = 'Enter a valid 6-digit PIN or postal code.';
  }
  return errors;
}

export function generateOrderReference(seed?: number): string {
  const num = seed ?? Math.floor(1000 + Math.random() * 9000);
  return `AK-${num}`;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  customer: CustomerDetails,
  totals: CartTotals,
  orderRef: string,
): string {
  const lines: string[] = [
    `*AMRUTH KESARI — NEW ORDER (${orderRef})*`,
    '',
    '*Items Ordered:*',
    ...items.map(
      (item, index) =>
        `${index + 1}. ${item.name} (${item.code}) — ${item.packSize} x ${item.quantity} = ${formatCurrency(item.unitPrice * item.quantity)}`,
    ),
    '',
    `Subtotal: ${formatCurrency(totals.subtotal)}`,
    `Shipping: ${totals.deliveryFee === 0 ? 'Free' : formatCurrency(totals.deliveryFee)}`,
    `*Total Payable: ${formatCurrency(totals.grandTotal)}*`,
    '',
    '*Delivery Details:*',
    `Name: ${customer.fullName.trim()}`,
    `Phone: ${customer.phone.trim()}`,
    `Address: ${customer.address.trim()}`,
    `PIN Code: ${customer.pincode.trim()}`,
  ];

  if (customer.notes.trim()) {
    lines.push(`Notes: ${customer.notes.trim()}`);
  }

  lines.push('', 'Please confirm availability and payment link / COD dispatch.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const sanitized = phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${sanitized}?text=${encodeURIComponent(message)}`;
}

export function filterAndSortCatalog(
  products: Product[],
  options: {
    query: string;
    category: 'All' | BotanicalCategory;
    sort: SortOption;
  },
): Product[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory =
      options.category === 'All' || product.category === options.category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const cleanCode = product.code.replace('#', '').toLowerCase();
    return (
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.botanicalName.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery) ||
      product.form.toLowerCase().includes(normalizedQuery) ||
      product.code.toLowerCase().includes(normalizedQuery) ||
      cleanCode === normalizedQuery ||
      String(product.id) === normalizedQuery
    );
  });

  const sorted = [...filtered];
  switch (options.sort) {
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'price-asc':
      sorted.sort((a, b) => a.basePricePer100g - b.basePricePer100g || a.id - b.id);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.basePricePer100g - a.basePricePer100g || a.id - b.id);
      break;
    case 'catalog-asc':
    default:
      sorted.sort((a, b) => a.id - b.id);
      break;
  }

  return sorted;
}
