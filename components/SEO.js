import Head from "next/head";

// The live address. Canonical links, share images and the sitemap depend on it.
export const SITE_URL = "https://www.corneliusowans.com";
export const PERSON_ID = `${SITE_URL}/#person`;

const DEFAULT_META = {
  title: "Cornelius Owusu-Ansah — Software Engineer & Founder",
  description:
    "Software engineer based in Accra, Ghana, and founder of Gaderin, a marketplace for discovering and booking experiences.",
  keywords:
    "Cornelius Owusu-Ansah, software engineer, product builder, founder, Gaderin, full stack developer, React, Next.js, Node.js, Accra Ghana, web development, engineering",
  siteUrl: SITE_URL,
  defaultImage: "/og.png",
  twitterHandle: "@thecornisians",
};

export default function SEO({
  title,
  description,
  keywords,
  canonical,
  ogImage,
  ogType = "website",
  publishedTime,
  structuredData,
  extraData = [],
}) {
  const metaTitle = title
    ? title.includes("Cornelius")
      ? title
      : `${title} | Cornelius Owusu-Ansah`
    : DEFAULT_META.title;

  const metaDesc = description || DEFAULT_META.description;
  const metaKeywords = keywords || DEFAULT_META.keywords;
  const canonicalUrl = canonical
    ? `${DEFAULT_META.siteUrl}${canonical}`
    : DEFAULT_META.siteUrl;
  const metaImage = ogImage
    ? ogImage.startsWith("http")
      ? ogImage
      : `${DEFAULT_META.siteUrl}${ogImage}`
    : `${DEFAULT_META.siteUrl}${DEFAULT_META.defaultImage}`;

  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Cornelius Owusu-Ansah",
        url: DEFAULT_META.siteUrl,
        image: `${DEFAULT_META.siteUrl}/portfolio-headshot.jpg`,
        jobTitle: "Software Engineer & Founder",
        homeLocation: { "@type": "Place", name: "Accra, Ghana" },
        worksFor: {
          "@type": "Organization",
          name: "Gaderin",
          url: "https://www.thegaderin.com",
        },
        sameAs: [
          "https://github.com/thecornisians",
          "https://twitter.com/thecornisians",
          "https://www.linkedin.com/in/corneliusoa/",
          "https://cowans.substack.com",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${DEFAULT_META.siteUrl}/#website`,
        url: DEFAULT_META.siteUrl,
        name: "Cornelius Owusu-Ansah",
        description: DEFAULT_META.description,
        publisher: {
          "@id": PERSON_ID,
        },
      },
      ...extraData,
    ],
  };

  const jsonLdData = structuredData || defaultStructuredData;

  return (
    <Head>
      {/* Primary Meta Tags */}
      <title>{metaTitle}</title>
      <meta name="title" content={metaTitle} />
      <meta name="description" content={metaDesc} />
      <meta name="keywords" content={metaKeywords} />
      <meta name="author" content="Cornelius Owusu-Ansah" />
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook / LinkedIn */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content="Cornelius Owusu-Ansah" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:image" content={metaImage} />
      {!ogImage && (
        <>
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
        </>
      )}
      <meta property="og:image:alt" content={metaTitle} />
      <meta property="og:locale" content="en_US" />

      {/* Article specific Open Graph */}
      {publishedTime && (
        <>
          <meta property="article:published_time" content={publishedTime} />
          <meta property="article:author" content="Cornelius Owusu-Ansah" />
        </>
      )}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={DEFAULT_META.twitterHandle} />
      <meta name="twitter:creator" content={DEFAULT_META.twitterHandle} />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={metaImage} />
      <meta name="twitter:image:alt" content={metaTitle} />

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />
    </Head>
  );
}
