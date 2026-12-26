import { Navigation, Phone } from 'lucide-react';
import { BOUTIQUE_INFO, buildWhatsAppLink } from '../data/boutiqueData';
import { WhatsAppIcon } from './Icons';

/**
 * Slim fixed bottom action bar for mobile (<768px):
 * WhatsApp | Call | Directions
 * Respects iOS/Android safe-area-inset-bottom.
 */
export default function MobileBottomBar() {
  return (
    <nav
      aria-label="Quick boutique actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-t border-[#B89B55]/45 shadow-[0_-8px_28px_rgba(43,39,35,0.08)] safe-bottom"
    >
      <div className="grid grid-cols-3 divide-x divide-[#B89B55]/25 px-1 pt-1">
        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[50px] flex flex-col items-center justify-center gap-1 text-[#2B2723] active:bg-[#F6F0E4] transition-colors"
        >
          <WhatsAppIcon className="w-[18px] h-[18px] text-[#80672D]" />
          <span className="text-[10px] font-medium tracking-[0.14em] uppercase">
            WhatsApp
          </span>
        </a>

        <a
          href={BOUTIQUE_INFO.phoneHref}
          className="min-h-[50px] flex flex-col items-center justify-center gap-1 text-[#2B2723] active:bg-[#F6F0E4] transition-colors"
        >
          <Phone className="w-[18px] h-[18px] text-[#80672D]" />
          <span className="text-[10px] font-medium tracking-[0.14em] uppercase">
            Call
          </span>
        </a>

        <a
          href={BOUTIQUE_INFO.mapShortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[50px] flex flex-col items-center justify-center gap-1 text-[#2B2723] active:bg-[#F6F0E4] transition-colors"
        >
          <Navigation className="w-[18px] h-[18px] text-[#80672D]" />
          <span className="text-[10px] font-medium tracking-[0.14em] uppercase">
            Directions
          </span>
        </a>
      </div>
    </nav>
  );
}
