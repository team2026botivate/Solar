import React from 'react';
import { Helmet } from 'react-helmet-async';
import { DEFAULT_SEO, generateOrganizationSchema } from '../../utils/seo';
import type { SEOProps } from '../../utils/seo';

export const SEOHead: React.FC<SEOProps> = ({
  title = DEFAULT_SEO.title,
  description = DEFAULT_SEO.description,
  canonical = DEFAULT_SEO.domain,
  ogType = 'website',
  ogImage = DEFAULT_SEO.defaultOgImage
}) => {
  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* OpenGraph / Facebook Tags */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={DEFAULT_SEO.siteName} />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured Data Schema */}
      <script type="application/ld+json">{generateOrganizationSchema()}</script>
    </Helmet>
  );
};
