export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  whatsappPrompt: string;
}

export interface PropertyListing {
  id: string;
  image: string;
  title: string;
  location: string;
  type: string;
  description: string;
  price?: string;
  availability?: string;
}

export const BUSINESS_INFO = {
  name: 'Johnget Luxury Homes',
  category: 'Real Estate Agency',
  address: 'No. 64 Ihumudumu Road, beside Redeemed Church, Ekpoma 310101, Edo State, Nigeria.',
  shortAddress: 'No. 64 Ihumudumu Road, Ekpoma, Edo State',
  phoneDisplay: '0903 279 1316',
  phoneHref: 'tel:+2349032791316',
  whatsappNumber: '2349032791316',
  whatsappBaseUrl: 'https://wa.me/2349032791316',
  googleRating: '5.0',
  googleReviewCount: 19,
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=No.+64+Ihumudumu+Road%2C+Ekpoma+310101%2C+Edo+State%2C+Nigeria',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=64%20Ihumudumu%20Road%2C%20Ekpoma%2C%20Edo%20State%2C%20Nigeria&t=&z=15&ie=UTF8&iwloc=&output=embed',
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Johnget Luxury Homes. I would like to make an enquiry about your real estate services. Please provide more information.';

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = (customMessage ?? DEFAULT_WHATSAPP_MESSAGE).trim();
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/Screenshot_2026-12-07_180428_3d81ebad.png',
  buyLandBuildWealth: '/src/assets/images/buy_land_build_wealth_1796663298940.jpg',
  heroLuxuryEstate: '/src/assets/images/hero_luxury_estate_1796663300014.jpg',
  aboutAdvisoryOffice: '/src/assets/images/about_advisory_office_1796663300323.jpg',
  developmentProject: '/src/assets/images/development_residential_project_1796663300314.jpg',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'land-property-sales',
    number: '01',
    title: 'Land and Property Sales',
    shortDescription:
      'Guidance for buyers and sellers seeking residential plots, commercial land, and built properties across Ekpoma and surrounding communities.',
    fullDescription:
      'We connect discerning buyers and property owners with suitable land and building opportunities, facilitating clear communication, site inspections, and structured transaction support.',
    whatsappPrompt:
      'Hello Johnget Luxury Homes. I would like to make an enquiry about Land and Property Sales. Please share current options and next steps.',
  },
  {
    id: 'property-management',
    number: '02',
    title: 'Property Management',
    shortDescription:
      'Dedicated oversight for residential and commercial properties, helping owners protect asset condition and maintain orderly tenancy.',
    fullDescription:
      'Our property management service assists landlords and property owners with tenant coordination, routine property oversight, and ongoing communication so your asset remains well cared for.',
    whatsappPrompt:
      'Hello Johnget Luxury Homes. I would like to enquire about your Property Management service for my property.',
  },
  {
    id: 'real-estate-appraisals',
    number: '03',
    title: 'Real Estate Appraisals',
    shortDescription:
      'Practical property value assessments to support informed buying, selling, and asset planning decisions.',
    fullDescription:
      'Before purchasing, selling, or reorganizing an asset, an objective property appraisal helps you understand current local market realities in clear, straightforward terms.',
    whatsappPrompt:
      'Hello Johnget Luxury Homes. I would like to request a Real Estate Appraisal. Please provide more information on how to proceed.',
  },
  {
    id: 'real-estate-development',
    number: '04',
    title: 'Real Estate Development',
    shortDescription:
      'Thoughtful planning and execution support for residential and mixed-use building projects tailored to local housing needs.',
    fullDescription:
      'From initial site planning to project delivery coordination, our real estate development service supports clients looking to turn raw land into functional, lasting spaces.',
    whatsappPrompt:
      'Hello Johnget Luxury Homes. I would like to discuss a Real Estate Development project with your team.',
  },
  {
    id: 'real-estate-investment',
    number: '05',
    title: 'Real Estate Investment',
    shortDescription:
      'Advisory support for individuals and families seeking long-term property and land acquisition opportunities.',
    fullDescription:
      'Land and property remain foundational long-term assets. Speak directly with our team to explore real estate opportunities aligned with your goals and timeline.',
    whatsappPrompt:
      'Hello Johnget Luxury Homes. I would like to enquire about Real Estate Investment opportunities. Please share how we can schedule a discussion.',
  },
];

/**
 * Confirmed listings array.
 * Intentionally empty until verified, confirmed property records are supplied.
 */
export const CONFIRMED_PROPERTIES: PropertyListing[] = [];
