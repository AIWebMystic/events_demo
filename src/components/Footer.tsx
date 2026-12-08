import { SITE_CONFIG, type SectionId } from '../data/siteConfig';
import { WhatsAppIcon } from './BrandMarks';

interface FooterProps {
  onScrollTo: (section: SectionId) => void;
}

const FOOTER_LINKS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About Us' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onScrollTo }: FooterProps) {
  return (
    <footer className="bg-[#220B12] text-[#F5EFE6] border-t border-[#3B1823]">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <p className="font-serif text-2xl font-semibold text-white">
            {SITE_CONFIG.brand.name}
          </p>
          <p className="mt-3 text-sm text-[#D8C9CE] leading-relaxed max-w-sm">
            {SITE_CONFIG.brand.tagline}
          </p>
          <p className="mt-4 text-xs text-[#E3B867]">
            {SITE_CONFIG.brand.serviceRegion} · Est. {SITE_CONFIG.brand.foundedYear}
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="text-sm font-semibold text-white">Quick Links</p>
          <ul className="mt-4 space-y-2.5 text-sm text-[#D8C9CE]">
            {FOOTER_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollTo(link.id);
                  }}
                  className="hover:text-[#E3B867] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-sm font-semibold text-white">Office &amp; Bookings</p>
          <div className="mt-4 space-y-2 text-sm text-[#D8C9CE]">
            <p>{SITE_CONFIG.brand.phoneDisplay}</p>
            <p>{SITE_CONFIG.brand.email}</p>
            <p className="leading-relaxed">{SITE_CONFIG.brand.address}</p>
            <p className="text-xs text-[#B9A4AC] pt-1">{SITE_CONFIG.brand.officeHours}</p>
            <div className="pt-3">
              <a
                href={SITE_CONFIG.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#3B1823]">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B9A4AC]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brand.name}. All rights reserved.
          </p>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onScrollTo('home');
            }}
            className="text-[#E3B867] hover:text-white transition-colors"
          >
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
