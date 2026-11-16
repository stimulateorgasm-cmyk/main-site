import { useQuery } from '@tanstack/react-query';

export interface YouTubeVideo {
  id: string;
  title: string;
  publishedAt: string;
}

const PLAYLIST_ID = 'PL9BMoniwHU3XenPtXq4CIacZtkdOiRrPS';

const FALLBACK_VIDEOS: YouTubeVideo[] = [
  { id: 'DcvevQfdzuk', title: 'Больше энергии и меньше страхов: отзыв после 5 сессий', publishedAt: '2024-01-15' },
  { id: 'sPSjF2ugfj8', title: 'После денежной диагностики у меня всё встало на свои места', publishedAt: '2024-01-14' },
  { id: 'C9qqN-Dzg1s', title: 'Больше не зависима от еды: результаты за 4 месяца', publishedAt: '2024-01-13' },
  { id: 'CrQ90dJOwOo', title: 'Я снова поверила в себя: отзыв о программе Женская Природа', publishedAt: '2024-01-12' },
  { id: 'Ev-hcMOYzfY', title: '«Целевой образ жизни» на практике: отзыв Андрея', publishedAt: '2024-01-11' },
  { id: 'vjkE6yMpZfU', title: 'От -10 кг до новых отношений с собой', publishedAt: '2024-01-10' },
  { id: 'ZEcn178Vhh4', title: 'Отзыв Арины на диагностику РПП', publishedAt: '2024-01-09' },
  { id: '8i2BYwlJkTk', title: 'Отзыв на снятие денежных блоков от Константина', publishedAt: '2024-01-08' },
  { id: 'HFoK93ejgLI', title: 'Денежная диагностика. Отзыв от Ангелины', publishedAt: '2024-01-07' },
  { id: 'z-8NIEQR2eE', title: 'Публичность, отношения, уверенность. Отзыв Кристины', publishedAt: '2024-01-06' },
  { id: '59t8efQjA2g', title: 'С тобой поговоришь и спокойно становится', publishedAt: '2024-01-05' },
  { id: 'Lw90r6Zr3eI', title: 'Вернула ответственность. Отзыв Ангелины Рижак', publishedAt: '2024-01-04' },
  { id: 'zaV_2xAiOvI', title: 'Убрал страх подходов и встретил девушку', publishedAt: '2024-01-03' },
  { id: 'CTu7Z-oElT0', title: 'Страх осуждения и отвержения. Отзыв после одной консультации', publishedAt: '2024-01-02' },
  { id: 'vK_NP9NbDPQ', title: 'Страх ошибки. Отзыв через месяц после консультации', publishedAt: '2024-01-01' },
];

async function fetchPlaylist(apiKey: string): Promise<YouTubeVideo[]> {
  const allVideos: YouTubeVideo[] = [];
  let pageToken = '';

  do {
    const url = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
    url.searchParams.set('part', 'snippet');
    url.searchParams.set('playlistId', PLAYLIST_ID);
    url.searchParams.set('maxResults', '50');
    url.searchParams.set('key', apiKey);
    if (pageToken) url.searchParams.set('pageToken', pageToken);

    const res = await fetch(url.toString());
    if (!res.ok) throw new Error(`YouTube API ${res.status}`);
    const data = await res.json();

    for (const item of data.items || []) {
      const snippet = item.snippet;
      if (snippet?.resourceId?.videoId) {
        allVideos.push({
          id: snippet.resourceId.videoId,
          title: snippet.title,
          publishedAt: snippet.publishedAt,
        });
      }
    }

    pageToken = data.nextPageToken || '';
  } while (pageToken);

  // Sort newest first
  allVideos.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  return allVideos;
}

const API_KEY = 'AIzaSyADmp4RhpTeko97eaUFXPly2-dxONHg50o';

export function useYouTubePlaylist() {
  const { data: videos = [], isLoading } = useQuery({
    queryKey: ['youtube', 'playlist', PLAYLIST_ID],
    queryFn: () => fetchPlaylist(API_KEY),
    staleTime: 24 * 60 * 60 * 1000, // 24 hours
    gcTime: 7 * 24 * 60 * 60 * 1000, // keep in cache for 7 days
    retry: 1,
  });

  // If fetch fails or no API key, fallback
  const resolvedVideos = API_KEY ? videos : FALLBACK_VIDEOS;

  return {
    videos: resolvedVideos.length > 0 ? resolvedVideos : FALLBACK_VIDEOS,
    loading: isLoading,
  };
}
