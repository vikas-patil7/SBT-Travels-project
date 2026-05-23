import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetParcelTracking, getGetParcelTrackingQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Package, Truck, MapPin, Clock, CheckCircle2, Circle, ChevronRight } from "lucide-react";

const TIMELINE_STEPS = [
  { key: "Picked", label: "Picked Up", icon: Package, desc: "Parcel collected from sender" },
  { key: "InTransit", label: "In Transit", icon: Truck, desc: "On the way to destination" },
  { key: "OutForDelivery", label: "Out for Delivery", icon: MapPin, desc: "Arriving soon" },
  { key: "Delivered", label: "Delivered", icon: CheckCircle2, desc: "Successfully delivered" },
];

const STATUS_ORDER = ["Picked", "InTransit", "OutForDelivery", "Delivered"];

export function ParcelTracking() {
  const [trackingId, setTrackingId] = useState("");
  const [submitted, setSubmitted] = useState("");

  const { data: parcel, isLoading, isError } = useGetParcelTracking(
    submitted,
    { query: { enabled: !!submitted, queryKey: getGetParcelTrackingQueryKey(submitted) } }
  );

  const handleTrack = () => {
    if (trackingId.trim()) setSubmitted(trackingId.trim());
  };

  const currentStep = parcel ? STATUS_ORDER.indexOf(parcel.status) : -1;

  return (
    <section id="parcel" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-secondary/20 via-transparent to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Truck size={16} /> Logistics
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Track Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">Parcel</span></h2>
          <p className="text-muted-foreground text-lg">Real-time logistics tracking for your peace of mind</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto mb-10"
        >
          <div className="glass-card rounded-2xl p-6">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">Enter Tracking ID</label>
            <div className="flex gap-3">
              <Input
                data-testid="input-tracking-id"
                placeholder="e.g. SBT20250001"
                value={trackingId}
                onChange={e => setTrackingId(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleTrack()}
                className="bg-background border-border focus:border-primary/60 rounded-xl h-12"
              />
              <Button
                data-testid="button-track-parcel"
                onClick={handleTrack}
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-6 shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.5)] transition-all"
              >
                Track <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Try: SBT20250001 or SBT20250002</p>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto glass-card rounded-2xl p-8 text-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full mx-auto mb-4"
              />
              <p className="text-muted-foreground">Fetching parcel details...</p>
            </motion.div>
          )}

          {isError && submitted && (
            <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto glass-card rounded-2xl p-8 text-center"
            >
              <p className="text-muted-foreground">Parcel not found. Please check the tracking ID.</p>
            </motion.div>
          )}

          {parcel && !isLoading && (
            <motion.div
              key="parcel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto space-y-4"
            >
              {/* Parcel Info */}
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-foreground">Tracking: <span className="text-primary font-mono">{parcel.trackingId}</span></h3>
                    <p className="text-sm text-muted-foreground">
                      {parcel.from} <ChevronRight size={14} className="inline" /> {parcel.to}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Estimated Delivery</p>
                    <p className="font-semibold text-primary flex items-center gap-1 justify-end">
                      <Clock size={14} />{parcel.estimatedDelivery}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">Sender</p>
                    <p className="font-medium text-foreground">{parcel.senderName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">Receiver</p>
                    <p className="font-medium text-foreground">{parcel.receiverName}</p>
                  </div>
                  {parcel.weight && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Weight</p>
                      <p className="font-medium text-foreground">{parcel.weight} kg</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Timeline */}
              <div className="glass-card rounded-2xl p-6">
                <h4 className="font-bold mb-6 text-foreground">Shipment Progress</h4>
                <div className="relative">
                  {/* Progress bar */}
                  <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-border" />
                  <motion.div
                    className="absolute left-5 top-5 w-0.5 bg-gradient-to-b from-primary to-amber-300 origin-top"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: currentStep >= 0 ? (currentStep + 1) / STATUS_ORDER.length : 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    style={{ height: `${((STATUS_ORDER.length - 1) / STATUS_ORDER.length) * 100}%` }}
                  />
                  <div className="space-y-8 relative">
                    {TIMELINE_STEPS.map((step, idx) => {
                      const isCompleted = idx <= currentStep;
                      const isCurrent = idx === currentStep;
                      const Icon = step.icon;
                      const event = parcel.timeline.find(e => e.status.toLowerCase().replace(/\s+/g, '').includes(step.key.toLowerCase().slice(0, 5)));
                      return (
                        <motion.div
                          key={step.key}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.15 }}
                          className="flex items-start gap-5"
                        >
                          <div className={`relative z-10 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                            isCompleted ? "bg-primary border-primary shadow-[0_0_12px_rgba(212,175,55,0.5)]" :
                            "bg-card border-border"
                          } ${isCurrent ? "shadow-[0_0_20px_rgba(212,175,55,0.7)]" : ""}`}>
                            {isCompleted ? <CheckCircle2 size={18} className="text-primary-foreground" /> :
                              <Circle size={18} className="text-muted-foreground" />}
                          </div>
                          <div className="pt-1.5">
                            <div className="flex items-center gap-2">
                              <h5 className={`font-semibold ${isCompleted ? "text-foreground" : "text-muted-foreground"}`}>
                                {step.label}
                              </h5>
                              {isCurrent && (
                                <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30 font-semibold">
                                  Current
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{event?.location || step.desc}</p>
                            {event?.timestamp && (
                              <p className="text-xs text-muted-foreground mt-0.5">{event.timestamp}</p>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
