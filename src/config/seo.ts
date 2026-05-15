export const SEO_CONFIG = {
  siteName: 'RAFKUW - Repair & Fix Kuwait',
  siteUrl: 'https://rafkuw.com.kw',
  description: 'Premium HVAC, building maintenance, compressor repair, and technical services for Kuwait. Trusted by government institutions.',
  twitterHandle: '@rafkuw',
  locale: 'en_US',
  alternateLocale: 'ar_KW',

  keywords: {
    en: [
      'HVAC company Kuwait',
      'AC repair Kuwait',
      'AC maintenance Kuwait',
      'compressor repair Kuwait',
      'chiller maintenance Kuwait',
      'building maintenance Kuwait',
      'emergency AC repair Kuwait',
      'industrial HVAC Kuwait',
      'cooling system maintenance',
      'HVAC cleaning Kuwait',
      'air conditioning repair',
      'technical services Kuwait',
    ],
    ar: [
      'صيانة تكييف الكويت',
      'تصليح تكييف الكويت',
      'صيانة ضواغط الكويت',
      'صيانة مباني الكويت',
      'تركيب تكييف الكويت',
      'صيانة مكيفات',
      'إصلاح طارئ تكييف',
      'خدمات فنية الكويت',
      'صيانة مبردات',
      'تنظيف مكيفات',
    ],
  },

  serviceAreas: [
    'Kuwait City',
    'Farwaniya',
    'Hawally',
    'Salmiya',
    'Mubarak Al Kabeer',
  ],

  schemaOrg: {
    type: 'LocalBusiness',
    name: 'RAFKUW - Repair & Fix',
    image: 'https://rafkuw.com.kw/logo.png',
    description: 'Premium HVAC and building maintenance services in Kuwait',
    address: {
      streetAddress: 'Kuwait',
      addressLocality: 'Kuwait',
      addressCountry: 'KW',
    },
    telephone: '+965 50561428',
    email: 'rafkuw23@gmail.com',
    url: 'https://rafkuw.com.kw',
    priceRange: '$$',
    areaServed: ['Kuwait City', 'Farwaniya', 'Hawally', 'Salmiya', 'Mubarak Al Kabeer'],
    serviceType: [
      'HVAC Maintenance',
      'Compressor Repair',
      'Building Maintenance',
      'Industrial Services',
    ],
  },

  localBusinessSchema: {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'RAFKUW - Repair & Fix',
    image: 'https://rafkuw.com.kw/logo.png',
    description: 'Premium HVAC and building maintenance services in Kuwait',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Kuwait',
      addressLocality: 'Kuwait',
      postalCode: '00000',
      addressCountry: 'KW',
    },
    telephone: '+965 50561428',
    email: 'rafkuw23@gmail.com',
    url: 'https://rafkuw.com.kw',
    priceRange: '$$',
    sameAs: [
      'https://instagram.com/rafkuw',
      'https://wa.me/965505614​28',
    ],
  },

  organizationSchema: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'RAFKUW - Repair & Fix',
    url: 'https://rafkuw.com.kw',
    logo: 'https://rafkuw.com.kw/logo.png',
    description: 'Premium HVAC and building maintenance services',
    image: 'https://rafkuw.com.kw/logo.png',
    sameAs: [
      'https://instagram.com/rafkuw',
      'https://wa.me/965505614​28',
    ],
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'KW',
      addressLocality: 'Kuwait',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Technical Support',
      telephone: '+965 50561428',
      email: 'rafkuw23@gmail.com',
    },
    founder: [
      { '@type': 'Person', name: 'Sayed Faraj' },
      { '@type': 'Person', name: 'Hisham Abdullah' },
    ],
  },
};

export const generateSEOMeta = (title: string, description: string, lang: 'en' | 'ar' = 'en') => {
  return {
    title: `${title} | RAFKUW - Repair & Fix Kuwait`,
    description,
    openGraph: {
      title: `${title} | RAFKUW`,
      description,
      url: `https://rafkuw.com.kw/${lang}`,
      type: 'website',
      images: [
        {
          url: 'https://rafkuw.com.kw/og-image.png',
          width: 1200,
          height: 630,
          alt: 'RAFKUW - Repair & Fix Kuwait',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | RAFKUW`,
      description,
      image: 'https://rafkuw.com.kw/og-image.png',
    },
  };
};
