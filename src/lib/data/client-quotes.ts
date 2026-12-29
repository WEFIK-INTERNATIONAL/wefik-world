/**
 * Words from clients of the WEFIK agency, as published on www.wefik.in, each
 * linked to the project it is about. They describe agency work, not the
 * products sold here, so never show them as product reviews or ratings.
 */
export interface ClientQuote {
  name: string;
  role: string;
  quote: string;
  photo: string;
  project: { name: string; href: string };
}

export const CLIENT_QUOTES: ClientQuote[] = [
  {
    name: 'Souvik Deb',
    role: 'Founder, Niva Homoeo',
    quote:
      'Wefik gave Niva Homeo a website that actually feels like us — clean, warm, trustworthy. Orders picked up within weeks. Genuinely happy with the outcome!',
    photo: '/images/clients/souvik-deb.webp',
    project: { name: 'Niva Homoeo', href: 'https://www.wefik.in/works/niva-homoeo' },
  },
  {
    name: 'Alun Rafique',
    role: 'CEO, Market Dojo',
    quote:
      'Solid execution, responsive team, no drama. Wefik handled the complexity of our platform well. Would confidently work with them again on future builds.',
    photo: '/images/clients/alun-rafique.webp',
    project: { name: 'Market Dojo', href: 'https://www.wefik.in/works/market-dojo' },
  },
  {
    name: 'R. Jayabalan',
    role: 'Founder, R. Jayabalan legal services',
    quote:
      'Professional team. They understood the gravity a law firm’s website must carry. The result is dignified, precise, and client-ready. Highly recommend Wefik.',
    photo: '/images/clients/r-jayabalan.webp',
    project: { name: 'R. Jayabalan', href: 'https://www.wefik.in/works/r-jayabalan-legal-services' },
  },
  {
    name: 'Sourish Mitra',
    role: 'ADSOC 6.0',
    quote:
      'Honestly wasn’t sure what to expect, but Wefik delivered way beyond our brief. Site looks sharp, loads fast, and our members love it. Great work overall!',
    photo: '/images/clients/sourish-mitra.webp',
    project: { name: 'ADSOC 6.0', href: 'https://www.wefik.in/works/adsoc' },
  },
  {
    name: 'Supratik Sahis',
    role: 'Photographer, StoryFinder',
    quote:
      'Building StoryFinder needed someone who got the vision. Wefik did. Clean UI, smooth UX — it feels alive. Proud of what we shipped together. Respect!',
    photo: '/images/clients/supratik-sahis.webp',
    project: { name: 'StoryFinder', href: 'https://www.wefik.in/works/storyfinder' },
  },
];
