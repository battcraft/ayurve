import { useEffect, useMemo, useState } from 'react';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileStickyBagBar } from './components/MobileStickyBagBar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SourcingSection } from './components/SourcingSection';
import { BOTANICAL_CATEGORIES, CATALOG_PRODUCTS } from './data/catalog';
import {
  calculateCartTotals,
  calculatePackPrice,
  filterAndSortCatalog,
  type BotanicalCategory,
  type CartItem,
  type PackSize,
  type Product,
  type SortOption,
} from './utils/commerce';

const STORAGE_KEY = 'amruth_kesari_bag_v1';
const INITIAL_VISIBLE = 24;
const LOAD_MORE_STEP = 36;

function loadStoredBag(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [bag, setBag] = useState<CartItem[]>(loadStoredBag);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | BotanicalCategory>('All');
  const [sortBy, setSortBy] = useState<SortOption>('catalog-asc');
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_VISIBLE);

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const categoryCounts = useMemo(() => {
    const counts = Object.fromEntries(
      BOTANICAL_CATEGORIES.map((c) => [c, 0]),
    ) as Record<BotanicalCategory, number>;
    for (const product of CATALOG_PRODUCTS) {
      counts[product.category] += 1;
    }
    return counts;
  }, []);

  const featuredProducts = useMemo(
    () => CATALOG_PRODUCTS.filter((p) => p.featured),
    [],
  );

  const filteredProducts = useMemo(
    () =>
      filterAndSortCatalog(CATALOG_PRODUCTS, {
        query,
        category: selectedCategory,
        sort: sortBy,
      }),
    [query, selectedCategory, sortBy],
  );

  const bagQuantitiesByProduct = useMemo(() => {
    const map: Record<number, number> = {};
    for (const item of bag) {
      map[item.productId] = (map[item.productId] ?? 0) + item.quantity;
    }
    return map;
  }, [bag]);

  const totals = useMemo(() => calculateCartTotals(bag), [bag]);

  const addItemToBag = (product: Product, packSize: PackSize, quantity = 1) => {
    const unitPrice = calculatePackPrice(product.basePricePer100g, packSize);
    setBag((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.packSize === packSize,
      );
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          code: product.code,
          name: product.name,
          botanicalName: product.botanicalName,
          category: product.category,
          image: product.image,
          packSize,
          unitPrice,
          quantity,
        },
      ];
    });
    setToastMessage(`Added ${product.name} (${packSize}) to bag`);
  };

  const handleFastBuy = (product: Product, packSize: PackSize, quantity: number) => {
    addItemToBag(product, packSize, quantity);
    setActiveProduct(null);
    setBagOpen(true);
  };

  const handleUpdateQuantity = (
    productId: number,
    packSize: PackSize,
    delta: number,
  ) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.packSize === packSize
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: number, packSize: PackSize) => {
    setBag((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.packSize === packSize),
      ),
    );
  };

  const handleSelectCategoryFromHero = (category: BotanicalCategory) => {
    setSelectedCategory(category);
    setVisibleLimit(INITIAL_VISIBLE);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreFeatured = () => {
    const el = document.getElementById('featured');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#181917]">
      <Header bagCount={totals.itemCount} onOpenBag={() => setBagOpen(true)} />

      <main className="flex-1">
        <Hero
          categoryCounts={categoryCounts}
          onSelectCategory={handleSelectCategoryFromHero}
          onExploreFeatured={handleExploreFeatured}
        />

        <CatalogSection
          products={filteredProducts}
          totalCount={CATALOG_PRODUCTS.length}
          featuredProducts={featuredProducts}
          query={query}
          onQueryChange={(value) => {
            setQuery(value);
            setVisibleLimit(INITIAL_VISIBLE);
          }}
          selectedCategory={selectedCategory}
          onCategoryChange={(cat) => {
            setSelectedCategory(cat);
            setVisibleLimit(INITIAL_VISIBLE);
          }}
          sortBy={sortBy}
          onSortChange={setSortBy}
          visibleLimit={visibleLimit}
          onShowMore={() => setVisibleLimit((prev) => prev + LOAD_MORE_STEP)}
          onResetFilters={() => {
            setQuery('');
            setSelectedCategory('All');
            setSortBy('catalog-asc');
            setVisibleLimit(INITIAL_VISIBLE);
          }}
          bagQuantitiesByProduct={bagQuantitiesByProduct}
          onSelectProduct={setActiveProduct}
          onQuickAdd={(product, pack) => addItemToBag(product, pack, 1)}
        />

        <SourcingSection />
      </main>

      <Footer />

      <MobileStickyBagBar
        itemCount={totals.itemCount}
        subtotal={totals.subtotal}
        deliveryFee={totals.deliveryFee}
        hidden={bagOpen || Boolean(activeProduct)}
        onOpenBag={() => setBagOpen(true)}
      />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToBag={addItemToBag}
        onFastBuy={handleFastBuy}
      />

      <CartCheckoutDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBag([])}
      />

      {toastMessage && !bagOpen && (
        <div
          role="status"
          aria-live="polite"
          className="hidden md:flex fixed bottom-6 right-6 z-40 bg-[#181917] text-white px-4 py-3 rounded-lg shadow-lg items-center gap-4 text-sm"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setBagOpen(true);
            }}
            className="font-semibold text-[#A7F3D0] hover:underline whitespace-nowrap cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
