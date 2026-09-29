import { useEffect } from 'react';

/**
 * Hook that sets Open Graph + Twitter meta tags dynamically for article pages.
 * Cleans up on unmount/route change.
 *
 * @param {Object} params
 * @param {string} params.url - Canonical URL
 * @param {string} params.title - OG title
 * @param {string} params.description - OG description
 * @param {string} params.image - OG image URL (1200×630)
 * @param {string} params.imageAlt - OG image alt text
 */
export function useOGMeta({ url, title, description, image, imageAlt }) {
  useEffect(() => {
    const tags = [
      { prop: 'og:url', content: url },
      { prop: 'og:type', content: 'article' },
      { prop: 'og:title', content: title },
      { prop: 'og:description', content: description },
      { prop: 'og:image', content: image },
      { prop: 'og:image:width', content: '1200' },
      { prop: 'og:image:height', content: '630' },
      { prop: 'og:image:alt', content: imageAlt },
      { prop: 'og:site_name', content: 'Digitális TudásTér' },
      { prop: 'og:locale', content: 'hu_HU' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
    ];

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    // Create/insert meta tags
    const created = [];
    tags.forEach(({ prop, name, content }) => {
      const attr = prop ? 'property' : 'name';
      const key = prop || name;
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
        created.push(el);
      }
      el.setAttribute('content', content);
    });

    return () => {
      // Remove only the tags we created (not pre-existing ones from index.html)
      created.forEach(el => el.remove());
    };
  }, [url, title, description, image, imageAlt]);
}