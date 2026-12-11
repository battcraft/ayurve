import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  calculatePackPrice,
  formatCurrency,
  PACK_SIZES,
  type PackSize,
  type Product,
} from '../utils/commerce';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, pack: PackSize, quantity: number) => void;
  onFastBuy: (product: Product, pack: PackSize, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToBag,
  onFastBuy,
}: ProductDetailModalProps) {
  const [selectedPack, setSelectedPack] = useState<PackSize>('100g');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedPack('100g');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const unitPrice = calculatePackPrice(product.basePricePer100g, selectedPack);
  const lineTotal = unitPrice * quantity;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto bg-[#FAFAF8] border border-[#E5E3DC] rounded-t-2xl sm:rounded-xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-3.5 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E5E3DC]">
          <span className="text-xs font-mono tabular-nums text-[#5C5F58]">
            {product.code} · {product.category}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#E5E3DC] bg-white text-[#181917] hover:bg-[#F2F1ED] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          <div className="md:col-span-5 space-y-4">
            <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#E5E3DC] bg-[#F2F1ED]">
              <img
                src={product.image}
                alt={`${product.name} — ${product.botanicalName}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <dl className="border-t border-[#E5E3DC] divide-y divide-[#E5E3DC] text-xs">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#5C5F58]">Catalog ID</dt>
                <dd className="font-mono tabular-nums font-medium text-[#181917]">
                  {product.code}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#5C5F58]">Form</dt>
                <dd className="font-medium text-[#181917] text-right">{product.form}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#5C5F58]">Availability</dt>
                <dd className="font-medium text-[#1B4332]">In Stock · Fresh Batch</dd>
              </div>
            </dl>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <h2
                  id="pdp-title"
                  className="font-display text-3xl sm:text-4xl font-semibold text-[#181917] leading-tight"
                >
                  {product.name}
                </h2>
                <p className="mt-1 text-sm italic text-[#5C5F58]">
                  {product.botanicalName}
                </p>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-semibold font-mono tabular-nums text-[#181917]">
                  {formatCurrency(unitPrice)}
                </span>
                <span className="text-sm text-[#5C5F58]">per {selectedPack} pouch</span>
              </div>

              <p className="text-sm leading-relaxed text-[#4A4D46]">
                {product.description}
              </p>

              <p className="text-xs text-[#5C5F58] border-t border-[#E5E3DC] pt-3">
                {product.sourcingNote}
              </p>

              <div>
                <span className="block text-xs font-medium text-[#181917] mb-2">
                  Select Pack Weight
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PACK_SIZES.map((pack) => {
                    const price = calculatePackPrice(product.basePricePer100g, pack);
                    const active = selectedPack === pack;
                    return (
                      <button
                        key={pack}
                        type="button"
                        onClick={() => setSelectedPack(pack)}
                        className={`p-2.5 rounded-md border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1B4332] bg-[#E9F2EC] text-[#1B4332]'
                            : 'border-[#D4D0C7] bg-white text-[#181917] hover:bg-[#F2F1ED]'
                        }`}
                      >
                        <div className="text-xs font-semibold">{pack}</div>
                        <div className="text-xs font-mono tabular-nums mt-0.5">
                          {formatCurrency(price)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-medium text-[#181917]">Quantity</span>
                <div className="inline-flex items-center border border-[#D4D0C7] rounded-md bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-11 inline-flex items-center justify-center text-[#181917] hover:bg-[#F2F1ED] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="w-10 text-center text-sm font-mono tabular-nums font-medium">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-11 h-11 inline-flex items-center justify-center text-[#181917] hover:bg-[#F2F1ED] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onAddToBag(product, selectedPack, quantity);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-md bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Add to Bag · {formatCurrency(lineTotal)}</span>
              </button>
              <button
                type="button"
                onClick={() => onFastBuy(product, selectedPack, quantity)}
                className="inline-flex items-center justify-center px-5 py-3 min-h-[46px] rounded-md border border-[#1B4332] bg-white hover:bg-[#E9F2EC] text-[#1B4332] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                Fast Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
