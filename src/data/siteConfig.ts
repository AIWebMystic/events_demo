/**
 * ============================================================================
 * REUSABLE INDIAN EVENT MANAGEMENT DEMO CONFIGURATION
 * ============================================================================
 * Update this single file to customize the entire website for any local Indian
 * event management client (company name, WhatsApp number, cities served,
 * event packages, services, team, and gallery photographs).
 */

export type SectionId = 'home' | 'services' | 'about' | 'gallery' | 'contact';

export interface LogoShowcaseItem {
  id: string;
  markKey: 'kalash' | 'mandap' | 'haldi' | 'sangeet' | 'utsav';
  name: string;
  division: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface EventSectionItem {
  id: string;
  index: string;
  category: string;
  title: string;
  summary: string;
  details: string[];
  capacity: string;
  leadTime: string;
  ctaLabel: string;
  inquiryValue: string;
  image: string;
  imageAlt: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  inquiryValue: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  venue: string;
  year: string;
  caption: string;
  src: string;
  alt: string;
}

export interface TeamMember {
  name: string;
  initials: string;
  role: string;
  tenure: string;
  bio: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  location: string;
  outcome: string;
}

export const SITE_IMAGES = {
  weddingMandap: '/src/assets/images/indian_wedding_mandap_1796728732346.jpg',
  haldiMehendi: '/src/assets/images/indian_haldi_mehendi_1796728731531.jpg',
  sangeetReception: '/src/assets/images/indian_sangeet_reception_1796728734662.jpg',
  birthdayCradle: '/src/assets/images/indian_birthday_cradle_1796728735954.jpg',
  corporateCultural: '/src/assets/images/indian_corporate_cultural_1796728737294.jpg',
  cateringWelcome: '/src/assets/images/indian_catering_welcome_1796728736127.jpg',
} as const;

export const SITE_CONFIG = {
  brand: {
    name: 'Shubham Events',
    shortMonogram: 'SE',
    tagline:
      'Traditional Indian wedding mandapams, fresh floral decor, catering coordination, and complete function management.',
    foundedYear: 2015,
    serviceRegion: 'Hyderabad, Vijayawada, Warangal & Nearby Towns',
    phoneDisplay: '+91 98480 41209',
    whatsappNumber: '919848041209', // Country code + 10-digit number without + or spaces
    email: 'bookings@shubhamevents.demo',
    address: 'Plot 18, Sri Sai Nagar Main Road, Madhapur, Hyderabad 500081',
    officeHours: 'Open All Days · 9:30 AM – 8:30 PM',
  },

  /**
   * Helper to generate a clean WhatsApp pre-filled enquiry URL
   */
  getWhatsAppUrl(customMessage?: string) {
    const message =
      customMessage ||
      'Namaste Shubham Events! I would like to enquire about event decoration and planning for an upcoming function.';
    return `https://wa.me/${this.brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
  },

  /**
   * Interactive Logo Showcase right on the Home Hero
   */
  heroLogos: [
    {
      id: 'mandap',
      markKey: 'kalash',
      name: 'Shubham Vivaha',
      division: 'Wedding Mandapam & Muhurtham Decor',
      summary:
        'Carved golden pillars, fresh jasmine & marigold garlands, Pelli Pandiri, and grand reception stages.',
      image: SITE_IMAGES.weddingMandap,
      imageAlt: 'Traditional Indian wedding mandapam decorated with marigold garlands and jasmine strings',
    },
    {
      id: 'haldi',
      markKey: 'haldi',
      name: 'Shubham Haldi',
      division: 'Haldi & Mehendi Courtyard Setups',
      summary:
        'Vibrant yellow marigold walls, colourful embroidered umbrellas, brass urli bowls, and gaddi seating.',
      image: SITE_IMAGES.haldiMehendi,
      imageAlt: 'Vibrant yellow and orange marigold Haldi and Mehendi setup with brass urlis and umbrellas',
    },
    {
      id: 'sangeet',
      markKey: 'sangeet',
      name: 'Shubham Sangeet',
      division: 'Sangeet & Reception Stage Nights',
      summary:
        'Grand rose floral arches, fairy-light backdrops, DJ sound systems, truss lighting, and dance floors.',
      image: SITE_IMAGES.sangeetReception,
      imageAlt: 'Indian Sangeet and wedding reception red rose floral arch stage with warm fairy lights',
    },
    {
      id: 'family',
      markKey: 'mandap',
      name: 'Shubham Kutumbam',
      division: 'Cradle, Birthday & Housewarming',
      summary:
        'Namakaran / Barasala cradle setups, Half-Saree stages, First Birthdays, and Gruhapravesham flower decor.',
      image: SITE_IMAGES.birthdayCradle,
      imageAlt: 'Traditional Indian naming ceremony cradle and golden floral ring backdrop',
    },
    {
      id: 'corporate',
      markKey: 'utsav',
      name: 'Shubham Utsav',
      division: 'Corporate, Inauguration & Cultural',
      summary:
        'Hotel conventions, dealer meets, brass lamp-lighting inauguration stages, LED walls, and banquet setups.',
      image: SITE_IMAGES.corporateCultural,
      imageAlt: 'Indian hotel convention hall stage with brass lamp lighting ceremony and banquet seating',
    },
  ] as LogoShowcaseItem[],

  /**
   * Local Venue & Hospitality Partner Logos
   */
  partnerLogos: [
    { id: 'lakshmi', name: 'Sri Lakshmi Conventions' },
    { id: 'kalyani', name: 'Kalyani Grand Gardens' },
    { id: 'nandini', name: 'Nandini Palace Hall' },
    { id: 'saffron', name: 'Saffron Spice Caterers' },
    { id: 'mangala', name: 'Mangala Nadaswaram Crew' },
  ],

  /**
   * Quantified Track Record directly beneath Hero
   */
  metrics: [
    { value: '450+', label: 'Weddings & Functions Completed' },
    { value: '100%', label: 'Fresh Flowers & In-House Decor' },
    { value: '11 Years', label: 'Trusted by Local Families' },
    { value: '24 Hr', label: 'Site Visit & Quote Turnaround' },
  ],

  /**
   * Dedicated Sections on Home for Different Kinds of Indian Events
   */
  eventSections: [
    {
      id: 'weddings',
      index: '01',
      category: 'Weddings & Mandapam Decor',
      title: 'Traditional Wedding Mandapams, Muhurtham Stages & Grand Welcome Arches',
      summary:
        'Whether your wedding is in a local function hall, convention centre, or home courtyard, our in-house florists and carpenters build rich traditional stages using fresh marigold, jasmine (mogra), mango leaves, and carved golden arches.',
      details: [
        'Traditional Pelli Pandiri, carved mandapam pillars & brass deepam lamps',
        'Grand mango-leaf & jasmine welcome entrance arch with brass urli flower bowls',
        'Bride & groom royal entry with cold pyros, flower shower, Nadaswaram & dhol',
        'Full reception stage backdrop, couple sofa, VIP family seating & LED lighting',
      ],
      capacity: '200 – 3,000 guests',
      leadTime: 'Book 2 weeks – 6 months ahead',
      ctaLabel: 'Get Wedding Quote',
      inquiryValue: 'Weddings & Mandapam Decor',
      image: SITE_IMAGES.weddingMandap,
      imageAlt: 'Grand Indian wedding mandapam with marigold garlands, jasmine strings, and royal sofa',
    },
    {
      id: 'haldi-sangeet',
      index: '02',
      category: 'Haldi, Mehendi & Sangeet Nights',
      title: 'Vibrant Marigold Haldi Setups & Glamorous Sangeet Reception Stages',
      summary:
        'Give every pre-wedding ritual its own festive mood. Daytime Haldi and Mehendi setups burst with fresh yellow marigolds, colourful embroidered umbrellas, and brass urlis—followed by high-energy Sangeet stages with DJ sound and warm fairy lights.',
      details: [
        'Full fresh marigold flower wall, hanging umbrellas & decorated floral jhoola',
        'Traditional Haldi tub/seating, brass urlis & bright silk gaddi-bolster lounges',
        'Layered rose & fairy-light Sangeet backdrop with stage truss lighting & DJ',
        'Photo-booth corners, Mehendi artists & bangle/return-gift counter styling',
      ],
      capacity: '80 – 1,000 guests',
      leadTime: 'Same-week setups available',
      ctaLabel: 'Plan Haldi & Sangeet',
      inquiryValue: 'Haldi, Mehendi & Sangeet',
      image: SITE_IMAGES.haldiMehendi,
      imageAlt: 'Indian Haldi and Mehendi celebration with marigold backdrop, umbrellas, and brass urli bowls',
    },
    {
      id: 'family-functions',
      index: '03',
      category: 'Cradle Ceremonies, Birthdays & Family Functions',
      title: 'Namakaran Cradle Setups, Half-Saree Functions, Birthdays & Housewarmings',
      summary:
        'Indian homes celebrate milestones together with family and neighbours. We offer neat, budget-friendly and grand decor packages for baby naming ceremonies, Half-Saree / Dhoti functions, milestone birthdays, wedding anniversaries, and Gruhapravesham.',
      details: [
        'Traditional wooden cradle floral styling & golden ring stage backdrops',
        'Half-Saree (Langa Voni) & Upanayanam traditional banana-leaf & floral stages',
        'Home Gruhapravesham full house exterior lighting, mango-leaf torans & shamiana',
        'First Birthday & 25th/50th Anniversary custom theme backdrops & cake tables',
      ],
      capacity: '40 – 600 guests',
      leadTime: '3 days – 2 months ahead',
      ctaLabel: 'Enquire for Family Function',
      inquiryValue: 'Cradle Ceremony, Birthday & Family Function',
      image: SITE_IMAGES.birthdayCradle,
      imageAlt: 'Indian baby naming ceremony with decorated wooden cradle, brass lamps, and floral ring backdrop',
    },
    {
      id: 'corporate-cultural',
      index: '04',
      category: 'Corporate, Inaugurations & Cultural Events',
      title: 'Inauguration Stages, Hotel Conferences, Dealer Meets & Cultural Programs',
      summary:
        'From showroom openings and traditional Jyothi Prajwalana lamp-lighting ceremonies to company annual days and temple or college cultural festivals, we manage staging, LED walls, crisp audio, and banquet seating on time.',
      details: [
        'Traditional brass Kuthuvilakku lamp lighting & ribbon-cutting entrance setups',
        'Wide LED backdrop walls, podiums, cordless mics & clear auditorium PA sound',
        'Dealer meets, annual award nights & banquet dining hall arrangements',
        'College fests, community festivals & live orchestra stage production',
      ],
      capacity: '100 – 2,500 attendees',
      leadTime: '1 – 8 weeks ahead',
      ctaLabel: 'Plan Corporate / Cultural Event',
      inquiryValue: 'Corporate, Inauguration & Cultural Event',
      image: SITE_IMAGES.corporateCultural,
      imageAlt: 'Indian corporate annual day and lamp lighting ceremony inside a grand hotel convention hall',
    },
  ] as EventSectionItem[],

  /**
   * Services Section Data (Practical Indian Event Services)
   */
  services: [
    {
      index: '01.',
      title: 'Wedding Mandap & Stage Decoration',
      description:
        'Custom-built traditional and modern mandapams, reception stages, velvet drapery, carved fibreglass pillars, and couple seating tailored to your venue dimensions.',
      deliverables: [
        'Pelli Pandiri & Muhurtham mandapams',
        'Reception floral arches & royal couple sofas',
        'Custom colour themes to match bridal attire',
      ],
      inquiryValue: 'Wedding Mandap & Stage Decoration',
    },
    {
      index: '02.',
      title: 'Fresh Flower & Welcome Arch Decor',
      description:
        'Direct wholesale sourcing of fresh marigold, jasmine (mogra), tuberose, roses, and green mango leaves for entrance arches, car decoration, and full home lighting.',
      deliverables: [
        'Grand venue welcome arch & red carpet walkway',
        'Brass urli bowls, diyas & fresh flower rangoli',
        'Bride & groom house lighting and flower garlands',
      ],
      inquiryValue: 'Fresh Flower & Welcome Arch Decor',
    },
    {
      index: '03.',
      title: 'Sound, DJ, Lighting & Special Effects',
      description:
        'Clear speech sound for ceremonies and high-energy DJ setups for Sangeet nights, paired with warm stage spotlights, LED walls, cold pyros, and fog effects.',
      deliverables: [
        'Ceremony PA microphones & Nadaswaram support',
        'Sangeet DJ console, truss lights & LED dance floor',
        'Cold pyros, paper blast & dry-ice couple entry',
      ],
      inquiryValue: 'Sound, DJ, Lighting & Special Effects',
    },
    {
      index: '04.',
      title: 'Catering & Traditional Dining Setup',
      description:
        'Hygienic, delicious pure-veg and multi-cuisine catering coordination with traditional banana-leaf sit-down dining (Pankti Bhojanam) or grand evening buffet counters.',
      deliverables: [
        'Authentic South & North Indian wedding menus',
        'Live chaat, dosa, sweet & welcome drink stalls',
        'Uniformed serving staff & neatly draped dining hall',
      ],
      inquiryValue: 'Catering & Traditional Dining Setup',
    },
    {
      index: '05.',
      title: 'Photography, Drone & Candid Videos',
      description:
        'Experienced traditional and candid wedding photographers capturing every ritual, family group portrait, aerial venue shots, and instant highlight reels.',
      deliverables: [
        'Traditional video + candid wedding photography',
        'LED live-screen relay inside large function halls',
        'Pre-wedding shoots, drone coverage & albums',
      ],
      inquiryValue: 'Photography, Drone & Candid Videos',
    },
    {
      index: '06.',
      title: 'Complete Venue Logistics & Hospitality',
      description:
        'All ground essentials handled without stress—waterproof German tents, shamianas, desert coolers, silent generators, valet parking, and guest welcome desks.',
      deliverables: [
        'German hanger tents, shamianas & VIP chair covers',
        'Silent backup generators, mist fans & AC coolers',
        'Return-gift counters, welcome hostesses & valet',
      ],
      inquiryValue: 'Complete Venue Logistics & Hospitality',
    },
  ] as ServiceItem[],

  processSteps: [
    {
      step: '01',
      title: 'Call or WhatsApp Us',
      description:
        'Share your function date, venue name, and approximate guest count over phone or WhatsApp.',
    },
    {
      step: '02',
      title: 'Free Venue Visit & Designs',
      description:
        'Our decorator visits your hall or home, measures the stage, and shows real decor options for your budget.',
    },
    {
      step: '03',
      title: 'Fixed Transparent Package',
      description:
        'You get one clear itemized quote covering flowers, stage, lighting, sound, or catering—no last-minute surprises.',
    },
    {
      step: '04',
      title: 'Ready Before Muhurtham',
      description:
        'Our crew completes setup hours ahead of schedule so your family welcomes guests with complete peace of mind.',
    },
  ],

  /**
   * About Us Section Data
   */
  about: {
    headline: 'A dedicated Indian event team with our own flower, decor & lighting crew',
    lead: 'Started in 2015, Shubham Events has decorated and managed over 450 weddings, Haldi functions, cradle ceremonies, and corporate events across Hyderabad, Vijayawada, Warangal, and surrounding towns.',
    story:
      'Unlike agencies that outsource everything at high markups, we keep our own stock of carved mandapam pillars, velvet drapes, brass lamps, lighting rigs, and full-time flower decorators. That lets us offer genuine craftsmanship, fresh flowers delivered every morning, and honest pricing suited for both intimate home functions and grand convention weddings.',
    pillars: [
      {
        title: 'Own Warehouse & Decor Crew',
        description:
          'Direct inventory of mandapams, sofas, brass urlis, and lighting means better quality at fair local prices.',
      },
      {
        title: 'Fresh Morning Flowers Guaranteed',
        description:
          'Marigold, jasmine, roses, and mango leaves are sourced directly from morning flower markets before every function.',
      },
      {
        title: 'On-Time Before Every Ritual',
        description:
          'We respect auspicious Muhurtham timings—stage, sound, and entrance arches are handed over ready before guests arrive.',
      },
    ],
    team: [
      {
        name: 'Venkatesh Reddy',
        initials: 'VR',
        role: 'Founder & Lead Decorator',
        tenure: '14 years in wedding & stage decor',
        bio: 'Specializes in traditional South & North Indian mandapam architecture, floral design, and large function hall layouts.',
      },
      {
        name: 'Swapna Rao',
        initials: 'SR',
        role: 'Client Coordination & Hospitality Head',
        tenure: '9 years in family & corporate events',
        bio: 'Handles family consultations, Haldi/Mehendi theme planning, catering coordination, and Muhurtham schedules.',
      },
      {
        name: 'Lakshmi Narayana',
        initials: 'LN',
        role: 'Technical Sound & Lighting Supervisor',
        tenure: '11 years in stage & AV production',
        bio: 'Manages Sangeet DJ setups, auditorium sound, LED walls, power backup generators, and safe venue installations.',
      },
    ] as TeamMember[],
  },

  /**
   * Gallery Photos (Normal unsectionized auto-scrolling gallery + Browse Photos grid)
   */
  galleryPhotos: [
    {
      id: 'photo-1',
      title: 'Royal Carved Mandapam & Jasmine Stage',
      venue: 'Sri Lakshmi Convention Hall',
      year: '2026',
      caption:
        'Traditional wedding mandapam dressed with fresh marigold curtains, mogra garlands, brass deepams, and velvet drapery.',
      src: SITE_IMAGES.weddingMandap,
      alt: 'Traditional Indian wedding mandapam decorated with fresh marigold, jasmine garlands, and royal sofa',
    },
    {
      id: 'photo-2',
      title: 'Marigold & Umbrella Haldi Courtyard',
      venue: 'Kalyani Grand Gardens',
      year: '2026',
      caption:
        'Daytime Haldi & Mehendi setup with full marigold backdrop wall, embroidered umbrellas, brass urlis, and colourful gaddi seating.',
      src: SITE_IMAGES.haldiMehendi,
      alt: 'Vibrant yellow and orange marigold Haldi setup with hanging umbrellas and brass flower bowls',
    },
    {
      id: 'photo-3',
      title: 'Red Rose Arch Sangeet & Reception',
      venue: 'Nandini Palace Lawns',
      year: '2026',
      caption:
        'Evening reception and Sangeet stage featuring layered red rose floral arches, warm fairy-light curtains, and dance floor lighting.',
      src: SITE_IMAGES.sangeetReception,
      alt: 'Festive Indian Sangeet and evening wedding reception red rose floral arch with fairy lights',
    },
    {
      id: 'photo-4',
      title: 'Traditional Namakaran Cradle Stage',
      venue: 'Srinivasa Banquet Hall',
      year: '2025',
      caption:
        'Baby naming ceremony and first birthday setup with golden floral ring backdrop, carved wooden cradle, and brass lamps.',
      src: SITE_IMAGES.birthdayCradle,
      alt: 'Indian baby naming ceremony stage with wooden cradle, brass lamps, and peach rose ring backdrop',
    },
    {
      id: 'photo-5',
      title: 'Lamp-Lighting Corporate Annual Gala',
      venue: 'Grand Regency Convention',
      year: '2026',
      caption:
        'Corporate inauguration and annual award evening featuring a marigold-wrapped brass Kuthuvilakku lamp, wide LED wall, and banquet seating.',
      src: SITE_IMAGES.corporateCultural,
      alt: 'Indian corporate annual function stage with tall brass lamp lighting ceremony and banquet tables',
    },
    {
      id: 'photo-6',
      title: 'Mango-Leaf & Jasmine Grand Entrance Arch',
      venue: 'Kalyani Grand Gardens',
      year: '2025',
      caption:
        'Evening wedding welcome pathway lined with brass urli flower bowls, glowing diyas, mango leaves, and cascading jasmine strings.',
      src: SITE_IMAGES.cateringWelcome,
      alt: 'Indian wedding grand welcome entrance arch decorated with mango leaves, jasmine, and red carpet walkway',
    },
  ] as GalleryPhoto[],

  /**
   * Attributable Client Testimonials
   */
  testimonials: [
    {
      quote:
        'We booked Shubham Events for our daughter’s Haldi, Pelli Pandiri, and evening reception. Every flower was fresh at 5 AM before the Muhurtham, and all our relatives kept asking who did the mandapam decor.',
      author: 'Srinivasulu Naidu',
      role: 'Father of the Bride',
      location: 'Kukatpally, Hyderabad',
      outcome: 'Haldi + Wedding + Reception · 900 guests · Completed ahead of Muhurtham',
    },
    {
      quote:
        'From the traditional brass lamp-lighting stage to the LED screen, clear mics, and dinner buffet for 500 dealers, Venkatesh’s team managed the entire annual meet smoothly within our budget.',
      author: 'Madhavi Latha',
      role: 'Operations Manager',
      location: 'Deccan Agro Industries, Vijayawada',
      outcome: 'Annual Dealer Convention · 500 delegates · Zero sound or timing delays',
    },
  ] as TestimonialItem[],
};
