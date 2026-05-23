import { motion } from "framer-motion";
import { Shield, MapPin, IndianRupee, Armchair, Package, Headphones } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Safe Travel",
    description: "Professionally trained drivers, GPS-monitored buses, and strict safety protocols for every journey.",
    glow: "from-blue-400/20 to-secondary/20",
  },
  {
    icon: MapPin,
    title: "GPS Tracking",
    description: "Real-time bus and parcel tracking keeps you informed every mile of the way.",
    glow: "from-primary/20 to-amber-300/10",
  },
  {
    icon: IndianRupee,
    title: "Affordable Prices",
    description: "Transparent pricing with no hidden fees. Best rates guaranteed across all routes.",
    glow: "from-green-400/20 to-primary/10",
  },
  {
    icon: Armchair,
    title: "Luxury Buses",
    description: "Premium AC and non-AC coaches with wide reclining seats, charging ports, and WiFi.",
    glow: "from-purple-400/20 to-secondary/20",
  },
  {
    icon: Package,
    title: "Fast Parcel Delivery",
    description: "Same-day and next-day logistics across Karnataka with real-time shipment tracking.",
    glow: "from-orange-400/20 to-primary/10",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer support via call, WhatsApp, or chat — we are always here.",
    glow: "from-cyan-400/20 to-secondary/20",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Shield size={16} /> Why Choose Us
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">Travelers</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Every feature designed to make your journey safe, comfortable, and memorable
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="glass-card rounded-2xl p-7 group hover:border-primary/40 transition-all relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl`} />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                    <Icon size={22} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
