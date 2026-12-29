import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const SITE_URL = 'https://landing-portfolio-page.vercel.app';

const PAGES: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'DevPortfolio Showcase - Zanardo DEV',
    description: 'A promotional landing page for an app developer featuring three distinct industry demos: Restaurant, Photographer, and Comic Store.',
  },
  '/privacy': {
    title: 'Privacy Policy - Zanardo DEV',
    description: 'How this portfolio site and its demos handle personal data.',
  },
  '/demo/restaurant': {
    title: 'Restaurant Demo - Zanardo DEV',
    description: 'Demo website for a restaurant, with featured dishes and table reservations.',
  },
  '/demo/restaurant/menu': {
    title: 'Restaurant Menu Demo - Zanardo DEV',
    description: 'Demo restaurant menu with dishes, prices and allergens.',
  },
  '/demo/photographer': {
    title: 'Photographer Portfolio Demo - Zanardo DEV',
    description: 'Demo portfolio website for a photographer, with gallery and contact form.',
  },
  '/demo/comic-store': {
    title: 'Comic Store Demo - Zanardo DEV',
    description: 'Demo e-commerce website for a comic store, with catalog, cart and checkout.',
  },
  '/demo/comic-store/cart': {
    title: 'Comic Store Cart Demo - Zanardo DEV',
    description: 'Cart and checkout of the comic store demo.',
  },
  '/demo/comic-store/search': {
    title: 'Comic Store Search Demo - Zanardo DEV',
    description: 'Search the catalog of the comic store demo.',
  },
};

function setAttribute(selector: string, attribute: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attribute, value);
}

/** Aggiorna titolo, descrizione, canonical e lingua a ogni cambio pagina. */
export default function PageMeta() {
  const { pathname } = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const isProduct = path.startsWith('/demo/comic-store/product/');
    const page = PAGES[path] ?? (isProduct
      ? { title: 'Comic Store Product Demo - Zanardo DEV', description: PAGES['/demo/comic-store'].description }
      : { title: 'Page not found - Zanardo DEV', description: 'This page does not exist.' });

    document.title = page.title;
    setAttribute('meta[name="description"]', 'content', page.description);
    setAttribute('meta[property="og:title"]', 'content', page.title);
    setAttribute('meta[property="og:description"]', 'content', page.description);
    setAttribute('meta[property="og:url"]', 'content', SITE_URL + path);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = SITE_URL + path;

    // Le demo sono solo in inglese
    document.documentElement.lang = path.startsWith('/demo/') ? 'en' : language;
  }, [pathname, language]);

  return null;
}
