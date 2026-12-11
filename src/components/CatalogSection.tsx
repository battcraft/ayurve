import { Search, X } from 'lucide-react';
import { BOTANICAL_CATEGORIES } from '../data/catalog';
import type {
  BotanicalCategory,
  PackSize,
  Product,
  SortOption,
} from '../utils/commerce';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  products: Product[];
  totalCount: number;
  featuredProducts: Product[];
  query: string;
  onQueryChange: (value: string) => void;
  selectedCategory: 'All' | BotanicalCategory;
  onCategoryChange: (cat: 'All' | BotanicalCategory) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  visibleLimit: number;
  onShowMore: () => void;
  onResetFilters: () => void;
  bagQuantitiesByProduct: Record<number, number>;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, pack: PackSize) => void;
}

export function CatalogSection({
  products,
  totalCount,
  featuredProducts,
  query,
  onQueryChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  visibleLimit,
  onShowMore,
  onResetFilters,
  bagQuantitiesByProduct,
  onSelectProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  const displayedProducts = products.slice(0, visibleLimit);
  const hasMore = displayedProducts.length < products.length;

  return (
    <>
      <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-[#E5E3DC]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-medium text-[#5C5F58]">
              Apothecary Essentials · Small-Batch Graded
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#181917]">
              Signature Classical Botanicals
            </h2>
          </div>
          <a
            href="#catalog"
            className="text-sm font-medium text-[#1B4332] hover:underline underline-offset-4 whitespace-nowrap"
          >
            Jump to all 478 items
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.slice(0, 6).map((product) => (
            <ProductCard
              key={`featured-${product.id}`}
              product={product}
              bagQuantity={bagQuantitiesByProduct[product.id] ?? 0}
              onSelectProduct={onSelectProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </section>

      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-[#5C5F58]">
              Complete Apothecary Index · #001 to #478
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#181917]">
              Botanical Product Catalog
            </h2>
          </div>
          <p className="text-sm font-mono tabular-nums text-[#5C5F58]">
            Showing {displayedProducts.length} of {products.length} matching items ({totalCount} total)
          </p>
        </div>

        <div className="bg-white border border-[#E5E3DC] rounded-lg p-3 sm:p-4 mb-6 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <label htmlFor="catalog-search" className="sr-only">
                Search herbs by name, botanical Latin name, or catalog number
              </label>
              <Search
                className="w-4 h-4 text-[#5C5F58] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Search 478 botanicals (e.g. Ashwagandha, Withania, #035, Tulsi...)"
                className="w-full h-11 pl-10 pr-10 rounded-md border border-[#D4D0C7] bg-[#FAFAF8] text-sm text-[#181917] placeholder:text-[#787B73] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQueryChange('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#5C5F58] hover:text-[#181917] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="sm:w-60 shrink-0">
              <label htmlFor="catalog-sort" className="sr-only">
                Sort catalog
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="w-full h-11 px-3 rounded-md border border-[#D4D0C7] bg-[#FAFAF8] text-sm text-[#181917] focus:outline-none focus:border-[#1B4332] focus:ring-1 focus:ring-[#1B4332]"
              >
                <option value="catalog-asc">Catalog Order (#001–478)</option>
                <option value="name-asc">Name (A–Z)</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter catalog by botanical category"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {(['All', ...BOTANICAL_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat)}
                  className={`px-3.5 py-2 min-h-[38px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1B4332] text-white'
                      : 'bg-[#F2F1ED] text-[#4A4D46] hover:bg-[#E7E4DC] hover:text-[#181917]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {displayedProducts.length === 0 ? (
          <div className="bg-white border border-[#E5E3DC] rounded-lg py-16 px-6 text-center space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#181917]">
              No matching botanicals found
            </h3>
            <p className="text-sm text-[#5C5F58] max-w-md mx-auto">
              Try searching by regional name, Latin botanical name, or clear your active category filter to view all 478 apothecary items.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] rounded-md bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Reset Search &amp; Filters
            </button>
          </div>
        ) : (
          <>
            <div
              data-testid="catalog-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {displayedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  bagQuantity={bagQuantitiesByProduct[product.id] ?? 0}
                  onSelectProduct={onSelectProduct}
                  onQuickAdd={onQuickAdd}
                />
              ))}
            </div>

            {hasMore && (
              <div className="mt-8 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={onShowMore}
                  className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] rounded-md border border-[#1B4332] bg-white hover:bg-[#F2F1ED] text-[#1B4332] text-sm font-medium transition-colors cursor-pointer"
                >
                  Load More Botanicals ({products.length - displayedProducts.length} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
