import { useEffect } from 'react';

interface PageSEOProps {
  title: string;
  description: string;
}

export function usePageSEO({ title, description }: PageSEOProps) {
  useEffect(() => {
    document.title = title;

    const updateMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        const [attrName, attrVal] = attr.split('=');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    updateMeta('meta[name="description"]', 'name=description', description);
    updateMeta('meta[property="og:title"]', 'property=og:title', title);
    updateMeta('meta[property="og:description"]', 'property=og:description', description);
    updateMeta('meta[name="twitter:title"]', 'name=twitter:title', title);
    updateMeta('meta[name="twitter:description"]', 'name=twitter:description', description);

    if (typeof window !== 'undefined') {
      const canonicalHref = window.location.origin + window.location.pathname;
      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalHref);
    }
  }, [title, description]);
}
