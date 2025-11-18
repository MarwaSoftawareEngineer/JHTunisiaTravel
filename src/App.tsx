
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster as Sonner, Toaster } from "./components/ui/sonner";
import Index from "./pages/Index";
import TourDetail from "./pages/TourDetail";
import NotFound from "./pages/NotFound";
import { TooltipProvider } from "./components/ui/tooltip";
import CategoryDestinations from "./components/CategoryDestinations";
import Admin from "./pages/Admin";
import AdminBookings from "./components/admin/AdminBookings";
import Favorites from "./pages/Favorites";
import Profile from "./pages/Profile";

import FloatingWhatsApp from "./components/FloatingWhatsApp";
import { LanguageProvider } from "./contexts/LanguageContext";
import { FavoritesProvider } from "./contexts/FavoritesContext";
import Auth from "./pages/Auth";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LanguageProvider>
        <FavoritesProvider>
          <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/tour/:id" element={<TourDetail />} />
            <Route path="/category/:category" element={<CategoryDestinations />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/login/admin" element={<AdminLogin />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <FloatingWhatsApp phoneNumber="+21624500358" />
          </BrowserRouter>
        </FavoritesProvider>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
