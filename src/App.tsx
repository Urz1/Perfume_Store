import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Atelier from "./pages/Atelier";
import Compass from "./pages/Compass";
import Library from "./pages/Library";
import Wardrobe from "./pages/Wardrobe";
import Ritual from "./pages/Ritual";
import Perfumers from "./pages/Perfumers";
import Refill from "./pages/Refill";
import Care from "./pages/Care";
import Gift from "./pages/Gift";
import Contact from "./pages/Contact";
import Shipping from "./pages/Shipping";
import Returns from "./pages/Returns";
import Accessibility from "./pages/Accessibility";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Cookies from "./pages/Cookies";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/atelier" element={<Atelier />} />
          <Route path="/atelier/:id" element={<Atelier />} />
          <Route path="/compass" element={<Compass />} />
          <Route path="/library" element={<Library />} />
          <Route path="/library/:id" element={<Library />} />
          <Route path="/wardrobe" element={<Wardrobe />} />
          <Route path="/ritual" element={<Ritual />} />
          <Route path="/perfumers" element={<Perfumers />} />
          <Route path="/refill" element={<Refill />} />
          <Route path="/care" element={<Care />} />
          <Route path="/gift" element={<Gift />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/accessibility" element={<Accessibility />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cookies" element={<Cookies />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
