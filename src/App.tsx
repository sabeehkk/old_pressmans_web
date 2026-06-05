import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import { RegionProvider } from "@/contexts/RegionContext";
import PageLoader from "@/components/PageLoader";
import Index from "./pages/Index";

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const retryImport = (importFn: () => Promise<any>, retries = 3): Promise<any> =>
  importFn().catch((err) => {
    if (retries > 0) {
      return new Promise(resolve => setTimeout(resolve, 800)).then(() => retryImport(importFn, retries - 1));
    }
    // Force hard reload to bust cached index.html
    if (typeof window !== 'undefined') {
      window.location.href = window.location.href.split('?')[0] + '?t=' + Date.now();
    }
    throw err;
  });
const lazyWithDelay = (importFn: () => Promise<any>, ms = 1200) =>
  lazy(() => Promise.all([retryImport(importFn), delay(ms)]).then(([module]) => module));

const About = lazyWithDelay(() => import("./pages/About"));
const Menu = lazyWithDelay(() => import("./pages/Menu"));
const MenuCategory = lazyWithDelay(() => import("./pages/MenuCategory"));
const Location = lazyWithDelay(() => import("./pages/Location"));
const Contact = lazyWithDelay(() => import("./pages/Contact"));
const Careers = lazyWithDelay(() => import("./pages/Careers"));
const Franchising = lazyWithDelay(() => import("./pages/Franchising"));
const NotFound = lazyWithDelay(() => import("./pages/NotFound"));
const queryClient = new QueryClient();

const App = () => (
  <RegionProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/menu/category/:categoryId" element={<MenuCategory />} />
              <Route path="/location" element={<Location />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/franchising" element={<Franchising />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </RegionProvider>
);

export default App;
