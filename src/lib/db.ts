// Site settings. Everything the pages say about contact details comes from here, nowhere else.
// Do not put secrets in this file: it is rendered into public pages.
export const settings = {
  name: 'Eject Solutions',
  tagline: 'You Reveal, We Resolve.',
  siteUrl: 'https://ejectsolutions.com',
  /** WhatsApp number, digits only with country code, used for wa.me links. */
  whatsapp: '919550194749',
  phoneDisplay: '+91 95501 94749',
  phoneTel: '+919550194749',
  email: 'info@ejectsolutions.com',
  address: {
    street: 'Flat 301, Plot 40C, Addagutta Society, Kukatpally',
    locality: 'Hyderabad',
    region: 'Telangana',
    postalCode: '500072',
    country: 'IN',
  },
  /** Only list social profiles that really exist. Empty on purpose: none are confirmed. */
  sameAs: [] as string[],
  /** Google Search Console verification token (content of the meta tag). Empty by default. */
  GOOGLE_SITE_VERIFICATION: process.env.GOOGLE_SITE_VERIFICATION ?? '',
  /** Optional analytics IDs; they only load after a visitor allows cookies. Empty by default. */
  gaId: process.env.GA_ID ?? '',
  pixelId: process.env.META_PIXEL_ID ?? '',
  /** Date used for sitemap lastmod on pages that are not articles (YYYY-MM-DD). */
  lastmod: '2026-12-06',
};

export const addressLine = `${settings.address.street}, ${settings.address.locality} ${settings.address.postalCode}`;
