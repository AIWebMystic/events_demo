import type { LogoShowcaseItem } from '../data/siteConfig';

interface BrandMarkProps {
  markKey: LogoShowcaseItem['markKey'];
  className?: string;
}

/**
 * Custom Indian-inspired geometric SVG emblems (Kalash/Lotus, Mandap Arch,
 * Marigold Chakra, Sangeet Arch, Utsav Deepam).
 * Swap these with your client's own SVG or PNG logo when customizing.
 */
export function BrandMark({ markKey, className = 'w-12 h-12' }: BrandMarkProps) {
  switch (markKey) {
    case 'kalash':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Ornate Lotus & Sacred Kalash Motif */}
          <path
            d="M32 10C35.5 16 37 21 32 25C27 21 28.5 16 32 10Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M22 18C26 20 29 23 29 27C24 27 21 23 22 18Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M42 18C38 20 35 23 35 27C40 27 43 23 42 18Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M22 29H42C45 34 46 42 41 48C38 51.5 26 51.5 23 48C18 42 19 34 22 29Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <line x1="20" y1="53" x2="44" y2="53" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="32" cy="39" r="3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'haldi':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Marigold / Rangoli Blossom Motif */}
          <circle cx="32" cy="32" r="7" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="32" cy="32" r="2.2" fill="currentColor" />
          <path d="M32 10V21M32 43V54M10 32H21M43 32H54" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M16.5 16.5L24.5 24.5M39.5 39.5L47.5 47.5M47.5 16.5L39.5 24.5M24.5 39.5L16.5 47.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
        </svg>
      );
    case 'sangeet':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Royal Mughal / Indian Stage Arch */}
          <path
            d="M14 52V28C14 21 23 18 32 11C41 18 50 21 50 28V52"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M21 52V32C21 27 26.5 24 32 19C37.5 24 43 27 43 32V52"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <line x1="10" y1="52" x2="54" y2="52" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="32" cy="33" r="3" fill="currentColor" />
        </svg>
      );
    case 'mandap':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Traditional Mandapam Pillars & Dome */}
          <path d="M12 26C18 16 25 12 32 10C39 12 46 16 52 26H12Z" stroke="currentColor" strokeWidth="1.6" />
          <line x1="18" y1="26" x2="18" y2="50" stroke="currentColor" strokeWidth="1.6" />
          <line x1="46" y1="26" x2="46" y2="50" stroke="currentColor" strokeWidth="1.6" />
          <path d="M22 26C25 32 39 32 42 26" stroke="currentColor" strokeWidth="1.4" />
          <line x1="12" y1="50" x2="52" y2="50" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case 'utsav':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Traditional Brass Lamp (Deepam) */}
          <path
            d="M32 11C35.5 16.5 36.5 21 32 25C27.5 21 28.5 16.5 32 11Z"
            fill="currentColor"
          />
          <path
            d="M17 31H47C44 37.5 39 40 32 40C25 40 20 37.5 17 31Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <line x1="32" y1="40" x2="32" y2="51" stroke="currentColor" strokeWidth="1.6" />
          <path d="M22 51H42" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
}

export function IndianDivider() {
  return (
    <div className="flex items-center justify-center gap-4 text-[#C58B2A]" aria-hidden="true">
      <span className="h-px w-12 bg-[#E6DDD0]" />
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
        <path
          d="M12 3L15 9L21 12L15 15L12 21L9 15L3 12L9 9L12 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
      <span className="h-px w-12 bg-[#E6DDD0]" />
    </div>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.76.46 3.48 1.33 4.99L2 22l5.14-1.35A9.95 9.95 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2Zm0 18.2c-1.56 0-3.09-.42-4.42-1.21l-.32-.19-3.05.8.81-2.97-.21-.33a8.18 8.18 0 0 1-1.25-4.3c0-4.52 3.69-8.2 8.23-8.2 2.2 0 4.26.86 5.81 2.41a8.15 8.15 0 0 1 2.41 5.79c0 4.52-3.68 8.2-8.01 8.2Zm4.51-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.64.8-.78.96-.14.16-.29.19-.54.06-.25-.12-1.04-.38-1.99-1.22-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.14-1.17-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

interface PartnerMarkProps {
  id: string;
  name: string;
}

export function PartnerLogo({ id, name }: PartnerMarkProps) {
  return (
    <div className="flex items-center gap-2 text-current opacity-80 hover:opacity-100 transition-opacity duration-200">
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 shrink-0 text-[#C58B2A]" aria-hidden="true">
        {id === 'lakshmi' && (
          <path d="M12 3L19 12L12 21L5 12L12 3Z" stroke="currentColor" strokeWidth="1.6" />
        )}
        {id === 'kalyani' && (
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
        )}
        {id === 'nandini' && (
          <path d="M5 19V10C5 7 12 4 12 4C12 4 19 7 19 10V19H5Z" stroke="currentColor" strokeWidth="1.6" />
        )}
        {id === 'saffron' && (
          <path d="M12 4L15 10L21 12L15 14L12 20L9 14L3 12L9 10L12 4Z" stroke="currentColor" strokeWidth="1.5" />
        )}
        {id === 'mangala' && (
          <>
            <rect x="4" y="4" width="16" height="16" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
          </>
        )}
      </svg>
      <span className="font-serif text-base tracking-wide whitespace-nowrap">{name}</span>
    </div>
  );
}
