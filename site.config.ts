import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Johade Photography",
  tagline: "Portrait, lifestyle and event photography and videography in Toronto and across the GTA.",
  category: "Portrait and event photography",
  schemaType: "LocalBusiness",
  area: "Toronto, ON",
  siteUrl: "https://johade-photography-ca.vercel.app",

  theme: {
    preset: "floral-elegant",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Photographer and videographer in Toronto",
    headline: "Portraits, milestone birthdays and events",
    subhead: "Johade Photography captures portraits, lifestyle shoots, birthday and milestone celebrations, and pageants and galas in Toronto and across the GTA, with event videography and highlight films. DM to book.",
    primaryCta: { label: "DM to book", href: "https://ig.me/m/johadephotography" },
    images: [
      { src: "/images/post-4.jpg", alt: "A studio portrait of a smiling woman in a pink lace outfit and gele by Johade Photography", width: 1440, height: 1922 },
      { src: "/images/post-11.jpg", alt: "A studio portrait of a woman in a lime green dress by Johade Photography", width: 1440, height: 1919 },
      { src: "/images/post-24.jpg", alt: "The celebrant with a blue and gold 40th birthday cake by Johade Photography", width: 1440, height: 1921 },
    ],
    secondaryCta: { label: "See the portfolio", href: "#gallery" },
  },

  highlights: [
    "Portrait sessions, solo and couples",
    "Birthday and milestone celebration photography",
    "Event videography and highlight films",
    "Pageant and gala coverage",
    "Family and grandparent birthday shoots",
  ],

  about: {
    title: "Welcome to Johade Photography",
    body: [
      "Johade Photography is a Toronto photographer and videographer for portraits, lifestyle and events, capturing all the magic moments of your special day.",
      "Recent work includes studio and lifestyle portraits, couples portraits, a 40th birthday celebration in Oshawa, Miss Industrious Canada 2026, and family and grandparent birthday shoots. DM to book.",
    ],
    image: { src: "/images/post-13.jpg", alt: "A couple portrait of a man in blue and a woman in a green dress by Johade Photography", width: 1440, height: 1922 },
  },

  menu: {
    label: "Services",
    title: "Photography and video",
    variant: "list",
    showPrices: false,
    priceNote: "DM to book. Prices were not listed.",
    groups: [
      {
        title: "Sessions and events",
        items: [
          { name: "Portrait sessions", description: "Solo and couples portraits." },
          { name: "Birthday and milestone celebrations", description: "Birthday and milestone celebration photography, including a 40th in Oshawa." },
          { name: "Event videography and highlight films", description: "Video coverage and highlight films for events." },
          { name: "Pageants and galas", description: "Pageant and gala coverage, including Miss Industrious Canada 2026." },
          { name: "Family and grandparent birthday shoots", description: "Family and grandparent birthday shoots." },
        ],
      },
    ],
    footnote: "Toronto, with events across the GTA. DM to book.",
  },

  gallery: {
    title: "Recent work",
    items: [
      { src: "/images/post-4.jpg", width: 1440, height: 1922, alt: "A studio portrait of a smiling woman in a pink lace outfit and gele by Johade Photography", caption: "Studio portrait", href: "https://www.instagram.com/p/Dgqkp7Ekd6a/" },
      { src: "/images/post-1.jpg", width: 1440, height: 1920, alt: "A woman in a pink lace outfit dancing in a studio by Johade Photography", caption: "Dancing portrait", href: "https://www.instagram.com/p/Dgqkp7Ekd6a/" },
      { src: "/images/post-11.jpg", width: 1440, height: 1919, alt: "A studio portrait of a woman in a lime green dress by Johade Photography", caption: "Portrait in lime green", href: "https://www.instagram.com/p/DgGdXlPD4D4/" },
      { src: "/images/post-13.jpg", width: 1440, height: 1922, alt: "A couple portrait of a man in blue and a woman in a green dress by Johade Photography", caption: "Couples portrait", href: "https://www.instagram.com/p/DgGGyqbD3G7/" },
      { src: "/images/post-16.jpg", width: 1440, height: 1842, alt: "A portrait of a woman seated among blue paintings by Johade Photography", caption: "Lifestyle portrait", href: "https://www.instagram.com/p/Df76h6dj9S-/" },
      { src: "/images/post-24.jpg", width: 1440, height: 1921, alt: "The celebrant with a blue and gold 40th birthday cake by Johade Photography", caption: "40th birthday celebration", href: "https://www.instagram.com/p/Dfu6mH3IKCB/" },
      { src: "/images/post-21.jpg", width: 1440, height: 959, alt: "Guests gathered at a 40th birthday celebration by Johade Photography", caption: "Birthday guests", href: "https://www.instagram.com/p/Dfvkf8hDh0Z/" },
      { src: "/images/post-30.jpg", width: 1440, height: 980, alt: "Beauty queens in gowns at Miss Industrious Canada 2026 by Johade Photography", caption: "Miss Industrious Canada 2026", href: "https://www.instagram.com/p/Dfk3cHIj-88/" },
      { src: "/images/post-32.jpg", width: 1440, height: 1920, alt: "A beauty queen in a red gown at a pageant by Johade Photography", caption: "Pageant portrait", href: "https://www.instagram.com/p/Dfk3cHIj-88/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "johadephotography",
    embeds: ["https://www.instagram.com/p/Dgqkp7Ekd6a/", "https://www.instagram.com/p/DgGdXlPD4D4/", "https://www.instagram.com/p/Dfu6mH3IKCB/"],
  },

  order: {
    label: "How to book",
    title: "Book a session or event",
    intro: "DM to book a portrait session, birthday or event coverage. Tell us the date, the type of shoot and the location.",
    headerCtaLabel: "DM to book",
    dmMessage: "Hi Johade Photography! I would like to book a shoot.\nDate:\nType of shoot or event:\nLocation:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/johadephotography" },
      { label: "Portfolio on Behance", href: "https://www.behance.net/johadephotography" },
    ],
    note: "Toronto, with events across the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "DM to book, with your date, the type of shoot or event, and the location." },
    { q: "What do you photograph?", a: "Portraits, lifestyle shoots, birthday and milestone celebrations, family shoots, and pageants and galas." },
    { q: "Do you offer video?", a: "Yes. Event videography and highlight films." },
    { q: "Where do you work?", a: "Toronto, with events across the GTA, for example Oshawa." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/johadephotography/" },
      { label: "Behance", href: "https://www.behance.net/johadephotography" },
    ],
  },

  seo: {
    title: "Johade Photography | Portrait and event photographer in Toronto",
    description: "Portrait, lifestyle and event photography and videography in Toronto and across the GTA. Birthdays, milestone celebrations, pageants and galas. DM to book.",
    keywords: ["Johade Photography", "Toronto photographer", "portrait photography Toronto", "event photographer GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
