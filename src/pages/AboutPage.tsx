import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG, SITE_IMAGES, type SectionId } from '../data/siteConfig';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface AboutPageProps {
  onScrollTo: (section: SectionId) => void;
}

export function AboutPage({ onScrollTo }: AboutPageProps) {
  const { about, brand } = SITE_CONFIG;

  return (
    <div id="about" className="scroll-mt-16">
      {/* Studio Story Split */}
      <section className="bg-[#FCFBF8] border-b border-[#E6DDD0]">
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8B1E3F]">
              About {brand.name} · Est. {brand.foundedYear}
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold leading-tight text-[#231116]">
              {about.headline}
            </h2>
            <p className="mt-5 text-base text-[#57464A] leading-relaxed">{about.lead}</p>
            <p className="mt-4 text-sm sm:text-base text-[#57464A] leading-relaxed">
              {about.story}
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onScrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#8B1E3F] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#6D1530] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Speak With Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="w-full h-80 sm:h-96 lg:h-full min-h-[360px] rounded-2xl overflow-hidden bg-[#220B12] border border-[#E6DDD0]">
              <ImageWithFallback
                src={SITE_IMAGES.sangeetReception}
                alt="Evening Indian wedding reception and Sangeet floral arch decorated by our in-house crew"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Operating Pillars & Leadership Team */}
      <section className="bg-[#F6F1E7] border-b border-[#E6DDD0]">
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {about.pillars.map((pillar, idx) => (
              <div key={pillar.title} className="pt-6 border-t border-[#DDD2C2]">
                <p className="text-xs font-semibold text-[#946212] tabular-nums">0{idx + 1}.</p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#231116]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-[#57464A] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-14 border-t border-[#E6DDD0]">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#8B1E3F]">Our People</p>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#231116]">
                The core team behind every setup
              </h3>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              {about.team.map((member) => (
                <article
                  key={member.name}
                  className="rounded-2xl border border-[#E6DDD0] bg-white p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-16 h-16 rounded-xl bg-[#220B12] text-[#E3B867] flex items-center justify-center font-serif text-2xl font-semibold">
                      {member.initials}
                    </div>
                    <h4 className="mt-5 font-serif text-2xl font-semibold text-[#231116]">
                      {member.name}
                    </h4>
                    <p className="mt-1 text-xs text-[#6E5C60]">
                      {member.role} · {member.tenure}
                    </p>
                    <p className="mt-4 text-sm text-[#57464A] leading-relaxed">{member.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
