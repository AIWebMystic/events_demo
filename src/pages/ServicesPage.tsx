import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG, SITE_IMAGES, type SectionId } from '../data/siteConfig';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface ServicesPageProps {
  onScrollTo: (section: SectionId, inquiryTopic?: string) => void;
}

export function ServicesPage({ onScrollTo }: ServicesPageProps) {
  return (
    <div id="services" className="scroll-mt-16">
      {/* Services Intro Split */}
      <section className="bg-[#F6F1E7] border-b border-[#E6DDD0]">
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8B1E3F]">Our Services</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold leading-tight text-[#231116]">
              Everything needed for an Indian function, arranged under one roof
            </h2>
            <p className="mt-5 text-base text-[#57464A] leading-relaxed max-w-xl">
              Book complete wedding management or individual services like mandap decor, welcome
              arches, sound &amp; DJ, catering, or shamiana logistics—with one accountable team and
              clear local pricing.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onScrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#8B1E3F] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#6D1530] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Package Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="w-full h-72 sm:h-80 lg:h-full min-h-[300px] rounded-2xl overflow-hidden bg-[#220B12] border border-[#E6DDD0]">
              <ImageWithFallback
                src={SITE_IMAGES.cateringWelcome}
                alt="Grand Indian wedding welcome arch decorated with fresh mango leaves, jasmine garlands, and brass urli bowls"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Numbered Services Catalog */}
      <section className="bg-[#FCFBF8] border-b border-[#E6DDD0]">
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8B1E3F]">
              Complete Arrangements
            </p>
            <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#231116]">
              Six essential services for weddings &amp; family functions
            </h3>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {SITE_CONFIG.services.map((service) => (
              <article
                key={service.title}
                className="bg-white rounded-2xl border border-[#E6DDD0] p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif text-2xl font-semibold text-[#946212] tabular-nums">
                    {service.index}
                  </span>
                  <h4 className="mt-2 font-serif text-2xl font-semibold text-[#231116]">
                    {service.title}
                  </h4>
                  <p className="mt-3 text-sm sm:text-base text-[#57464A] leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-[#E6DDD0] space-y-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="text-sm text-[#231116] flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-2 h-[1.5px] bg-[#C58B2A] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onScrollTo('contact', service.inquiryValue)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8B1E3F] hover:text-[#6D1530] underline underline-offset-4 decoration-[#C58B2A] transition-colors cursor-pointer"
                  >
                    <span>Enquire for this service</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Booking Process */}
      <section className="bg-[#F6F1E7] border-b border-[#E6DDD0]">
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8B1E3F]">How Booking Works</p>
            <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#231116]">
              Simple, transparent planning from first call to Muhurtham
            </h3>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SITE_CONFIG.processSteps.map((step) => (
              <div key={step.step} className="pt-6 border-t border-[#DDD2C2]">
                <p className="text-xs font-semibold text-[#946212] tabular-nums">
                  Step {step.step}
                </p>
                <h4 className="mt-2 font-serif text-2xl font-semibold text-[#231116]">
                  {step.title}
                </h4>
                <p className="mt-3 text-sm text-[#57464A] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
