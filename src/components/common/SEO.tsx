import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  canonicalUrl?: string;
}

const DEFAULT_TITLE = "Æther & Essence - Ethiopian Luxury Perfumery";
const DEFAULT_DESCRIPTION = "Ethiopian aromatics distilled into contemporary perfumery. From the land of frankincense and myrrh — where scent is heritage, memory, and art.";
const DEFAULT_KEYWORDS = "Ethiopian perfume, frankincense, myrrh, niche fragrance, Ethiopian aromatics, luxury perfume, Horn of Africa";

export const SEO = ({
  title,
  description = DEFAULT_DESCRIPTION,
  keywords = DEFAULT_KEYWORDS,
  ogImage = "/favicon.svg",
  ogType = "website",
  canonicalUrl,
}: SEOProps) => {
  const fullTitle = title ? `${title} | Æther & Essence` : DEFAULT_TITLE;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      
      {/* Canonical URL */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
    </Helmet>
  );
};
