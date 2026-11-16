import { useState, type ReactNode } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StaticRouter } from "react-router-dom/server";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import UserAgreement from "./pages/UserAgreement";
import Info from "./pages/Info";
import { ArticlePage } from "./seo/ArticlePage";

const queryClientDefaults = {
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes default
    },
  },
};

// Маршруты в одном месте: одно и то же дерево рендерится в браузере и при prerender
const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    <Route path="/user-agreement" element={<UserAgreement />} />
    <Route path="/info" element={<Info />} />
    <Route path="/blog/:slug" element={<ArticlePage />} />
    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

// Провайдеры и оболочка. QueryClient создаётся один раз на инстанс —
// модульный синглтон закешировал бы данные между страницами при prerender.
const Shell = ({ children }: { children: ReactNode }) => {
  const [queryClient] = useState(() => new QueryClient(queryClientDefaults));
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        {children}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

const App = () => (
  <Shell>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </Shell>
);

// Используется только prerender-скриптом (scripts/prerender.mjs): синхронный рендер по URL.
// location ОБЯЗАТЕЛЬНО прокидывается в StaticRouter — иначе он рендерит "/" для любого URL.
export const AppServer = ({ location }: { location: string }) => (
  <Shell>
    <StaticRouter location={location}>
      <AppRoutes />
    </StaticRouter>
  </Shell>
);

export default App;
