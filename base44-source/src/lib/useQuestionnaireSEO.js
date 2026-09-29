import { useEffect } from 'react';

/**
 * SEO metaadatok beállítása kérdőíves oldalakhoz.
 * Frissíti a document.title-t, meta description-t, canonical URL-t,
 * Open Graph és Twitter Card metaadatokat.
 */
export function useQuestionnaireSEO({ title, description, canonicalUrl, ogImage, ogImageAlt }) {
  useEffect(() => {
    // Title
    document.title = title;

    // Helper: set or create meta tag
    const setMeta = (selector, attr, attrValue, content) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // Meta description
    setMeta('meta[name="description"]', 'name', 'description', description);

    // Canonical URL
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Open Graph
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', 'hu_HU');
    if (ogImage) {
      setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
      setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', ogImageAlt || title);
    }

    // Twitter Card
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    if (ogImage) {
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);
    }

    // html lang
    document.documentElement.lang = 'hu';

    return () => {
      // Reset to defaults when leaving
      document.title = 'Digitális TudásTér – Weboldal, AI, Google és Canva képzések érthetően';
    };
  }, [title, description, canonicalUrl, ogImage, ogImageAlt]);
}