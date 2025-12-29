import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Index from "./pages/Index";
import AboutYou from "./pages/AboutYou";
import LittleThings from "./pages/LittleThings";
import Favorites from "./pages/Favorites";
import Memories from "./pages/Memories";
import Letter from "./pages/Letter";
import Always from "./pages/Always";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutYou />} />
            <Route path="/little-things" element={<LittleThings />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/memories" element={<Memories />} />
            <Route path="/letter" element={<Letter />} />
            <Route path="/always" element={<Always />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
