import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { WhatsAppIcon } from '../components/BrandMarks';

interface ContactPageProps {
  initialTopic?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  venueCity: string;
  eventDate: string;
  details: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  details?: string;
}

const INQUIRY_OPTIONS = [
  'Weddings & Mandapam Decor',
  'Haldi, Mehendi & Sangeet',
  'Cradle Ceremony, Birthday & Family Function',
  'Corporate, Inauguration & Cultural Event',
  'Wedding Mandap & Stage Decoration',
  'Fresh Flower & Welcome Arch Decor',
  'Sound, DJ, Lighting & Special Effects',
  'Catering & Traditional Dining Setup',
  'Photography, Drone & Candid Videos',
  'Complete Venue Logistics & Hospitality',
];

export function ContactPage({ initialTopic }: ContactPageProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    eventType:
      initialTopic && INQUIRY_OPTIONS.includes(initialTopic)
        ? initialTopic
        : INQUIRY_OPTIONS[0],
    venueCity: '',
    eventDate: '',
    details: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTopic && INQUIRY_OPTIONS.includes(initialTopic)) {
      setForm((prev) => ({ ...prev, eventType: initialTopic }));
    }
  }, [initialTopic]);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{8,18}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!form.details.trim() || form.details.trim().length < 10) {
      next.details = 'Please share a few details about your function (at least 10 characters).';
    }
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  }

  function handleReset() {
    setForm({
      fullName: '',
      email: '',
      phone: '',
      eventType: INQUIRY_OPTIONS[0],
      venueCity: '',
      eventDate: '',
      details: '',
    });
    setErrors({});
    setSubmitted(false);
  }

  const prefilledWhatsAppUrl = SITE_CONFIG.getWhatsAppUrl(
    [
      `Namaste ${SITE_CONFIG.brand.name}!`,
      form.fullName.trim() ? `Name: ${form.fullName.trim()}` : null,
      `Function: ${form.eventType}`,
      form.eventDate ? `Date: ${form.eventDate}` : null,
      form.venueCity.trim() ? `Venue / City: ${form.venueCity.trim()}` : null,
      form.details.trim() ? `Details: ${form.details.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <section id="contact" className="scroll-mt-16 bg-[#F6F1E7]">
      <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column: Direct Call, WhatsApp & Office Details */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#8B1E3F]">Contact &amp; Bookings</p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold leading-tight text-[#231116]">
            Book a free venue visit or get a decor quote
          </h2>
          <p className="mt-4 text-base text-[#57464A] leading-relaxed">
            Share your function date, hall name, and requirements. Our decorator will call or
            WhatsApp you within a few hours with real photo references and budget options.
          </p>

          {/* Direct WhatsApp CTA Card */}
          <div className="mt-7 rounded-2xl border border-[#15803D]/25 bg-white p-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#231116]">Prefer WhatsApp?</p>
              <p className="text-xs text-[#57464A] mt-0.5">
                Get instant mandap &amp; Haldi decor photos on WhatsApp.
              </p>
            </div>
            <a
              href={SITE_CONFIG.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Now</span>
            </a>
          </div>

          <div className="mt-8 space-y-5 border-t border-[#E6DDD0] pt-7">
            <div className="flex items-start gap-3.5">
              <Phone className="w-4 h-4 mt-1 text-[#8B1E3F] shrink-0" />
              <div>
                <p className="text-xs font-medium text-[#6E5C60]">Phone &amp; WhatsApp</p>
                <p className="mt-0.5 text-sm font-semibold text-[#231116]">
                  {SITE_CONFIG.brand.phoneDisplay}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Mail className="w-4 h-4 mt-1 text-[#8B1E3F] shrink-0" />
              <div>
                <p className="text-xs font-medium text-[#6E5C60]">Email</p>
                <p className="mt-0.5 text-sm font-medium text-[#231116]">
                  {SITE_CONFIG.brand.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MapPin className="w-4 h-4 mt-1 text-[#8B1E3F] shrink-0" />
              <div>
                <p className="text-xs font-medium text-[#6E5C60]">Decor Office &amp; Warehouse</p>
                <p className="mt-0.5 text-sm text-[#231116] leading-relaxed">
                  {SITE_CONFIG.brand.address}
                </p>
                <p className="mt-1 text-xs text-[#6E5C60]">{SITE_CONFIG.brand.officeHours}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Validated Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#E6DDD0] bg-white p-6 sm:p-10">
            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="w-11 h-11 text-[#8B1E3F] mx-auto" />
                <h3 className="mt-4 font-serif text-3xl font-semibold text-[#231116]">
                  Enquiry Submitted
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#57464A] max-w-md mx-auto leading-relaxed">
                  Namaste <span className="font-semibold text-[#231116]">{form.fullName}</span>! We
                  have received your request for{' '}
                  <span className="font-semibold text-[#231116]">{form.eventType}</span> and will
                  call or WhatsApp you at {form.phone} shortly.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={prefilledWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Also Send on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg border border-[#DDD2C2] bg-white px-5 py-3 text-sm font-medium text-[#231116] hover:bg-[#F6F1E7] transition-colors cursor-pointer"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#231116] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g. Ramesh Babu"
                      className="w-full rounded-lg border border-[#DDD2C2] bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#231116] placeholder:text-neutral-400 focus:outline-none focus:border-[#8B1E3F]"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[#231116] mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98480 00000"
                      className="w-full rounded-lg border border-[#DDD2C2] bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#231116] placeholder:text-neutral-400 focus:outline-none focus:border-[#8B1E3F]"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#231116] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full rounded-lg border border-[#DDD2C2] bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#231116] placeholder:text-neutral-400 focus:outline-none focus:border-[#8B1E3F]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-medium text-[#231116] mb-1.5"
                    >
                      Function Type / Service
                    </label>
                    <select
                      id="contact-type"
                      value={form.eventType}
                      onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                      className="w-full rounded-lg border border-[#DDD2C2] bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#231116] focus:outline-none focus:border-[#8B1E3F]"
                    >
                      {INQUIRY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block text-xs font-medium text-[#231116] mb-1.5"
                    >
                      Function / Muhurtham Date
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      value={form.eventDate}
                      onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                      className="w-full rounded-lg border border-[#DDD2C2] bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#231116] focus:outline-none focus:border-[#8B1E3F]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-city"
                      className="block text-xs font-medium text-[#231116] mb-1.5"
                    >
                      City or Function Hall Name
                    </label>
                    <input
                      id="contact-city"
                      type="text"
                      value={form.venueCity}
                      onChange={(e) => setForm({ ...form, venueCity: e.target.value })}
                      placeholder="e.g. Kukatpally / Sri Lakshmi Hall"
                      className="w-full rounded-lg border border-[#DDD2C2] bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#231116] placeholder:text-neutral-400 focus:outline-none focus:border-[#8B1E3F]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-xs font-medium text-[#231116] mb-1.5"
                  >
                    Requirements &amp; Approximate Guests *
                  </label>
                  <textarea
                    id="contact-details"
                    rows={4}
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    placeholder="Tell us about your mandap style, Haldi setup, sound, or catering needs..."
                    className="w-full rounded-lg border border-[#DDD2C2] bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#231116] placeholder:text-neutral-400 focus:outline-none focus:border-[#8B1E3F]"
                  />
                  {errors.details && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.details}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <button
                    type="submit"
                    className="rounded-lg bg-[#8B1E3F] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#6D1530] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E3F]"
                  >
                    Submit Enquiry
                  </button>

                  <a
                    href={prefilledWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#15803D] bg-white px-5 py-3.5 text-sm font-semibold text-[#15803D] hover:bg-[#15803D] hover:text-white transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Send on WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
