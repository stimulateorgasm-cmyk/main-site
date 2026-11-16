import { useQuery } from '@tanstack/react-query';
import { VCRU_CONFIG, VcRuArticle, FALLBACK_ARTICLES } from '@/config/vcru';

interface UseVcRuArticlesResult {
  articles: VcRuArticle[];
  isLoading: boolean;
  error: string | null;
}

function extractCoverUrl(data: any): string | undefined {
  // 1) cover.thumbnailUrl (ready URL)
  if (data.cover?.thumbnailUrl) return data.cover.thumbnailUrl;

  // 2) cover with uuid
  const coverUuid = data.cover?.data?.uuid || data.cover?.uuid;
  if (coverUuid) return `https://leonardo.osnova.io/${coverUuid}/-/scale_crop/600x338/`;

  // 3) First media block in blocks[]
  const blocks = data.blocks;
  if (Array.isArray(blocks)) {
    for (const block of blocks) {
      if (block.type === 'media' || block.type === 'image') {
        const uuid = block.data?.items?.[0]?.image?.data?.uuid;
        if (uuid) return `https://leonardo.osnova.io/${uuid}/-/scale_crop/600x338/`;
        const url = block.data?.items?.[0]?.image?.data?.url;
        if (url) return url;
      }
    }
  }

  return undefined;
}

async function fetchArticles(): Promise<VcRuArticle[]> {
  const params = new URLSearchParams({
    subsitesIds: VCRU_CONFIG.authorId,
    sorting: 'new',
    markdown: 'false',
  });

  const response = await fetch(
    `${VCRU_CONFIG.apiBase}/timeline?${params}`
  );

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  const items = data.result?.items || [];

  if (items.length === 0) {
    return FALLBACK_ARTICLES;
  }

  return items
    .map((item: any) => ({
      id: item.data.id,
      title: item.data.title,
      date: item.data.date,
      url: `https://vc.ru/${item.data.id}`,
      coverUrl: extractCoverUrl(item.data),
    }));
}

export function useVcRuArticles(): UseVcRuArticlesResult {
  const { data: articles = [], isLoading, error } = useQuery({
    queryKey: ['vcru', 'articles'],
    queryFn: fetchArticles,
    staleTime: 30 * 60 * 1000,
    retry: 1,
  });

  return {
    articles,
    isLoading,
    error: error ? 'Не удалось загрузить статьи' : null,
  };
}
