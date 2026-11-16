import { useQuery } from '@tanstack/react-query';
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
  const { data: pages = [], isLoading, error } = useQuery({
    queryKey: ['wordpress', 'pages'],
    queryFn: fetchPages,
    staleTime: 15 * 60 * 1000,
  });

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
    infoPage,
    shopPage,
    successPage,
    coursePages,
    isLoading,
    error: error ? 'Не удалось загрузить контент' : null,
  };
}
