import { c as createLucideIcon, n as useQuery, m as useInView, A as ARTICLES, j as jsxRuntimeExports, Y as YouTubeFacade, p as Send, q as reachGoal, s as Youtube, t as articlePath } from "../entry-server.js";
import { B as Badge } from "./badge-CHNn8Ym9.js";
import { C as Carousel, a as CarouselContent, b as CarouselItem, c as CarouselPrevious, d as CarouselNext, S as Skeleton } from "./skeleton-Dj5ZBT_t.js";
import "stream";
import "util";
import "node:process";
import "node:path";
import "node:url";
import "./arrow-right-DBvyVmHH.js";
const FileText = createLucideIcon("FileText", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
]);
const VCRU_CONFIG = {
  apiBase: "https://api.vc.ru/v2.8",
  authorId: "1200394"
};
const FALLBACK_ARTICLES = [
  {
    id: 1,
    title: "Вы были эти 8 лет у психолога — а есть ли результат?",
    date: Date.now(),
    url: "https://vc.ru/u/1200394-anton-shumkin/672604-vy-byli-eti-8-let-u-psihologa-a-est-li-rezultat"
  },
  {
    id: 2,
    title: "Как перестать бояться и начать действовать",
    date: Date.now(),
    url: "https://vc.ru/u/1200394-anton-shumkin"
  }
];
function extractCoverUrl(data) {
  if (data.cover?.thumbnailUrl) return data.cover.thumbnailUrl;
  const coverUuid = data.cover?.data?.uuid || data.cover?.uuid;
  if (coverUuid) return `https://leonardo.osnova.io/${coverUuid}/-/scale_crop/600x338/`;
  const blocks = data.blocks;
  if (Array.isArray(blocks)) {
    for (const block of blocks) {
      if (block.type === "media" || block.type === "image") {
        const uuid = block.data?.items?.[0]?.image?.data?.uuid;
        if (uuid) return `https://leonardo.osnova.io/${uuid}/-/scale_crop/600x338/`;
        const url = block.data?.items?.[0]?.image?.data?.url;
        if (url) return url;
      }
    }
  }
  return void 0;
}
async function fetchArticles() {
  const params = new URLSearchParams({
    subsitesIds: VCRU_CONFIG.authorId,
    sorting: "new",
    markdown: "false"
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
  return items.map((item) => ({
    id: item.data.id,
    title: item.data.title,
    date: item.data.date,
    url: `https://vc.ru/${item.data.id}`,
    coverUrl: extractCoverUrl(item.data)
  }));
}
function useVcRuArticles() {
  const { data: articles = [], isLoading, error } = useQuery({
    queryKey: ["vcru", "articles"],
    queryFn: fetchArticles,
    staleTime: 30 * 60 * 1e3,
    retry: 1
  });
  return {
    articles,
    isLoading,
    error: error ? "Не удалось загрузить статьи" : null
  };
}
const videos = [
  {
    id: 1,
    embedId: "pLiu5E8fAvI",
    title: "Как работает подсознание: гипноз, провалы в памяти и страхи из детства"
  },
  {
    id: 2,
    embedId: "zaV_2xAiOvI",
    title: "Убрал страх подходов и встретил девушку, уже 1 год счастливых отношений"
  },
  {
    id: 3,
    embedId: "zcKztJ_J3eQ",
    title: "Страх публичных выступлений: Медитация-практика на обретение целостности"
  },
  {
    id: 4,
    embedId: "Ev-hcMOYzfY",
    title: '"Целевой образ жизни" на практике: отзыв Андрея о работе с Антоном'
  }
];
function ArticleSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background border border-border rounded-xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-video w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full mb-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4 mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" })
    ] })
  ] });
}
function BlogSection() {
  const { ref, isInView } = useInView();
  const { articles, isLoading } = useVcRuArticles();
  const siteArticles = ARTICLES.filter((a) => !a.draft);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "blog", className: "py-10 md:py-12 lg:py-16", ref, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-narrow", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `mb-12 transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4", children: "Блог" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg", children: "Просто о психологии, медитации, кейсы, жизнь" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `mb-12 transition-all duration-700 delay-100 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl font-semibold mb-6", children: "Видео: медитации, эфиры" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-6", children: videos.map((video) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video rounded-xl overflow-hidden mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeFacade, { videoId: video.embedId, title: video.title }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium text-sm line-clamp-2", children: video.title })
          ] }, video.id)) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `grid md:grid-cols-2 gap-6 mb-12 transition-all duration-700 delay-200 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background border border-border rounded-2xl p-6 md:p-8 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-lg md:text-xl font-semibold mb-6", children: "Мой блог в Telegram" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "https://t.me/stateofshumkin",
                target: "_blank",
                rel: "noopener noreferrer",
                onClick: () => reachGoal("click_blog_telegram"),
                className: "flex items-center justify-center gap-3 w-full bg-[#2AABEE] hover:bg-[#229ED9] text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-[1.02]",
                children: [
                  "Подписаться",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-5 h-5" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background border border-border rounded-2xl p-6 md:p-8 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-lg md:text-xl font-semibold mb-6", children: "Мой YouTube-канал" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "https://www.youtube.com/@stateofshumkin",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "flex items-center justify-center gap-3 w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-[1.02]",
                children: [
                  "Подписаться",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { className: "w-5 h-5" })
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `transition-all duration-700 delay-300 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl font-semibold mb-6", children: "Статьи на VC.ru" }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: Array.from({ length: 4 }).map((_, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleSkeleton, {}, index)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Carousel,
            {
              opts: {
                align: "start",
                loop: false
              },
              className: "w-full",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CarouselContent, { className: "-ml-4", children: articles.map((article) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CarouselItem,
                  {
                    className: "pl-4 basis-full sm:basis-1/2 lg:basis-1/4",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: article.url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "group bg-background border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-colors block h-full",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-muted overflow-hidden", children: article.coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "img",
                            {
                              src: article.coverUrl,
                              alt: article.title,
                              className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
                              loading: "lazy",
                              onError: (e) => {
                                e.target.style.display = "none";
                                e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5"><span class="text-4xl font-display font-bold text-primary/20">VC</span></div>';
                              }
                            }
                          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl font-display font-bold text-primary/20", children: "VC" }) }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "mb-3 text-xs", children: "VC.ru" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display font-semibold group-hover:text-primary transition-colors line-clamp-2", children: article.title })
                          ] })
                        ]
                      }
                    )
                  },
                  article.id
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CarouselPrevious, { className: "-left-4 md:-left-6" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CarouselNext, { className: "-right-4 md:-right-6" })
              ]
            }
          )
        ]
      }
    ),
    siteArticles.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `pt-12 transition-all duration-700 delay-300 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl font-semibold mb-6", children: "Статьи на сайте" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: siteArticles.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: articlePath(a.slug),
              className: "group bg-background border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-colors block h-full",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-muted overflow-hidden", children: a.cover ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: a.cover,
                    alt: a.coverAlt ?? a.excerpt,
                    className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
                    loading: "lazy"
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-8 h-8 text-primary/20" }) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "mb-3 text-xs", children: "strah.fun" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display font-semibold group-hover:text-primary transition-colors line-clamp-2", children: a.excerpt })
                ] })
              ]
            },
            a.slug
          )) })
        ]
      }
    )
  ] }) });
}
export {
  BlogSection
};
