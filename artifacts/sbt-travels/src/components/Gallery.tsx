import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, X } from "lucide-react";
import hampiImg from "@assets/images_1779508510602.jpeg";
import nightBusImg from "@assets/night-bus-journey-under-starlit-sky-travels-offering-tranquil_1779508595484.webp";

const GALLERY_ITEMS = [
  { src: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80", label: "Luxury Coach", category: "Buses" },
  { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", label: "Coorg Hills", category: "Destinations" },
  { src: "https://images.unsplash.com/photo-1525498128493-380d1990a112?w=600&q=80", label: "AC Sleeper Bus", category: "Buses" },
  { src: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80", label: "Goa Beaches", category: "Destinations" },
  { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", label: "Parcel Logistics", category: "Logistics" },
  { src: "https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?w=600&q=80", label: "Mysore Palace", category: "Destinations" },
  { src: nightBusImg, label: "Night Journey", category: "Buses" },
  { src: hampiImg, label: "Hampi Heritage", category: "Destinations" },
  { src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80", label: "Freight Delivery", category: "Logistics" },
];

export function Gallery() {
  const [enlarged, setEnlarged] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-secondary/15 via-transparent to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Camera size={16} /> Gallery
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Journey Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">Our Lens</span>
          </h2>
          <p className="text-muted-foreground text-lg">Buses, destinations, and the logistics network that connects them</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.div
              key={idx}
              data-testid={`gallery-item-${idx}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ scale: 1.03, rotateY: 3, rotateX: 2 }}
              style={{ perspective: 1000, transformStyle: "preserve-3d" }}
              className="relative rounded-2xl overflow-hidden cursor-pointer group aspect-[4/3]"
              onClick={() => setEnlarged(item.src)}
            >
              <img
                src={item.src}
                alt={item.label}
                className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-semibold text-sm">{item.label}</p>
                <p className="text-white/70 text-xs">{item.category}</p>
              </div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/40 rounded-2xl transition-all duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        {enlarged && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setEnlarged(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="relative max-w-4xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <img src={enlarged} alt="Enlarged" className="w-full rounded-2xl shadow-2xl" />
              <button
                onClick={() => setEnlarged(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/80 transition-colors"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
