import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BusBooking } from "@/components/BusBooking";
import { LiveTracking } from "@/components/LiveTracking";
import { ParcelTracking } from "@/components/ParcelTracking";
import { TourPackages } from "@/components/TourPackages";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Reviews } from "@/components/Reviews";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Dashboard } from "@/components/Dashboard";

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <Hero />
      <BusBooking />
      <LiveTracking />
      <ParcelTracking />
      <TourPackages />
      <WhyChooseUs />
      <Reviews />
      <Gallery />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={Dashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
