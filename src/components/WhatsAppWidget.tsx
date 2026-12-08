import { useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { WhatsAppIcon } from './BrandMarks';

const QUICK_EVENTS = [
  'Wedding & Mandapam Decor',
  'Haldi & Mehendi Setup',
  'Sangeet & Reception Stage',
  'Cradle Ceremony / Birthday',
  'Housewarming (Gruhapravesham)',
  'Corporate / Cultural Function',
];

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(QUICK_EVENTS[0]);
  const [cityOrVenue, setCityOrVenue] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [copied, setCopied] = useState(false);

  const formattedMessage = [
    `Namaste ${SITE_CONFIG.brand.name}!`,
    `I would like to enquire about: ${selectedEvent}.`,
    eventDate ? `Preferred Date: ${eventDate}` : null,
    cityOrVenue.trim() ? `Location / Venue: ${cityOrVenue.trim()}` : null,
    'Please share decor options and approximate package details.',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = SITE_CONFIG.getWhatsAppUrl(formattedMessage);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Interactive Quick WhatsApp Enquiry Card */}
      {open && (
        <div
          role="dialog"
          aria-label="WhatsApp quick enquiry"
          className="mb-3 w-[320px] sm:w-[350px] rounded-2xl border border-[#E6DDD0] bg-[#FCFBF8] shadow-xl overflow-hidden"
        >
          <div className="bg-[#15803D] text-white px-5 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <div>
                <p className="text-sm font-semibold leading-tight">WhatsApp Enquiry</p>
                <p className="text-xs text-green-100 mt-0.5">{SITE_CONFIG.brand.phoneDisplay}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp enquiry box"
              className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-white/90 hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3.5 text-[#231116]">
            <div>
              <label htmlFor="wa-event" className="block text-xs font-medium text-[#57464A] mb-1">
                Function Type
              </label>
              <select
                id="wa-event"
                value={selectedEvent}
                onChange={(e) => setSelectedEvent(e.target.value)}
                className="w-full rounded-lg border border-[#DDD2C2] bg-white px-3 py-2 text-sm text-[#231116] focus:outline-none focus:border-[#15803D]"
              >
                {QUICK_EVENTS.map((ev) => (
                  <option key={ev} value={ev}>
                    {ev}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="wa-date" className="block text-xs font-medium text-[#57464A] mb-1">
                  Date (Optional)
                </label>
                <input
                  id="wa-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-lg border border-[#DDD2C2] bg-white px-2.5 py-2 text-xs text-[#231116] focus:outline-none focus:border-[#15803D]"
                />
              </div>

              <div>
                <label htmlFor="wa-city" className="block text-xs font-medium text-[#57464A] mb-1">
                  City / Hall
                </label>
                <input
                  id="wa-city"
                  type="text"
                  value={cityOrVenue}
                  onChange={(e) => setCityOrVenue(e.target.value)}
                  placeholder="e.g. Vijayawada"
                  className="w-full rounded-lg border border-[#DDD2C2] bg-white px-2.5 py-2 text-xs text-[#231116] placeholder:text-neutral-400 focus:outline-none focus:border-[#15803D]"
                />
              </div>
            </div>

            <div className="rounded-lg bg-[#F6F1E7] border border-[#E6DDD0] p-3">
              <p className="text-[11px] font-medium text-[#57464A] mb-1">Message Preview</p>
              <p className="text-xs text-[#231116] whitespace-pre-line leading-relaxed">
                {formattedMessage}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy WhatsApp message"
                title="Copy message"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DDD2C2] bg-white text-[#231116] hover:bg-[#F6F1E7] transition-colors cursor-pointer shrink-0"
              >
                {copied ? <Check className="w-4 h-4 text-[#15803D]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compact Floating WhatsApp Enquiry Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex items-center gap-2.5 rounded-full bg-[#15803D] px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#166534] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span>WhatsApp Enquiry</span>
      </button>
    </div>
  );
}
