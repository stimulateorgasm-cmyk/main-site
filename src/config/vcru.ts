// VC.ru API configuration
export const VCRU_CONFIG = {
  apiBase: 'https://api.vc.ru/v2.8',
  authorId: '1200394', // ID автора Антона Шумкина
  articlesLimit: 8,    // Количество статей для отображения
};

export interface VcRuArticle {
  id: number;
  title: string;
  date: number;
  url: string;
  coverUrl?: string;
}

// Fallback статьи на случай если API недоступен
export const FALLBACK_ARTICLES: VcRuArticle[] = [
  { 
    id: 1, 
    title: 'Вы были эти 8 лет у психолога — а есть ли результат?', 
    date: Date.now(),
    url: 'https://vc.ru/u/1200394-anton-shumkin/672604-vy-byli-eti-8-let-u-psihologa-a-est-li-rezultat',
  },
  { 
    id: 2, 
    title: 'Как перестать бояться и начать действовать', 
    date: Date.now(),
    url: 'https://vc.ru/u/1200394-anton-shumkin',
  },
];
