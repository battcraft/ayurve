import { Check, Leaf, Plus } from 'lucide-react';
import { useState } from 'react';
import { formatCurrency, type PackSize, type Product } from '../utils/commerce';

interface ProductCardProps {
  product: Product;
  bagQuantity: number;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, pack: PackSize) => void;
}

export function ProductCard({
  product,
  bagQuantity,
  onSelectProduct,
  onQuickAdd,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex flex-col bg-white border border-[#E5E3DC] rounded-lg overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        aria-label={`Inspect details for ${product.name} (${product.code})`}
        className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1B4332] cursor-pointer"
      >
        <div className="aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-[#F2F1ED]">
          {!imgError ? (
            <img
              src={product.image}
              alt={`${product.name} — ${product.botanicalName}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 bg-[#F2F1ED] text-[#5C5F58]">
              <Leaf className="w-6 h-6 text-[#1B4332]" aria-hidden="true" />
              <span className="text-xs font-medium text-center">{product.name}</span>
            </div>
          )}
        </div>
      </button>

      <div className="flex-1 p-4 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#5C5F58]">
            <span className="font-mono tabular-nums">{product.code}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.category}</span>
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="mt-1.5 block w-full text-left focus-visible:outline-none focus-visible:underline cursor-pointer"
          >
            <h3 className="text-base font-semibold text-[#181917] leading-snug truncate group-hover:text-[#1B4332] transition-colors">
              {product.name}
            </h3>
            <p className="mt-0.5 text-xs italic text-[#5C5F58] truncate">
              {product.botanicalName}
            </p>
          </button>
        </div>

        <div className="pt-3 border-t border-[#F0EDE6] flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-1">
            <span className="text-[15px] font-semibold font-mono tabular-nums text-[#181917]">
              {formatCurrency(product.basePricePer100g)}
            </span>
            <span className="text-xs text-[#5C5F58]">/ 100g</span>
          </div>

          <button
            type="button"
            onClick={() => onQuickAdd(product, '100g')}
            aria-label={`Add 100g of ${product.name} to bag`}
            className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] ${
              bagQuantity > 0
                ? 'bg-[#E9F2EC] text-[#1B4332] hover:bg-[#D8E9DE]'
                : 'bg-[#1B4332] text-white hover:bg-[#143326]'
            }`}
          >
            {bagQuantity > 0 ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>In Bag ({bagQuantity})</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
