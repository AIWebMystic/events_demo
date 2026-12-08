import { useState, type MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG, type SectionId } from '../data/siteConfig';
import { BrandMark, IndianDivider, PartnerLogo, WhatsAppIcon } from '../components/BrandMarks';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface HomePageProps {
  onScrollTo: (section: SectionId, inquiryTopic?: string) => void;
}

export function HomePage({ onScrollTo }: HomePageProps) {
  const heroLogos = SITE_CONFIG.heroLogos;
  const [activeLogoIdx, setActiveLogoIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0, glowX: 50, glowY: 50 });

  const activeLogo = heroLogos[activeLogoIdx];

  function handlePointerMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (0.5 - relY) * 10,
      y: (relX - 0.5) * 10,
      glowX: Math.round(relX * 100),
      glowY: Math.round(relY * 100),
    });
  }

  function handlePointerLeave() {
    setTilt({ x: 0, y: 0, glowX: 50, glowY: 50 });
  }

  function scrollToEventCard(id: string) {
    const el = document.getElementById(`event-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div id="home" className="scroll-mt-16">
      {/* Integrated Landing + Home Hero with Interactive Indian Brand Logo Showcase */}
      <section className="relative overflow-hidden bg-[#220B12] text-white">
        {/* Live cross-fading authentic Indian event decor photography */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {heroLogos.map((item, idx) => (
            <div
              key={item.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                idx === activeLogoIdx ? 'opacity-40' : 'opacity-0'
              }`}
            >
              <ImageWithFallback
                src={item.image}
                alt={item.imageAlt}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A070D]/95 via-[#220B12]/80 to-[#1A070D]/85" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clear, concrete Indian event value proposition */}
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#E3B867]">
              {SITE_CONFIG.brand.serviceRegion}
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-white">
              Grand Wedding Mandapams, Haldi Decor &amp; Complete Event Management
            </h1>
            <p className="mt-5 text-base text-[#EAE0E3] leading-relaxed max-w-xl">
              From traditional Pelli Pandiri, fresh marigold Haldi setups, and floral reception
              stages to cradle ceremonies, catering, sound &amp; lighting—our in-house team manages
              every ritual and venue arrangement on time.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onScrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#E3B867] px-6 py-3.5 text-sm font-semibold text-[#220B12] hover:bg-[#ecc77f] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Book Free Site Visit</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={SITE_CONFIG.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#166534] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* Right: Interactive Brand & Division Logos Centerpiece */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
              style={{
                transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
              className="group relative w-full rounded-2xl border border-[#E3B867]/30 bg-[#1B080E]/75 backdrop-blur-md p-7 sm:p-9 text-center transition-transform duration-200 ease-out"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(320px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(227, 184, 103, 0.24), transparent 65%)`,
                }}
              />

              <div className="relative z-10 flex flex-col items-center">
                <div className="text-[#E3B867] transition-transform duration-300 group-hover:scale-105">
                  <BrandMark markKey={activeLogo.markKey} className="w-16 h-16 sm:w-20 sm:h-20" />
                </div>

                <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-white">
                  {activeLogo.name}
                </h2>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#E3B867]">
                  {activeLogo.division}
                </p>
                <p className="mt-3 text-sm text-[#DFD2D6] leading-relaxed max-w-md">
                  {activeLogo.summary}
                </p>
              </div>
            </div>

            {/* Interactive 5-Logo Selector Strip */}
            <div className="mt-4 w-full">
              <div
                role="tablist"
                aria-label="Explore our event divisions"
                className="grid grid-cols-3 sm:grid-cols-5 gap-2"
              >
                {heroLogos.map((item, idx) => {
                  const isSelected = idx === activeLogoIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onMouseEnter={() => setActiveLogoIdx(idx)}
                      onFocus={() => setActiveLogoIdx(idx)}
                      onClick={() => setActiveLogoIdx(idx)}
                      className={`flex flex-col items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E3B867] ${
                        isSelected
                          ? 'bg-[#FCFBF8] text-[#220B12] border-[#FCFBF8]'
                          : 'bg-white/5 text-[#EAE0E3] border-white/15 hover:bg-white/15'
                      }`}
                    >
                      <BrandMark
                        markKey={item.markKey}
                        className={`w-6 h-6 ${isSelected ? 'text-[#8B1E3F]' : 'text-[#E3B867]'}`}
                      />
                      <span className="text-[11px] font-medium whitespace-nowrap truncate max-w-full">
                        {item.name.replace('Shubham ', '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Quantified Proof Bar directly under Hero */}
        <div className="relative z-10 border-t border-white/12 bg-[#19060C]/90">
          <div className="max-w-6xl mx-auto px-6 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {SITE_CONFIG.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#E3B867] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#DFD2D6]">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Anchor Bar for Dedicated Event Type Sections */}
      <div className="bg-[#F6F1E7] border-b border-[#E6DDD0]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-semibold text-[#8B1E3F] whitespace-nowrap">
            Functions We Decorate &amp; Manage
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {SITE_CONFIG.eventSections.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => scrollToEventCard(ev.id)}
                className="text-sm font-medium text-[#231116] hover:text-[#8B1E3F] transition-colors whitespace-nowrap cursor-pointer"
              >
                {ev.index}. {ev.category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Separate Dedicated Sections for Each Kind of Indian Event */}
      {SITE_CONFIG.eventSections.map((event, idx) => {
        const isEven = idx % 2 === 1;
        const waEventUrl = SITE_CONFIG.getWhatsAppUrl(
          `Namaste ${SITE_CONFIG.brand.name}! I would like to enquire about ${event.category} for an upcoming function.`
        );

        return (
          <section
            key={event.id}
            id={`event-${event.id}`}
            className={`scroll-mt-20 border-b border-[#E6DDD0] ${
              isEven ? 'bg-[#F6F1E7]' : 'bg-[#FCFBF8]'
            }`}
          >
            <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              {/* Photography */}
              <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="w-full h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden bg-[#220B12] border border-[#E6DDD0]">
                  <ImageWithFallback
                    src={event.image}
                    alt={event.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Concrete Event Copy */}
              <div
                className={`lg:col-span-6 flex flex-col justify-center ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#8B1E3F]">
                  <span className="tabular-nums">{event.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{event.category}</span>
                </div>

                <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold leading-tight text-[#231116]">
                  {event.title}
                </h2>

                <p className="mt-4 text-base text-[#57464A] leading-relaxed">{event.summary}</p>

                <ul className="mt-6 space-y-2.5 border-t border-[#E6DDD0] pt-5">
                  {event.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-3 text-sm text-[#231116] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-2 h-[1.5px] bg-[#C58B2A] shrink-0"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-[#6E5C60] tabular-nums">
                  <span>{event.capacity}</span>
                  <span aria-hidden="true">·</span>
                  <span>{event.leadTime}</span>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onScrollTo('contact', event.inquiryValue)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#8B1E3F] px-5 py-3 text-sm font-medium text-white hover:bg-[#6D1530] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{event.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={waEventUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#15803D] bg-white px-4 py-3 text-sm font-medium text-[#15803D] hover:bg-[#15803D] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Authentic Local Family & Corporate Testimonials + Partner Strip */}
      <section className="bg-[#FCFBF8] border-b border-[#E6DDD0]">
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
          <div className="text-center max-w-2xl mx-auto">
            <IndianDivider />
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-[#231116]">
              Words from families &amp; organizers we have served
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {SITE_CONFIG.testimonials.map((item) => (
              <figure
                key={item.author}
                className="flex flex-col justify-between pt-6 border-t border-[#E6DDD0]"
              >
                <blockquote className="font-serif text-2xl leading-snug text-[#231116]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6">
                  <p className="text-sm font-semibold text-[#231116]">{item.author}</p>
                  <p className="text-xs text-[#57464A] mt-0.5">
                    {item.role} · {item.location}
                  </p>
                  <p className="text-xs font-medium text-[#8B1E3F] mt-2 tabular-nums">
                    {item.outcome}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-14 pt-8 border-t border-[#E6DDD0] flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="text-xs font-medium text-[#6E5C60] whitespace-nowrap">
              Regularly decorating at local halls &amp; gardens
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[#231116]">
              {SITE_CONFIG.partnerLogos.map((partner) => (
                <PartnerLogo key={partner.id} id={partner.id} name={partner.name} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
