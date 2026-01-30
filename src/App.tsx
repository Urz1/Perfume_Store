import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { PageLoader } from "@/components/common/LoadingSpinner";
import { CartProvider } from "@/contexts/CartContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { CompassProvider } from "@/contexts/CompassContext";

// Lazy load pages for better performance
const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Atelier = lazy(() => import("./pages/Atelier"));
const Compass = lazy(() => import("./pages/Compass"));
const Library = lazy(() => import("./pages/Library"));
const Wardrobe = lazy(() => import("./pages/Wardrobe"));
const Ritual = lazy(() => import("./pages/Ritual"));
const Perfumers = lazy(() => import("./pages/Perfumers"));
const Refill = lazy(() => import("./pages/Refill"));
const Care = lazy(() => import("./pages/Care"));
const Gift = lazy(() => import("./pages/Gift"));
const Contact = lazy(() => import("./pages/Contact"));
const Shipping = lazy(() => import("./pages/Shipping"));
const Returns = lazy(() => import("./pages/Returns"));
const Accessibility = lazy(() => import("./pages/Accessibility"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Cookies = lazy(() => import("./pages/Cookies"));
const Cart = lazy(() => import("./pages/Cart"));

const App = () => (
  <ErrorBoundary>
    <AuthProvider>
      <CartProvider>
        <CompassProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Suspense fallback={<PageLoader />}>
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
                  <Route path="/cart" element={<Cart />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </TooltipProvider>
        </CompassProvider>
      </CartProvider>
    </AuthProvider>
  </ErrorBoundary>
);

export default App;
