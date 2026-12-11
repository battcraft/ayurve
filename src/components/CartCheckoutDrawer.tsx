import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  calculateCartTotals,
  formatCurrency,
  generateOrderReference,
  STORE_WHATSAPP_NUMBER,
  validateCheckoutForm,
  type CartItem,
  type CustomerDetails,
  type PackSize,
} from '../utils/commerce';

interface CartCheckoutDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: number, packSize: PackSize, delta: number) => void;
  onRemoveItem: (productId: number, packSize: PackSize) => void;
  onClearBag: () => void;
}

interface ConfirmedOrderReceipt {
  orderRef: string;
  items: CartItem[];
  customer: CustomerDetails;
  grandTotal: number;
  message: string;
  whatsAppUrl: string;
}

const EMPTY_CUSTOMER: CustomerDetails = {
  fullName: '',
  phone: '',
  address: '',
  pincode: '',
  notes: '',
};

export function CartCheckoutDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: CartCheckoutDrawerProps) {
  const [customer, setCustomer] = useState<CustomerDetails>(EMPTY_CUSTOMER);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<ConfirmedOrderReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const totals = calculateCartTotals(items);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (items.length > 0 && receipt) {
      setReceipt(null);
    }
  }, [items.length, receipt]);

  if (!open) return null;

  const progressPct = Math.min(
    100,
    Math.round((totals.subtotal / totals.freeDeliveryThreshold) * 100),
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(customer);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const orderRef = generateOrderReference();
    const message = buildWhatsAppOrderMessage(items, customer, totals, orderRef);
    const whatsAppUrl = buildWhatsAppUrl(STORE_WHATSAPP_NUMBER, message);

    setReceipt({
      orderRef,
      items: [...items],
      customer: { ...customer },
      grandTotal: totals.grandTotal,
      message,
      whatsAppUrl,
    });
    onClearBag();
  };

  const handleCopySummary = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag and fast WhatsApp checkout"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg h-full bg-[#FAFAF8] border-l border-[#E5E3DC] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-white border-b border-[#E5E3DC] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#181917]">
              {receipt ? 'Order Summary Ready' : 'Your Apothecary Bag'}
            </h2>
            {!receipt && (
              <p className="text-xs font-mono tabular-nums text-[#5C5F58]">
                {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'} ·{' '}
                {totals.totalWeightGrams}g total
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#E5E3DC] bg-white text-[#181917] hover:bg-[#F2F1ED] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {receipt ? (
            <div className="space-y-5">
              <div className="bg-white border border-[#1B4332]/30 rounded-lg p-5 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono tabular-nums font-medium text-[#1B4332]">
                    Order Reference {receipt.orderRef}
                  </span>
                  <span className="text-xs font-medium text-[#1B4332]">
                    Prepared for WhatsApp
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#181917]">
                  Send Your Order to Amruth Kesari
                </h3>
                <p className="text-sm text-[#4A4D46] leading-relaxed">
                  Your itemized botanical order is ready. Tap below to open WhatsApp with your pre-filled order message, or copy the summary directly.
                </p>

                <div className="pt-2 flex flex-col gap-2.5">
                  <a
                    href={receipt.whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-md bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Open WhatsApp &amp; Send Order ({formatCurrency(receipt.grandTotal)})</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md border border-[#D4D0C7] bg-white hover:bg-[#F2F1ED] text-[#181917] text-sm font-medium transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
                        <span>Order Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Order Text</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="bg-white border border-[#E5E3DC] rounded-lg p-4 space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-[#5C5F58]">
                  Itemized Receipt
                </h4>
                <ul className="divide-y divide-[#F0EDE6] text-sm">
                  {receipt.items.map((item) => (
                    <li
                      key={`${item.productId}-${item.packSize}`}
                      className="py-2 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#181917] truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#5C5F58]">
                          {item.code} · {item.packSize} × {item.quantity}
                        </p>
                      </div>
                      <span className="font-mono tabular-nums font-medium text-[#181917] shrink-0">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 border-t border-[#E5E3DC] text-xs text-[#5C5F58] space-y-1">
                  <p className="font-medium text-[#181917]">
                    Deliver to: {receipt.customer.fullName} ({receipt.customer.phone})
                  </p>
                  <p>
                    {receipt.customer.address}, PIN {receipt.customer.pincode}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  onClose();
                }}
                className="w-full py-2.5 text-sm font-medium text-[#1B4332] hover:underline cursor-pointer"
              >
                Return to Storefront
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#F2F1ED] flex items-center justify-center text-[#5C5F58]">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-2xl font-semibold text-[#181917]">
                  Your bag is empty
                </h3>
                <p className="text-sm text-[#5C5F58] max-w-xs mx-auto">
                  Add whole roots, seeds, barks, or choornas from the catalog to start your WhatsApp order.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] rounded-md bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-medium cursor-pointer"
              >
                Explore Catalog
              </button>
            </div>
          ) : (
            <>
              <div className="bg-white border border-[#E5E3DC] rounded-lg p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#181917]">
                    {totals.amountToFreeDelivery === 0
                      ? 'Free standard delivery unlocked'
                      : `Add ${formatCurrency(totals.amountToFreeDelivery)} more for free delivery`}
                  </span>
                  <span className="font-mono tabular-nums text-[#5C5F58]">
                    {progressPct}%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#F2F1ED] overflow-hidden">
                  <div
                    className="h-full bg-[#1B4332] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              <ul className="space-y-3" aria-label="Items in shopping bag">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.packSize}`}
                    className="bg-white border border-[#E5E3DC] rounded-lg p-3.5 flex gap-3.5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-md object-cover bg-[#F2F1ED] shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-[#181917] truncate">
                            {item.name}
                          </h3>
                          <p className="text-xs text-[#5C5F58]">
                            {item.code} · {item.packSize} ·{' '}
                            <span className="font-mono tabular-nums">
                              {formatCurrency(item.unitPrice)}
                            </span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId, item.packSize)}
                          aria-label={`Remove ${item.name} ${item.packSize}`}
                          className="p-1.5 text-[#5C5F58] hover:text-[#B91C1C] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex items-center border border-[#D4D0C7] rounded-md bg-[#FAFAF8]">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.productId, item.packSize, -1)
                            }
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-9 h-9 inline-flex items-center justify-center text-[#181917] hover:bg-[#F2F1ED] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-xs font-mono tabular-nums font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.productId, item.packSize, 1)
                            }
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-9 h-9 inline-flex items-center justify-center text-[#181917] hover:bg-[#F2F1ED] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold font-mono tabular-nums text-[#181917]">
                          {formatCurrency(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="bg-white border border-[#E5E3DC] rounded-lg p-4 space-y-2 text-sm">
                <div className="flex justify-between text-[#5C5F58]">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums text-[#181917]">
                    {formatCurrency(totals.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C5F58]">
                  <span>Standard Shipping</span>
                  <span className="font-mono tabular-nums text-[#181917]">
                    {totals.deliveryFee === 0 ? 'Free' : formatCurrency(totals.deliveryFee)}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#E5E3DC] flex justify-between font-semibold text-base text-[#181917]">
                  <span>Total Payable</span>
                  <span className="font-mono tabular-nums">
                    {formatCurrency(totals.grandTotal)}
                  </span>
                </div>
              </div>

              <form
                id="whatsapp-checkout-form"
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-[#E5E3DC] rounded-lg p-4 space-y-3.5"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#181917]">
                    Fast WhatsApp Delivery Details
                  </h3>
                  <p className="text-xs text-[#5C5F58]">
                    Pay via UPI or Cash on Delivery once confirmed on WhatsApp.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-medium text-[#181917] mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customer.fullName}
                    onChange={(e) => {
                      setCustomer((c) => ({ ...c, fullName: e.target.value }));
                      if (errors.fullName) setErrors((er) => ({ ...er, fullName: '' }));
                    }}
                    placeholder="e.g. Ananya Rao"
                    className="w-full h-11 px-3 rounded-md border border-[#D4D0C7] bg-[#FAFAF8] text-sm text-[#181917] focus:outline-none focus:border-[#1B4332]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#B91C1C]">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-medium text-[#181917] mb-1"
                    >
                      WhatsApp / Mobile Number
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={customer.phone}
                      onChange={(e) => {
                        setCustomer((c) => ({ ...c, phone: e.target.value }));
                        if (errors.phone) setErrors((er) => ({ ...er, phone: '' }));
                      }}
                      placeholder="10-digit mobile number"
                      className="w-full h-11 px-3 rounded-md border border-[#D4D0C7] bg-[#FAFAF8] text-sm text-[#181917] focus:outline-none focus:border-[#1B4332]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-pincode"
                      className="block text-xs font-medium text-[#181917] mb-1"
                    >
                      PIN / Postal Code
                    </label>
                    <input
                      id="checkout-pincode"
                      type="text"
                      required
                      value={customer.pincode}
                      onChange={(e) => {
                        setCustomer((c) => ({ ...c, pincode: e.target.value }));
                        if (errors.pincode) setErrors((er) => ({ ...er, pincode: '' }));
                      }}
                      placeholder="e.g. 560003"
                      className="w-full h-11 px-3 rounded-md border border-[#D4D0C7] bg-[#FAFAF8] text-sm text-[#181917] focus:outline-none focus:border-[#1B4332]"
                    />
                    {errors.pincode && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.pincode}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-medium text-[#181917] mb-1"
                  >
                    Full Delivery Address
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    required
                    value={customer.address}
                    onChange={(e) => {
                      setCustomer((c) => ({ ...c, address: e.target.value }));
                      if (errors.address) setErrors((er) => ({ ...er, address: '' }));
                    }}
                    placeholder="House / Flat no., Street, Landmark, City"
                    className="w-full px-3 py-2.5 rounded-md border border-[#D4D0C7] bg-[#FAFAF8] text-sm text-[#181917] focus:outline-none focus:border-[#1B4332]"
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-[#B91C1C]">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-notes"
                    className="block text-xs font-medium text-[#181917] mb-1"
                  >
                    Preparation Notes (Optional)
                  </label>
                  <input
                    id="checkout-notes"
                    type="text"
                    value={customer.notes}
                    onChange={(e) =>
                      setCustomer((c) => ({ ...c, notes: e.target.value }))
                    }
                    placeholder="e.g. Coarse kwatha crush, call on arrival"
                    className="w-full h-11 px-3 rounded-md border border-[#D4D0C7] bg-[#FAFAF8] text-sm text-[#181917] focus:outline-none focus:border-[#1B4332]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-md bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Order via WhatsApp · {formatCurrency(totals.grandTotal)}</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
