import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Afiliados from "./pages/Afiliados.tsx";
import Parceiros from "./pages/Parceiros";
import Unsubscribe from "./pages/Unsubscribe.tsx";
import Conversoes from "./pages/admin/Conversoes.tsx";
import Webhooks from "./pages/admin/Webhooks.tsx";
import RelatoriosDiarios from "./pages/admin/RelatoriosDiarios.tsx";
import Campanhas from "./pages/admin/Campanhas.tsx";
import OAuthConsent from "./pages/OAuthConsent.tsx";
import MetaPixelRouteTracker from "./components/MetaPixelRouteTracker";
import Lipolovers from "./pages/Lipolovers.tsx";
import LipoloversWelcome from "./pages/LipoloversWelcome.tsx";
import PreBlack from "./pages/PreBlack.tsx";
import Movimento from "./pages/Movimento.tsx";
import DezMotivos from "./pages/DezMotivos";
import { PreBlackCampaignProvider } from "@/context/PreBlackCampaignContext";

const queryClient = new QueryClient();

const BlackRedirect = () => {
  const { search, hash } = useLocation();
  return <Navigate to={`/pre-black${search}${hash}`} replace />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <PreBlackCampaignProvider>
        <MetaPixelRouteTracker />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/afiliados" element={<Afiliados />} />
          <Route path="/parceiros" element={<Parceiros />} />
          <Route path="/unsubscribe" element={<Unsubscribe />} />
          <Route path="/lipolovers" element={<Lipolovers />} />
          <Route path="/movimento" element={<Movimento />} />
          <Route path="/10-motivos" element={<DezMotivos />} />
          <Route path="/pre-black" element={<PreBlack />} />
          <Route path="/black" element={<BlackRedirect />} />
          <Route path="/lipolovers/boas-vindas" element={<LipoloversWelcome />} />
          <Route path="/admin/conversoes" element={<Conversoes />} />
          <Route path="/admin/webhooks" element={<Webhooks />} />
          <Route path="/admin/relatorios-diarios" element={<RelatoriosDiarios />} />
          <Route path="/admin/campanhas" element={<Campanhas />} />
          <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </PreBlackCampaignProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
