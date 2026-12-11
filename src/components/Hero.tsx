import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import {
  BOTANICAL_CATEGORIES,
  CATEGORY_IMAGES,
  HERO_IMAGE,
} from '../data/catalog';
import type { BotanicalCategory } from '../utils/commerce';

interface HeroProps {
  categoryCounts: Record<BotanicalCategory, number>;
  onSelectCategory: (category: BotanicalCategory) => void;
  onExploreFeatured: () => void;
}

export function Hero({
  categoryCounts,
  onSelectCategory,
  onExploreFeatured,
}: HeroProps) {
  const [heroLoaded, setHeroLoaded] = useState(true);

  return (
    <section id="top" className="border-b border-[#E5E3DC] bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-wide text-[#5C5F58]">
                Botanical Apothecary · 478 Heritage Herbs &amp; Minerals
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.06] tracking-tight text-[#181917]">
                Pure Whole Botanicals, Graded for Daily Practice
              </h1>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#4A4D46] max-w-xl">
                Sun-cured roots, aromatic seeds, shade-dried leaves, aged barks, and classical choornas. Browse our complete 478-item apothecary index and send your order directly on WhatsApp in seconds.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#catalog"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-md bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B4332]"
              >
                <span>Browse Full Catalog</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onExploreFeatured}
                className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-md border border-[#D4D0C7] bg-white hover:bg-[#F2F1ED] text-[#181917] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Signature Classics
              </button>
            </div>

            <div className="pt-4 border-t border-[#E5E3DC] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5C5F58]">
              <span>100g to 1kg Packs</span>
              <span aria-hidden="true">·</span>
              <span>Free Delivery Above ₹999</span>
              <span aria-hidden="true">·</span>
              <span>Instant WhatsApp Confirmation</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full h-full min-h-[240px] sm:min-h-[320px] lg:min-h-[380px] rounded-lg overflow-hidden border border-[#E5E3DC] bg-[#F2F1ED]">
              {heroLoaded ? (
                <img
                  src={HERO_IMAGE}
                  alt="Amruth Kesari apothecary table featuring whole turmeric rhizomes, ashwagandha roots, cardamom pods, rose petals, and brass mortar"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroLoaded(false)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center text-[#5C5F58] font-display text-2xl">
                  Amruth Kesari Botanical Apothecary
                </div>
              )}
            </div>
          </div>
        </div>

        <div id="collections" className="mt-10 pt-8 border-t border-[#E5E3DC]">
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#181917]">
              Browse by Botanical Family
            </h2>
            <span className="text-xs font-mono tabular-nums text-[#5C5F58] whitespace-nowrap">
              5 Collections · 478 Items
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {BOTANICAL_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className="group text-left bg-white border border-[#E5E3DC] rounded-lg overflow-hidden hover:border-[#1B4332] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2F1ED]">
                  <img
                    src={CATEGORY_IMAGES[category]}
                    alt={category}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-3">
                  <p className="text-sm font-semibold text-[#181917] leading-snug truncate">
                    {category}
                  </p>
                  <p className="mt-0.5 text-xs font-mono tabular-nums text-[#5C5F58]">
                    {categoryCounts[category]} botanicals
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
