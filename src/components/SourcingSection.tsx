import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, STORE_WHATSAPP_NUMBER } from '../utils/commerce';

export function SourcingSection() {
  const bulkWhatsAppUrl = buildWhatsAppUrl(
    STORE_WHATSAPP_NUMBER,
    'Hello Amruth Kesari, I would like to enquire about bulk/clinic botanical supply.',
  );

  return (
    <section
      id="sourcing"
      className="border-t border-[#E5E3DC] bg-[#F2F1ED]/60 py-14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs font-medium text-[#5C5F58]">
              Apothecary Standards · Direct Botanical Supply
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#181917]">
              Clean Raw Material, Graded Without Fillers
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <a
              href={bulkWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md border border-[#1B4332] bg-white hover:bg-[#1B4332] hover:text-white text-[#1B4332] text-sm font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Clinic &amp; Bulk Inquiries on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#E5E3DC] rounded-lg p-6 space-y-2">
            <p className="text-xs font-mono text-[#5C5F58]">01. Botanical Identity</p>
            <h3 className="text-lg font-semibold text-[#181917]">
              Verified Latin &amp; Regional Nomenclature
            </h3>
            <p className="text-sm text-[#4A4D46] leading-relaxed">
              Every item from #001 Aaladha Chakke to #478 Zoofa is indexed by traditional name and botanical taxonomy so practitioners receive the exact plant part required.
            </p>
          </div>

          <div className="bg-white border border-[#E5E3DC] rounded-lg p-6 space-y-2">
            <p className="text-xs font-mono text-[#5C5F58]">02. Clean Handling</p>
            <h3 className="text-lg font-semibold text-[#181917]">
              Moisture-Barrier Sealed Pouches
            </h3>
            <p className="text-sm text-[#4A4D46] leading-relaxed">
              Whole roots, dried blossoms, and stone-milled choornas are sorted free of dust and packed in heat-sealed food-grade pouches from 100g to 1kg.
            </p>
          </div>

          <div className="bg-white border border-[#E5E3DC] rounded-lg p-6 space-y-2">
            <p className="text-xs font-mono text-[#5C5F58]">03. Fast Ordering</p>
            <h3 className="text-lg font-semibold text-[#181917]">
              Zero-Friction WhatsApp Dispatch
            </h3>
            <p className="text-sm text-[#4A4D46] leading-relaxed">
              Build your multi-herb cart online, submit your delivery address once, and confirm directly with our dispatch desk via WhatsApp for UPI or Cash on Delivery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
