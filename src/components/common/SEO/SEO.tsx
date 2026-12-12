import Head from "next/head";

import metaTag from "@/config/metaConfig";
import structuredData from "@/config/structuredData";

const SEO = () => {
  const siteUrl = `${metaTag.url}/`;

  const imageUrl = `${metaTag.url}${metaTag.image.path}`;

  // Escape HTML-sensitive characters in serialized JSON-LD.
  const jsonLd = JSON.stringify(structuredData).replace(
    /</g,
    "\\u003c",
  );

  return (
    <Head>
      {/* Primary metadata */}
      <title>{metaTag.title}</title>

      <meta
        name="description"
        content={metaTag.description}
      />

      <meta
        name="viewport"
        content="width=device-width, initial-scale=1"
      />

      <meta
        name="theme-color"
        content={metaTag.themeColor}
      />

      <link rel="canonical" href={siteUrl} />

      {/* Browser icons */}
      <link
        rel="icon"
        type="image/svg+xml"
        href="/favicon.svg"
      />

      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/icon-32.png"
      />

      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/icon-16.png"
      />

      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/icon-180.png"
      />

      {/* Open Graph */}
      <meta
        property="og:type"
        content={metaTag.type}
      />

      <meta
        property="og:locale"
        content={metaTag.locale}
      />

      <meta
        property="og:site_name"
        content={metaTag.name}
      />

      <meta
        property="og:title"
        content={metaTag.title}
      />

      <meta
        property="og:description"
        content={metaTag.description}
      />

      <meta
        property="og:url"
        content={siteUrl}
      />

      <meta
        property="og:image"
        content={imageUrl}
      />

      <meta
        property="og:image:type"
        content="image/png"
      />

      <meta
        property="og:image:width"
        content={String(metaTag.image.width)}
      />

      <meta
        property="og:image:height"
        content={String(metaTag.image.height)}
      />

      <meta
        property="og:image:alt"
        content={metaTag.image.alt}
      />

      {/* Twitter / X sharing cards */}
      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={metaTag.title}
      />

      <meta
        name="twitter:description"
        content={metaTag.description}
      />

      <meta
        name="twitter:image"
        content={imageUrl}
      />

      <meta
        name="twitter:image:alt"
        content={metaTag.image.alt}
      />

      {/* Structured data */}
      <script
        key="portfolio-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd,
        }}
      />
    </Head>
  );
};

export default SEO;
