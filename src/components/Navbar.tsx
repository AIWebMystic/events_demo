import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG, type SectionId } from '../data/siteConfig';

interface NavbarProps {
  activeSection: SectionId;
  onScrollTo: (section: SectionId) => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About Us' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, onScrollTo }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleSelect(section: SectionId) {
    setMobileOpen(false);
    onScrollTo(section);
  }

  return (
    <header className="sticky top-0 z-40 bg-[#FCFBF8]/95 backdrop-blur-md border-b border-[#E6DDD0]">
      <div className="max-w-6xl mx-auto h-16 px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="font-serif text-2xl font-semibold tracking-tight text-[#231116] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B1E3F]"
        >
          {SITE_CONFIG.brand.name}
        </a>

        {/* Zone 2: 5 single-line scrollable section links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B1E3F] ${
                  isActive ? 'text-[#8B1E3F]' : 'text-[#57464A] hover:text-[#231116]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] transition-transform duration-200 origin-left ${
                    isActive
                      ? 'bg-[#8B1E3F] scale-x-100'
                      : 'bg-[#C58B2A] scale-x-0 hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('contact');
            }}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#8B1E3F] px-4 py-2 text-sm font-medium text-white hover:bg-[#6D1530] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E3F]"
          >
            Book Event
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#231116] hover:bg-[#F6F1E7] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E6DDD0] bg-[#FCFBF8] px-6 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(item.id);
                  }}
                  className={`px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F6F1E7] text-[#8B1E3F]'
                      : 'text-[#57464A] hover:bg-[#F6F1E7]/70 hover:text-[#231116]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleSelect('contact');
              }}
              className="mt-3 w-full text-center rounded-lg bg-[#8B1E3F] px-4 py-3 text-sm font-medium text-white hover:bg-[#6D1530] transition-colors"
            >
              Book Event
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
