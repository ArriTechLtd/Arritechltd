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
  tagline: string;
  summary: string;
  /** `photo` is a file in public/brand/photos, in 480 and 800 pixel widths. */
  card: { photo: string; alt: string; tag: string; line: string; background: string };
  /** Set only for brands that already had a page on the previous site. */
  page?: { slug: string; title: string; description: string; detail: string; features: string[] };
}

export const brands: Brand[] = [
  {
    name: 'Urban Gaffa',
    url: 'https://www.urbangaffa.com',
    tagline: 'Trades marketplace',
    summary: 'A UK marketplace where homeowners find and hire local trades professionals, from plumbers and electricians to builders and decorators.',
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
      features: ['Post jobs and get free quotes', 'Verified and reviewed tradespeople', 'Suited to home improvement and maintenance'],
    },
  },
  {
    name: 'Pure Lavish',
    url: 'https://www.purelavish.co.uk',
    tagline: 'Bathroom and kitchen store',
    summary: 'An online store for bathroom and kitchen products, delivered across the UK.',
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
      features: ['Taps, toilets, showers and more', 'Trade accounts available with discounts', 'UK-wide delivery'],
    },
  },
  {
    name: 'iFixxer',
    url: 'https://ifixxer.com',
    tagline: 'Home jobs marketplace',
    summary: 'A marketplace where people post a home job for free and compare offers from local traders.',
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
      features: ['Free to post a job', 'Prices from local traders, side by side', 'Payment held until the job is done'],
    },
  },
  {
    name: 'Vroomi',
    url: 'https://vroomi.co.uk',
    tagline: 'Driving lessons app',
    summary: 'An app that connects UK learner drivers with approved instructors and driving schools to book lessons and track progress.',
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
    tagline: 'Nights out app',
    summary: 'An app for planning a night out with friends: choose a place together, split the bill and check everyone got home safe.',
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
  },
  {
    slug: 'ecommerce-solutions',
    photo: 'ecommerce',
    focus: 52,
    name: 'E-commerce Solutions',
    short: 'E-commerce',
    summary: 'Online stores such as Pure Lavish, from inventory to checkout.',
    detail: 'We build and run online stores like Pure Lavish, covering everything from inventory to checkout.',
  },
  {
    slug: 'ux-ui-brand-identity',
    photo: 'design',
    focus: 31,
    name: 'UX/UI & Brand Identity',
    short: 'Design and brand identity',
    summary: 'Clear interfaces and consistent visual identities on every device.',
    detail: 'Our in-house design team creates user interfaces and visual identities that stay consistent across devices.',
  },
  {
    slug: 'app-service-booking',
    photo: 'booking',
    focus: 42,
    name: 'App-Based Service & Booking Systems',
    short: 'Booking systems',
    summary: 'Booking systems that let people find, schedule and pay for services.',
    detail: 'iFixxer is an example of this work: customers post a job, choose a local trader and pay in one place.',
  },
  {
    slug: 'business-operations-management',
    photo: 'business',
    focus: 46,
    name: 'Business Operations & Platform Management',
    short: 'Running the business',
    summary: 'Day-to-day running of several brands under one roof.',
    detail: 'From customer service to marketing and logistics, we run and improve every part of our own platforms.',
  },
];

/** Every indexable address the previous site served. New pages stay out until launch. */
export const sitemapPaths = [
  '/', '/about', '/contact', '/services', '/brands', '/privacy-policy', '/terms-and-condition',
  ...brands.flatMap((b) => (b.page ? [`/brands/${b.page.slug}`] : [])),
  ...services.map((s) => `/services/${s.slug}`),
];
