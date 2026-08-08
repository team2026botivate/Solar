export interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
}

export const DEFAULT_SEO = {
  title: 'Chhattisgarh Solar Business Welfare Association',
  description: 'Chhattisgarh Solar Business Welfare Association is the leading clean energy corporate alliance advancing solar power, energy storage, and national grid decarbonization through advocacy and research.',
  siteName: 'Chhattisgarh Solar Business Welfare Association',
  domain: 'https://chhattisgarhsolar.org',
  defaultOgImage: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80'
};

export const generateOrganizationSchema = () => {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: 'Chhattisgarh Solar Business Welfare Association',
    url: 'https://chhattisgarhsolar.org',
    logo: 'https://chhattisgarhsolar.org/logo.png',
    description: DEFAULT_SEO.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1200 Pennsylvania Ave NW, Suite 800',
      addressLocality: 'Washington',
      addressRegion: 'DC',
      postalCode: '20004',
      addressCountry: 'US'
    },
    sameAs: [
      'https://twitter.com/Chhattisgarh Solar Business Welfare Association',
      'https://linkedin.com/company/Chhattisgarh Solar Business Welfare Association',
      'https://youtube.com/Chhattisgarh Solar Business Welfare Association'
    ]
  });
};
