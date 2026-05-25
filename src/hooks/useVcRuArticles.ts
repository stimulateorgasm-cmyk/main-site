import { useState, useEffect } from 'react';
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

export function useVcRuArticles(): UseVcRuArticlesResult {
  const [articles, setArticles] = useState<VcRuArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchArticles() {
      try {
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
          setArticles(FALLBACK_ARTICLES);
          return;
        }
        
        const formattedArticles: VcRuArticle[] = items
          .map((item: any) => ({
            id: item.data.id,
            title: item.data.title,
            date: item.data.date,
            url: `https://vc.ru/${item.data.id}`,
            coverUrl: extractCoverUrl(item.data),
          }));
        
        setArticles(formattedArticles);
      } catch (err) {
        console.error('Error fetching VC.ru articles:', err);
        setError('Не удалось загрузить статьи');
        setArticles(FALLBACK_ARTICLES);
      } finally {
        setIsLoading(false);
      }
    }

    fetchArticles();
  }, []);

  return { articles, isLoading, error };
}
