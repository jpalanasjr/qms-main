import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import TransactionOptions from "./pages/TransactionOptions";
import DepositType from "./pages/DepositType";
import AccountNumber from "./pages/AccountNumber";
import PriorityLane from "./pages/PriorityLane";
import Assistance from "./pages/Assistance";
import QRScanner from "./pages/QRScanner";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/transaction-options" element={<TransactionOptions />} />
          <Route path="/deposit-type" element={<DepositType />} />
          <Route path="/account-number" element={<AccountNumber />} />
          <Route path="/priority-lane" element={<PriorityLane />} />
          <Route path="/assistance" element={<Assistance />} />
          <Route path="/qr-scanner" element={<QRScanner />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
