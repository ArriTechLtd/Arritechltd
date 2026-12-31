export const site = {
  name: 'Arri Tech Ltd',
  url: 'https://www.arritechltd.com',
  email: 'info@arritechltd.com',
  phone: '+44 7555 660282',
  phoneHref: 'tel:+447555660282',
  address: { street: '9 Telford Road', town: 'Southall', region: 'London', postcode: 'UB1 3JG', country: 'GB' },
};

export interface Brand {
  name: string;
  /** Empty until the brand has launched. */
  url: string;
  /** Our own page about how it works. Every link to the brand opens this first, and only this page links to `url`. */
  tour?: string;
  tagline: string;
  summary: string;
  /** The brand's own logo, a file in public/brand/logos, and the colour it is made to sit on. */
  logo: { file: string; width: number; height: number; on: string };
  points: string[];
  /** `photo` is a file in public/brand/photos, in 480 and 800 pixel widths. */
  card: { photo: string; alt: string; tag: string; line: string; background: string };
  /** Set only for brands that already had a page on the previous site. */
  page?: { slug: string; title: string; description: string; detail: string; listTitle: string; list: [string, string][] };
}

/** Our own page about a brand, if it has one. */
export const inside = (b: Brand) => b.tour ?? (b.page && `/brands/${b.page.slug}`);

export const brands: Brand[] = [
  {
    name: 'Urban Gaffa',
    url: 'https://www.urbangaffa.com',
    tour: '/brands/urban-gaffa',
    tagline: 'Trades marketplace',
    summary: 'A UK marketplace where homeowners find and hire local trades professionals, from plumbers and electricians to builders and decorators.',
    logo: { file: 'urban-gaffa.png', width: 399, height: 118, on: '#ffffff' },
    points: ['Post jobs and get free quotes', 'Verified and reviewed tradespeople', 'Suited to home improvement and maintenance'],
    card: {
      photo: 'urban-gaffa',
      alt: 'A carpenter fitting a wooden window frame',
      tag: 'Homes',
      line: 'Find and hire a local trade, with quotes from tradespeople nearby.',
      background: 'radial-gradient(90% 62% at 66% 26%,#7c93ff 0%,#3049d3 46%,rgba(20,28,90,0) 100%),#0a0e2c',
    },
    page: {
      slug: 'urban-gaffa',
      title: 'Urban Gaffa | Brand Info | Arri Tech Ltd',
      description: 'Urban Gaffa makes home improvement simple. Post a job, receive multiple quotes, and choose from reviewed tradespeople in your area.',
      detail: "Post a job, receive multiple quotes, and choose from reviewed tradespeople in your area. Whether it's a plumbing emergency or a renovation, Urban Gaffa connects you with skilled professionals.",
      listTitle: 'How it works',
      list: [
        ['Search', 'Look for the service you need, from plumbing to carpentry.'],
        ['Compare', 'See the experts in your area and read their reviews.'],
        ['Get quotes', 'Tradespeople send you their price.'],
        ['Leave a review', 'Tell the next customer how it went.'],
      ],
    },
  },
  {
    name: 'Pure Lavish',
    url: 'https://www.purelavish.co.uk',
    tagline: 'Bathroom and kitchen store',
    summary: 'An online store for bathroom and kitchen products, delivered across the UK.',
    logo: { file: 'pure-lavish.svg', width: 826, height: 131, on: '#191512' },
    points: ['Taps, toilets, showers and more', 'Trade accounts available with discounts', 'UK-wide delivery'],
    card: {
      photo: 'pure-lavish',
      alt: 'A brass tap running into a stone basin',
      tag: 'Homes',
      line: 'Bathrooms and kitchens from one online store, delivered across the UK.',
      background: 'radial-gradient(70% 50% at 50% 34%,#8a5b22 0%,#4a2d14 45%,rgba(25,21,18,0) 100%),#120e0b',
    },
    page: {
      slug: 'pure-lavish',
      title: 'Pure Lavish | Brand Info | Arri Tech Ltd',
      description: 'From bathroom fittings to kitchen taps, Pure Lavish is an online store for homeowners and trade professionals across the UK.',
      detail: 'From bathroom fittings to kitchen taps, Pure Lavish serves both homeowners and trade professionals, with UK-wide delivery.',
      listTitle: 'What it sells',
      list: [
        ['Bathroom', 'Basins, baths, showers, taps, toilets and mirrors.'],
        ['Heating', 'Radiators, towel radiators and underfloor heating.'],
        ['Kitchen', 'Kitchen taps and mixer taps.'],
        ['Wellness', 'Saunas, steam and hot tubs.'],
      ],
    },
  },
  {
    name: 'iFixxer',
    url: 'https://ifixxer.com',
    tagline: 'Home jobs marketplace',
    summary: 'A marketplace where people post a home job for free and compare offers from local traders.',
    logo: { file: 'ifixxer.svg', width: 174, height: 44, on: '#0a0e14' },
    points: ['Free to post a job', 'Prices from local traders, side by side', 'Payment held until the job is done'],
    card: {
      photo: 'ifixxer',
      alt: 'A repairer fixing a washing machine in a kitchen',
      tag: 'Homes',
      line: 'Home jobs, fixed by local traders. Compare prices and choose.',
      background: 'linear-gradient(#5cf0b1 0%,#3ddc97 48%,#0b4a33 72%,#04150f 100%)',
    },
    page: {
      slug: 'ifixxer',
      title: 'iFixxer | Brand Info | Arri Tech Ltd',
      description: 'Post a home job on iFixxer for free, compare prices from local traders side by side, and choose who does the work.',
      detail: 'Post a job for free and compare prices from local traders side by side. Your payment is held until the job is done.',
      listTitle: 'How it works',
      list: [
        ['Describe it', 'Pick a category or type the problem. It is free.'],
        ['Compare offers', 'Local traders send a price and a message.'],
        ['Choose', 'See each profile, its checks and its reviews, then pick.'],
        ['Relax', 'The money is released when you say the job is done.'],
      ],
    },
  },
  {
    name: 'Vroomi',
    url: 'https://vroomi.co.uk',
    tagline: 'Driving lessons app',
    summary: 'An app that connects UK learner drivers with approved instructors and driving schools to book lessons and track progress.',
    logo: { file: 'vroomi.svg', width: 800, height: 162, on: '#101012' },
    points: ['Find approved instructors nearby', 'Book lessons and see real availability', 'Track every driving skill up to test day'],
    card: {
      photo: 'vroomi',
      alt: 'A yellow car with a learner plate',
      tag: 'Driving',
      line: 'From first lesson to test day, with approved instructors.',
      background: 'linear-gradient(#ffdd3c 0%,#f9c900 50%,#6a5300 72%,#151003 100%)',
    },
  },
  {
    name: 'Outzu',
    url: 'https://outzu.com',
    tour: '/brands/outzu',
    tagline: 'Nights out app',
    summary: 'An app for planning a night out with friends: choose a place together, split the bill and check everyone got home safe.',
    logo: { file: 'outzu.svg', width: 274, height: 96, on: '#1b1640' },
    points: ['Vote on the place and time together', 'Pay only for what you ordered', 'Share your location until everyone is home'],
    card: {
      photo: 'outzu',
      alt: 'Four friends laughing over dinner',
      tag: 'Nights out',
      line: 'Plan it. Eat it. Split it. Then check everyone got home safe.',
      background: 'radial-gradient(80% 54% at 50% 32%,#6b4ac2 0%,#35267a 48%,rgba(27,22,64,0) 100%),#120e2e',
    },
  },
  {
    name: 'Framesash',
    url: '',
    tagline: 'Coming soon',
    summary: 'A tool for designing windows and doors at your desk and quoting them on the doorstep.',
    logo: { file: 'framesash.svg', width: 131, height: 28, on: '#f7f8f6' },
    points: ['Draw the window or door in the browser', 'Walk the customer through colours and finishes', 'Send one priced quote'],
    card: {
      photo: 'framesash',
      alt: 'A brick house with new dark window frames and door',
      tag: 'Coming soon',
      line: 'Design windows and doors at your desk. Quote them on the doorstep.',
      background: 'linear-gradient(#f4f6ff 0%,#c3cbe6 50%,#38436b 72%,#070b1e 100%)',
    },
  },
];

/** `photo` is a file in public/services; `focus` is the part to keep, in % from the left, when a narrow card crops it. */
export const services = [
  {
    slug: 'platform-development',
    photo: 'platform',
    focus: 35,
    name: 'Platform Development',
    short: 'Platform development',
    summary: 'Scalable web and mobile platforms, built from the ground up.',
    detail: 'From marketplaces like Urban Gaffa to service apps like iFixxer, we develop full-stack digital platforms around real-world needs.',
    covers: [
      ['Marketplaces', 'People post a job and local trades answer, as on Urban Gaffa and iFixxer.'],
      ['Mobile apps', 'Vroomi puts lessons, the diary and progress in one app.'],
      ['Payments', 'iFixxer holds the payment until the customer says the job is done.'],
      ['Life after launch', 'We run what we build, so we keep improving it.'],
    ],
    brands: ['Urban Gaffa', 'iFixxer', 'Vroomi'],
  },
  {
    slug: 'ecommerce-solutions',
    photo: 'ecommerce',
    focus: 52,
    name: 'E-commerce Solutions',
    short: 'E-commerce',
    summary: 'Online stores such as Pure Lavish, from inventory to checkout.',
    detail: 'We build and run online stores like Pure Lavish, covering everything from inventory to checkout.',
    covers: [
      ['Product range', 'Pure Lavish sells for the bathroom, the kitchen, heating and wellness.'],
      ['Checkout', 'Customers can pay at once, or spread the cost with Klarna or PayPal.'],
      ['Trade accounts', 'Trade customers get their discount at checkout, with no code to enter.'],
      ['Delivery', 'Orders are delivered across the UK.'],
    ],
    brands: ['Pure Lavish'],
  },
  {
    slug: 'ux-ui-brand-identity',
    photo: 'design',
    focus: 31,
    name: 'UX/UI & Brand Identity',
    short: 'Design and brand identity',
    summary: 'Clear interfaces and consistent visual identities on every device.',
    detail: 'Our in-house design team creates user interfaces and visual identities that stay consistent across devices.',
    covers: [
      ['Logo and colours', 'Each of our brands has its own name, logo and colours.'],
      ['App and web screens', 'Clear steps, so people can finish what they came to do.'],
      ['Every screen size', 'Framesash is made for the browser, the phone and the tablet.'],
      ['Plain words', 'Short text that says what a button or a page does.'],
    ],
    brands: ['Outzu', 'Vroomi', 'Framesash'],
  },
  {
    slug: 'app-service-booking',
    photo: 'booking',
    focus: 42,
    name: 'App-Based Service & Booking Systems',
    short: 'Booking systems',
    summary: 'Booking systems that let people find, schedule and pay for services.',
    detail: 'iFixxer is an example of this work: customers post a job, choose a local trader and pay in one place.',
    covers: [
      ['Post a job', 'On iFixxer, people describe the job and wait for offers.'],
      ['Real availability', 'On Vroomi, learners see when an instructor is free.'],
      ['Side by side', 'Prices, profiles and reviews sit next to each other.'],
      ['Pay in one place', 'Booking and payment happen in the same app.'],
    ],
    brands: ['iFixxer', 'Vroomi'],
  },
  {
    slug: 'business-operations-management',
    photo: 'business',
    focus: 46,
    name: 'Business Operations & Platform Management',
    short: 'Running the business',
    summary: 'Day-to-day running of several brands under one roof.',
    detail: 'From customer service to marketing and logistics, we run and improve every part of our own platforms.',
    covers: [
      ['Customer service', 'We answer the people who use our platforms.'],
      ['Marketing', 'We bring customers to each brand.'],
      ['Logistics', 'We look after orders and delivery for our store.'],
      ['Improvement', 'We use what customers tell us to make each platform better.'],
    ],
    brands: ['Urban Gaffa', 'Pure Lavish', 'iFixxer'],
  },
];

/** Every indexable address the previous site served. New pages stay out until launch. */
export const sitemapPaths = [
  '/', '/about', '/contact', '/services', '/brands', '/privacy-policy', '/terms-and-condition',
  ...brands.flatMap((b) => (b.page ? [`/brands/${b.page.slug}`] : [])),
  ...services.map((s) => `/services/${s.slug}`),
];
