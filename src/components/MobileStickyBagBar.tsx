import { MessageCircle } from 'lucide-react';
import { formatCurrency } from '../utils/commerce';

interface MobileStickyBagBarProps {
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  hidden: boolean;
  onOpenBag: () => void;
}

export function MobileStickyBagBar({
  itemCount,
  subtotal,
  deliveryFee,
  hidden,
  onOpenBag,
}: MobileStickyBagBarProps) {
  if (itemCount === 0 || hidden) {
    return null;
  }

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-30 h-14 px-4 bg-[#1B4332] text-white border-t border-[#143326] flex items-center justify-between gap-3 shadow-lg">
      <div className="min-w-0">
        <p className="text-[11px] text-white/80 font-mono tabular-nums truncate">
          {itemCount} {itemCount === 1 ? 'item' : 'items'} · {deliveryFee === 0 ? 'Free delivery' : `+${formatCurrency(deliveryFee)} shipping`}
        </p>
        <p className="text-sm font-semibold font-mono tabular-nums">
          Subtotal {formatCurrency(subtotal)}
        </p>
      </div>

      <button
        type="button"
        onClick={onOpenBag}
        className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-md bg-white text-[#1B4332] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
      >
        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
        <span>WhatsApp Checkout</span>
      </button>
    </div>
  );
}
