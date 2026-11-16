import { c as createLucideIcon, m as useInView, o as useScrollGoal, j as jsxRuntimeExports, q as reachGoal } from "../entry-server.js";
import "stream";
import "util";
import "node:process";
import "node:path";
import "node:url";
const Mail = createLucideIcon("Mail", [
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }]
]);
const MapPin = createLucideIcon("MapPin", [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
]);
function ContactsSection({ infoPage }) {
  const { ref, isInView } = useInView();
  useScrollGoal("contacts", ref);
  const contacts = {
    email: "info@strah.fun",
    address: "Онлайн по всему миру"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "contacts", className: "py-10 md:py-12 lg:py-16", ref, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-narrow", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 lg:gap-20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h2",
        {
          className: `font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6 transition-all duration-700 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`,
          children: "Контакты"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: `text-muted-foreground text-lg mb-10 transition-all duration-700 delay-100 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`,
          children: "Готов ответить на ваши вопросы и обсудить возможности сотрудничества"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `space-y-6 transition-all duration-700 delay-200 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: `mailto:${contacts.email}`,
                onClick: () => reachGoal("click_email"),
                className: "flex items-center gap-4 text-foreground hover:text-primary transition-colors group",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-5 h-5" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "E-mail" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: contacts.email })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-secondary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "Формат" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: contacts.address })
              ] })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `bg-card rounded-2xl p-8 md:p-10 border border-border transition-all duration-700 delay-300 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold mb-6", children: "Реквизиты" }),
          infoPage ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-muted-foreground text-sm space-y-2 [&_p]:mb-2 [&_a]:hidden [&_.wp-block-button]:hidden [&_.wp-block-buttons]:hidden",
              dangerouslySetInnerHTML: { __html: infoPage.content.rendered }
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground text-sm space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-1", children: "Контактные данные" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Адрес: 350000, Краснодарский край, г. Краснодар, ул. Красная, дом 180, оф. 418." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                "Почта: ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "mailto:info@strah.fun", className: "text-foreground hover:text-primary transition-colors", children: "info@strah.fun" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-1", children: "Реквизиты" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "ИП Шумкин А.А." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "ИНН 235210581034 / ОГРН 317237500201822" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Юр. адрес: 350000, Краснодарский край, г. Краснодар, ул. Красная, дом 180, оф. 418." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-1", children: "Условия доставки" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Консультации по Zoom или лично." })
            ] })
          ] })
        ]
      }
    )
  ] }) }) });
}
export {
  ContactsSection
};
