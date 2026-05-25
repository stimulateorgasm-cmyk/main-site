import { useState, useEffect } from 'react';

export interface YouTubeVideo {
  id: string;
  title: string;
  publishedAt: string;
}

const PLAYLIST_ID = 'PL9BMoniwHU3XenPtXq4CIacZtkdOiRrPS';
const CACHE_KEY = 'yt_reviews_cache';
const CACHE_TTL = 30 * 24 * 60 * 60 * 1000; // 30 days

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

interface CacheData {
  videos: YouTubeVideo[];
  timestamp: number;
}

function getCached(): YouTubeVideo[] | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const data: CacheData = JSON.parse(raw);
    if (Date.now() - data.timestamp < CACHE_TTL) {
      return data.videos;
    }
    return null;
  } catch {
    return null;
  }
}

function setCache(videos: YouTubeVideo[]) {
  try {
    const data: CacheData = { videos, timestamp: Date.now() };
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // localStorage full or unavailable
  }
}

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

export function useYouTubePlaylist() {
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cached = getCached();
    if (cached) {
      setVideos(cached);
      setLoading(false);
      return;
    }

    const apiKey = 'AIzaSyADmp4RhpTeko97eaUFXPly2-dxONHg50o';
    if (!apiKey) {
      setVideos(FALLBACK_VIDEOS);
      setLoading(false);
      return;
    }

    fetchPlaylist(apiKey)
      .then((vids) => {
        setCache(vids);
        setVideos(vids);
      })
      .catch(() => {
        setVideos(FALLBACK_VIDEOS);
      })
      .finally(() => setLoading(false));
  }, []);

  return { videos, loading };
}
