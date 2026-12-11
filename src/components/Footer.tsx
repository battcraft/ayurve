import { buildWhatsAppUrl, STORE_WHATSAPP_NUMBER } from '../utils/commerce';

export function Footer() {
  const directUrl = buildWhatsAppUrl(
    STORE_WHATSAPP_NUMBER,
    'Hello Amruth Kesari, I have a question about a botanical item in your catalog.',
  );

  return (
    <footer className="border-t border-[#E5E3DC] bg-[#FAFAF8] py-10 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-2xl font-semibold text-[#181917]">
            Amruth Kesari
          </p>
          <p className="text-xs text-[#5C5F58]">
            478 Authentic Raw Herbs, Roots, Seeds, Barks, Choornas &amp; Classical Minerals
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#5C5F58]">
          <a href="#catalog" className="hover:text-[#181917] transition-colors">
            Full Catalog
          </a>
          <a href="#featured" className="hover:text-[#181917] transition-colors">
            Signature Herbs
          </a>
          <a href="#sourcing" className="hover:text-[#181917] transition-colors">
            Sourcing Standards
          </a>
          <a
            href={directUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#1B4332] hover:underline"
          >
            WhatsApp Desk
          </a>
        </div>
      </div>
    </footer>
  );
}
