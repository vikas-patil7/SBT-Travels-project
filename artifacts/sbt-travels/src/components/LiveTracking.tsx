import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetBusTracking, getGetBusTrackingQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Navigation, Clock, Phone, Gauge, Radio, ChevronRight } from "lucide-react";

const statusConfig = {
  OnTime: { color: "text-green-400", bg: "bg-green-400/10 border-green-400/30", label: "On Time" },
  Delayed: { color: "text-amber-400", bg: "bg-amber-400/10 border-amber-400/30", label: "Delayed" },
  Arrived: { color: "text-primary", bg: "bg-primary/10 border-primary/30", label: "Arrived" },
  Departed: { color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/30", label: "Departed" },
};

export function LiveTracking() {
  const [busNumber, setBusNumber] = useState("");
  const [submitted, setSubmitted] = useState("");

  const { data: tracking, isLoading, isError } = useGetBusTracking(
    submitted,
    { query: { enabled: !!submitted, queryKey: getGetBusTrackingQueryKey(submitted) } }
  );

  const handleTrack = () => {
    if (busNumber.trim()) setSubmitted(busNumber.trim());
  };

  const status = tracking ? statusConfig[tracking.status] : null;

  return (
    <section id="tracking" className="py-24 bg-card/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Radio size={16} /> Live Tracking
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Track Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">Bus Live</span></h2>
          <p className="text-muted-foreground text-lg">Know exactly where your bus is in real-time</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto mb-10"
        >
          <div className="glass-card rounded-2xl p-6">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">Enter Bus Number</label>
            <div className="flex gap-3">
              <Input
                data-testid="input-bus-number"
                placeholder="e.g. KA01AB1234"
                value={busNumber}
                onChange={e => setBusNumber(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleTrack()}
                className="bg-background border-border focus:border-primary/60 rounded-xl h-12"
              />
              <Button
                data-testid="button-track-bus"
                onClick={handleTrack}
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-6 shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.5)] transition-all"
              >
                Track <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Try: KA01AB1234 or KA-456</p>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto glass-card rounded-2xl p-8 text-center"
            >
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-primary/20" />
                  <div className="absolute inset-0 w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                </div>
              </div>
              <p className="text-muted-foreground font-medium">Locating your bus...</p>
            </motion.div>
          )}

          {isError && submitted && (
            <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto glass-card rounded-2xl p-8 text-center"
            >
              <p className="text-muted-foreground">Bus not found. Please check the bus number and try again.</p>
            </motion.div>
          )}

          {tracking && !isLoading && (
            <motion.div
              key="tracking"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto"
            >
              {/* Header */}
              <div className="glass-card rounded-2xl p-6 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{tracking.busName}</h3>
                    <p className="text-sm text-muted-foreground font-mono">{tracking.busNumber}</p>
                  </div>
                  {status && (
                    <span className={`px-3 py-1.5 rounded-full border text-sm font-semibold ${status.bg} ${status.color}`}>
                      <span className="relative flex h-2 w-2 inline-block mr-2">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-current`} />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
                      </span>
                      {status.label}
                    </span>
                  )}
                </div>

                {/* Animated Map Placeholder */}
                <div className="relative rounded-xl overflow-hidden h-40 bg-secondary/20 border border-border mb-4">
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 to-background" />
                  <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 160">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <line key={`h${i}`} x1="0" y1={i * 20} x2="400" y2={i * 20} stroke="currentColor" strokeWidth="1" />
                    ))}
                    {Array.from({ length: 20 }).map((_, i) => (
                      <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="160" stroke="currentColor" strokeWidth="1" />
                    ))}
                  </svg>
                  <motion.div
                    animate={{ x: ["10%", "70%", "40%", "10%"] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/2 -translate-y-1/2"
                  >
                    <div className="relative">
                      <div className="absolute -inset-4 bg-primary/20 rounded-full animate-pulse" />
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.8)]">
                        <Navigation size={12} className="text-primary-foreground" />
                      </div>
                    </div>
                  </motion.div>
                  <div className="absolute bottom-3 left-3 right-3 text-xs text-muted-foreground font-medium text-center">
                    Live location: {tracking.currentLocation}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-card/60 rounded-xl p-3 text-center">
                    <MapPin size={18} className="text-primary mx-auto mb-1" />
                    <p className="text-xs text-muted-foreground mb-0.5">Location</p>
                    <p className="text-sm font-semibold text-foreground truncate">{tracking.currentLocation}</p>
                  </div>
                  <div className="bg-card/60 rounded-xl p-3 text-center">
                    <Clock size={18} className="text-primary mx-auto mb-1" />
                    <p className="text-xs text-muted-foreground mb-0.5">ETA</p>
                    <p className="text-sm font-semibold text-foreground">{tracking.eta}</p>
                  </div>
                  <div className="bg-card/60 rounded-xl p-3 text-center">
                    <Gauge size={18} className="text-primary mx-auto mb-1" />
                    <p className="text-xs text-muted-foreground mb-0.5">Speed</p>
                    <p className="text-sm font-semibold text-foreground">{tracking.speed} km/h</p>
                  </div>
                  <div className="bg-card/60 rounded-xl p-3 text-center">
                    <Phone size={18} className="text-primary mx-auto mb-1" />
                    <p className="text-xs text-muted-foreground mb-0.5">Driver</p>
                    <p className="text-sm font-semibold text-foreground">{tracking.driverContact}</p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-xl p-4 text-center text-xs text-muted-foreground">
                Driver: <span className="text-foreground font-medium">{tracking.driverName}</span> &bull;
                Last updated: <span className="text-foreground font-medium">{new Date(tracking.lastUpdated).toLocaleTimeString()}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
