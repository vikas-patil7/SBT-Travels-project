import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BusFront, PackageSearch, MessageCircle } from "lucide-react";
import { useGetStats } from "@workspace/api-client-react";
import { ParticleBackground } from "./ParticleBackground";

export function Hero() {
  const { data: stats } = useGetStats({ query: { queryKey: ["/api/stats"] } });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden bg-background">
      <ParticleBackground />
      
      {/* Cinematic gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/40 via-background to-background pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary font-semibold text-sm mb-6 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Premium Karnataka Travel
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Travel Smart with <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-200">Shri Basaveshwara</span> Travels
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Book buses, track logistics, and travel comfortably across Karnataka and India. Experience a journey that feels like first class.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              onClick={() => scrollTo("booking")}
              className="w-full sm:w-auto text-base h-14 px-8 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
            >
              <BusFront className="mr-2 h-5 w-5" />
              Book Tickets
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => scrollTo("parcel")}
              className="w-full sm:w-auto text-base h-14 px-8 border-primary/50 hover:bg-primary/10"
            >
              <PackageSearch className="mr-2 h-5 w-5" />
              Track Parcel
            </Button>
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => window.open('https://wa.me/919999999999', '_blank')}
              className="w-full sm:w-auto text-base h-14 px-8 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 border border-[#25D366]/30"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp
            </Button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl"
        >
          <div className="glass-card p-6 rounded-2xl text-center">
            <h3 className="text-4xl font-bold text-primary mb-2">
              {stats?.happyCustomers ? `${(stats.happyCustomers / 1000).toFixed(0)}K+` : "10K+"}
            </h3>
            <p className="text-muted-foreground font-medium">Happy Customers</p>
          </div>
          <div className="glass-card p-6 rounded-2xl text-center">
            <h3 className="text-4xl font-bold text-primary mb-2">
              {stats?.routes ? `${stats.routes}+` : "250+"}
            </h3>
            <p className="text-muted-foreground font-medium">Routes Covered</p>
          </div>
          <div className="glass-card p-6 rounded-2xl text-center">
            <h3 className="text-4xl font-bold text-primary mb-2">
              {stats?.supportHours || "24/7"}
            </h3>
            <p className="text-muted-foreground font-medium">Customer Support</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
