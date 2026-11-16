import { n as useQuery, m as useInView, o as useScrollGoal, j as jsxRuntimeExports, S as SectionLayout, Y as YouTubeFacade, B as Button, p as Send, q as reachGoal } from "../entry-server.js";
import { S as Skeleton, C as Carousel, a as CarouselContent, b as CarouselItem, c as CarouselPrevious, d as CarouselNext } from "./skeleton-Dj5ZBT_t.js";
import "stream";
import "util";
import "node:process";
import "node:path";
import "node:url";
import "./arrow-right-DBvyVmHH.js";
const PLAYLIST_ID = "PL9BMoniwHU3XenPtXq4CIacZtkdOiRrPS";
const FALLBACK_VIDEOS = [
  { id: "DcvevQfdzuk", title: "Больше энергии и меньше страхов: отзыв после 5 сессий", publishedAt: "2024-01-15" },
  { id: "sPSjF2ugfj8", title: "После денежной диагностики у меня всё встало на свои места", publishedAt: "2024-01-14" },
  { id: "C9qqN-Dzg1s", title: "Больше не зависима от еды: результаты за 4 месяца", publishedAt: "2024-01-13" },
  { id: "CrQ90dJOwOo", title: "Я снова поверила в себя: отзыв о программе Женская Природа", publishedAt: "2024-01-12" },
  { id: "Ev-hcMOYzfY", title: "«Целевой образ жизни» на практике: отзыв Андрея", publishedAt: "2024-01-11" },
  { id: "vjkE6yMpZfU", title: "От -10 кг до новых отношений с собой", publishedAt: "2024-01-10" },
  { id: "ZEcn178Vhh4", title: "Отзыв Арины на диагностику РПП", publishedAt: "2024-01-09" },
  { id: "8i2BYwlJkTk", title: "Отзыв на снятие денежных блоков от Константина", publishedAt: "2024-01-08" },
  { id: "HFoK93ejgLI", title: "Денежная диагностика. Отзыв от Ангелины", publishedAt: "2024-01-07" },
  { id: "z-8NIEQR2eE", title: "Публичность, отношения, уверенность. Отзыв Кристины", publishedAt: "2024-01-06" },
  { id: "59t8efQjA2g", title: "С тобой поговоришь и спокойно становится", publishedAt: "2024-01-05" },
  { id: "Lw90r6Zr3eI", title: "Вернула ответственность. Отзыв Ангелины Рижак", publishedAt: "2024-01-04" },
  { id: "zaV_2xAiOvI", title: "Убрал страх подходов и встретил девушку", publishedAt: "2024-01-03" },
  { id: "CTu7Z-oElT0", title: "Страх осуждения и отвержения. Отзыв после одной консультации", publishedAt: "2024-01-02" },
  { id: "vK_NP9NbDPQ", title: "Страх ошибки. Отзыв через месяц после консультации", publishedAt: "2024-01-01" }
];
async function fetchPlaylist(apiKey) {
  const allVideos = [];
  let pageToken = "";
  do {
    const url = new URL("https://www.googleapis.com/youtube/v3/playlistItems");
    url.searchParams.set("part", "snippet");
    url.searchParams.set("playlistId", PLAYLIST_ID);
    url.searchParams.set("maxResults", "50");
    url.searchParams.set("key", apiKey);
    if (pageToken) url.searchParams.set("pageToken", pageToken);
    const res = await fetch(url.toString());
    if (!res.ok) throw new Error(`YouTube API ${res.status}`);
    const data = await res.json();
    for (const item of data.items || []) {
      const snippet = item.snippet;
      if (snippet?.resourceId?.videoId) {
        allVideos.push({
          id: snippet.resourceId.videoId,
          title: snippet.title,
          publishedAt: snippet.publishedAt
        });
      }
    }
    pageToken = data.nextPageToken || "";
  } while (pageToken);
  allVideos.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  return allVideos;
}
const API_KEY = "AIzaSyADmp4RhpTeko97eaUFXPly2-dxONHg50o";
function useYouTubePlaylist() {
  const { data: videos = [], isLoading } = useQuery({
    queryKey: ["youtube", "playlist", PLAYLIST_ID],
    queryFn: () => fetchPlaylist(API_KEY),
    staleTime: 24 * 60 * 60 * 1e3,
    // 24 hours
    gcTime: 7 * 24 * 60 * 60 * 1e3,
    // keep in cache for 7 days
    retry: 1
  });
  const resolvedVideos = videos;
  return {
    videos: resolvedVideos.length > 0 ? resolvedVideos : FALLBACK_VIDEOS,
    loading: isLoading
  };
}
function ReviewsSection() {
  const { ref, isInView } = useInView();
  useScrollGoal("reviews", ref);
  const { videos, loading } = useYouTubePlaylist();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLayout, { id: "reviews", className: "bg-secondary/30", container: "wide", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "h2",
      {
        className: `font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-8 transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
        children: "Отзывы"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `transition-all duration-700 delay-200 ${isInView ? "opacity-100" : "opacity-0"}`,
        children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-video rounded-xl" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Carousel, { opts: { align: "start", loop: true, dragFree: true }, className: "w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CarouselContent, { children: videos.map((video) => /* @__PURE__ */ jsxRuntimeExports.jsx(CarouselItem, { className: "basis-full sm:basis-1/2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeFacade, { videoId: video.id, title: video.title, className: "bg-background border border-border shadow-sm" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground line-clamp-2", children: video.title })
          ] }) }, video.id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CarouselPrevious, { className: "-left-4 md:-left-12" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CarouselNext, { className: "-right-4 md:-right-12" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `mt-8 text-center transition-all duration-700 delay-300 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "lg", className: "group", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "https://t.me/shumkinreviews", target: "_blank", rel: "noopener noreferrer", onClick: () => reachGoal("click_reviews_telegram"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4 group-hover:scale-110 transition-transform" }),
          "Telegram канал с отзывами"
        ] }) })
      }
    )
  ] }) });
}
export {
  ReviewsSection
};
