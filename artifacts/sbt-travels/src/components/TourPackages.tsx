import { useState } from "react";
import { motion } from "framer-motion";
import { useGetTourPackages, getGetTourPackagesQueryKey } from "@workspace/api-client-react";
import hampiImg from "@assets/images_1779508510602.jpeg";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Star, Clock, MapPin, ChevronRight, Tag } from "lucide-react";
import type { GetTourPackagesResponseItem } from "@workspace/api-client-react";

const CATEGORY_LABELS: Record<string, string> = {
  Karnataka: "Karnataka",
  Goa: "Goa",
  Temple: "Temple Tour",
  HillStation: "Hill Station",
  Beach: "Beach",
};

const CATEGORY_COLORS: Record<string, string> = {
  Karnataka: "bg-amber-400/20 text-amber-400 border-amber-400/30",
  Goa: "bg-blue-400/20 text-blue-400 border-blue-400/30",
  Temple: "bg-orange-400/20 text-orange-400 border-orange-400/30",
  HillStation: "bg-green-400/20 text-green-400 border-green-400/30",
  Beach: "bg-cyan-400/20 text-cyan-400 border-cyan-400/30",
};

export function TourPackages() {
  const { data: tours, isLoading } = useGetTourPackages({ query: { queryKey: getGetTourPackagesQueryKey() } });
  const [selected, setSelected] = useState<GetTourPackagesResponseItem | null>(null);
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", ...Object.keys(CATEGORY_LABELS)];
  const filtered = filter === "All" ? tours : tours?.filter(t => t.category === filter);

  return (
    <section id="tours" className="py-24 bg-card/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/15 via-transparent to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold mb-4">
            <MapPin size={16} /> Tour Packages
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">Dream Destinations</span></h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">Curated tour packages across Karnataka, Goa, and beyond</p>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              data-testid={`filter-${cat}`}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                filter === cat
                  ? "bg-primary text-primary-foreground border-primary shadow-[0_0_12px_rgba(212,175,55,0.4)]"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-primary"
              }`}
            >
              {cat === "All" ? "All Tours" : CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="glass-card rounded-2xl overflow-hidden animate-pulse">
                <div className="h-48 bg-muted" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-muted rounded w-3/4" />
                  <div className="h-4 bg-muted rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {filtered?.map(tour => (
            <motion.div
              key={tour.id}
              data-testid={`card-tour-${tour.id}`}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="glass-card rounded-2xl overflow-hidden cursor-pointer group"
              onClick={() => setSelected(tour)}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={tour.name === "Hampi Heritage Tour" ? hampiImg : tour.imageUrl}
                  alt={tour.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={e => {
                    (e.target as HTMLImageElement).src = `https://source.unsplash.com/400x300/?${tour.destination},travel`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                {tour.originalPrice && (
                  <div className="absolute top-3 right-3 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-full">
                    {Math.round(((tour.originalPrice - tour.price) / tour.originalPrice) * 100)}% OFF
                  </div>
                )}
                <div className="absolute bottom-3 left-3">
                  <span className={`text-xs px-2 py-1 rounded-full border font-semibold ${CATEGORY_COLORS[tour.category]}`}>
                    {CATEGORY_LABELS[tour.category]}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors mb-1">{tour.name}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3">
                  <MapPin size={12} /> {tour.destination}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock size={12} />{tour.duration}</span>
                    <span className="flex items-center gap-1"><Star size={12} className="text-primary fill-primary" />{tour.rating}</span>
                  </div>
                  <div>
                    {tour.originalPrice && <span className="text-xs line-through text-muted-foreground mr-1">Rs. {tour.originalPrice.toLocaleString()}</span>}
                    <span className="font-bold text-primary">Rs. {tour.price.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Detail Modal */}
        <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
          <DialogContent className="glass-card border-border max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-xl text-foreground">{selected?.name}</DialogTitle>
            </DialogHeader>
            {selected && (
              <div className="space-y-4">
                <img
                  src={selected.name === "Hampi Heritage Tour" ? hampiImg : selected.imageUrl}
                  alt={selected.name}
                  className="w-full h-48 object-cover rounded-xl"
                  onError={e => { (e.target as HTMLImageElement).src = `https://source.unsplash.com/400x300/?${selected.destination},travel`; }}
                />
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-card/60 rounded-xl p-3">
                    <p className="text-muted-foreground text-xs mb-0.5">Destination</p>
                    <p className="font-semibold text-foreground">{selected.destination}</p>
                  </div>
                  <div className="bg-card/60 rounded-xl p-3">
                    <p className="text-muted-foreground text-xs mb-0.5">Duration</p>
                    <p className="font-semibold text-foreground">{selected.duration}</p>
                  </div>
                  <div className="bg-card/60 rounded-xl p-3">
                    <p className="text-muted-foreground text-xs mb-0.5">Rating</p>
                    <p className="font-semibold text-foreground flex items-center gap-1"><Star size={14} className="text-primary fill-primary" />{selected.rating} ({selected.reviewCount} reviews)</p>
                  </div>
                  <div className="bg-card/60 rounded-xl p-3">
                    <p className="text-muted-foreground text-xs mb-0.5">Price per person</p>
                    <p className="font-bold text-primary text-lg">Rs. {selected.price.toLocaleString()}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Tour Highlights</p>
                  <ul className="space-y-1.5">
                    {selected.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                        <ChevronRight size={14} className="text-primary flex-shrink-0" />{h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex gap-3">
                  <Button
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                    onClick={() => window.open("https://wa.me/919999999999", "_blank")}
                  >
                    Book via WhatsApp
                  </Button>
                  <Button variant="outline" onClick={() => setSelected(null)} className="border-border">Close</Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
