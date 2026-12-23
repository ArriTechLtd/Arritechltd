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
  url: string;
  tagline: string;
  summary: string;
  /** Set only for brands that already had a page on the previous site. */
  page?: { slug: string; title: string; description: string; detail: string; features: string[] };
}

export const brands: Brand[] = [
  {
    name: 'Urban Gaffa',
    url: 'https://www.urbangaffa.com',
    tagline: 'Trades marketplace',
    summary: 'A UK marketplace where homeowners find and hire local trades professionals, from plumbers and electricians to builders and decorators.',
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
    url: 'https://www.ifixxer.com',
    tagline: 'Home services app',
    summary: 'A mobile-first platform for booking everyday home services, such as appliance repair, handyman jobs and cleaning.',
    page: {
      slug: 'ifixxer',
      title: 'iFixxer | Brand Info | Arri Tech Ltd',
      description: 'iFixxer lets you find, book and pay for home services in one app, with transparent pricing and simple scheduling.',
      detail: 'Find, book and pay for home services in one place, with transparent pricing and simple scheduling.',
      features: ['App-based booking', 'Everyday home services', 'Transparent pricing and easy scheduling'],
    },
  },
  {
    name: 'Vroomi',
    url: 'https://vroomi.co.uk',
    tagline: 'Driving lessons app',
    summary: 'An app that connects UK learner drivers with approved instructors and driving schools to book lessons and track progress.',
  },
];

export const services = [
  {
    slug: 'platform-development',
    name: 'Platform Development',
    summary: 'Scalable web and mobile platforms, built from the ground up.',
    detail: 'From marketplaces like Urban Gaffa to service apps like iFixxer, we develop full-stack digital platforms around real-world needs.',
  },
  {
    slug: 'ecommerce-solutions',
    name: 'E-commerce Solutions',
    summary: 'Online stores such as Pure Lavish, from inventory to checkout.',
    detail: 'We build and run online stores like Pure Lavish, covering everything from inventory to checkout.',
  },
  {
    slug: 'ux-ui-brand-identity',
    name: 'UX/UI & Brand Identity',
    summary: 'Clear interfaces and consistent visual identities on every device.',
    detail: 'Our in-house design team creates user interfaces and visual identities that stay consistent across devices.',
  },
  {
    slug: 'app-service-booking',
    name: 'App-Based Service & Booking Systems',
    summary: 'Booking systems that let people find, schedule and pay for services.',
    detail: 'iFixxer is an example of this work: customers find, schedule and pay for home services from their phone.',
  },
  {
    slug: 'business-operations-management',
    name: 'Business Operations & Platform Management',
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
