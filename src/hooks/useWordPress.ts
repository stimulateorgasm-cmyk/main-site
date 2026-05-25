import { useState, useEffect } from 'react';
import { WPPage, fetchPages, findHomePage, findPageBySlug, WP_CONFIG } from '@/config/wordpress';

interface WordPressData {
  pages: WPPage[];
  homePage: WPPage | undefined;
  successPage: WPPage | undefined;
  infoPage: WPPage | undefined;
  shopPage: WPPage | undefined;
  coursePages: WPPage[];
  isLoading: boolean;
  error: string | null;
}

export function useWordPress(): WordPressData {
  const [pages, setPages] = useState<WPPage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPages() {
      try {
        const fetchedPages = await fetchPages();
        setPages(fetchedPages);
      } catch (err) {
        setError('Не удалось загрузить контент');
      } finally {
        setIsLoading(false);
      }
    }

    loadPages();
  }, []);

  const homePage = findHomePage(pages);
  const successPage = findPageBySlug(pages, WP_CONFIG.pages.success);
  const infoPage = findPageBySlug(pages, WP_CONFIG.pages.info);
  const shopPage = findPageBySlug(pages, WP_CONFIG.pages.shop);
  
  const coursePages = WP_CONFIG.courses
    .map(slug => findPageBySlug(pages, slug))
    .filter((page): page is WPPage => page !== undefined);

  return {
    pages,
    homePage,
    successPage,
    infoPage,
    shopPage,
    coursePages,
    isLoading,
    error,
  };
}
