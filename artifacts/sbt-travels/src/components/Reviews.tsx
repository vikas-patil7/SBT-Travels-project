import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
  { name: "Ravi Kumar", location: "Bangalore", rating: 5, text: "The most comfortable bus journey I've ever taken. AC was perfect, seats were wide, and the driver was very professional. Will definitely book again!", initials: "RK", color: "bg-primary" },
  { name: "Priya Sharma", location: "Mysore", rating: 5, text: "Excellent service! Parcel tracking was super accurate and my package arrived a day early. The real-time updates are very reassuring.", initials: "PS", color: "bg-blue-500" },
  { name: "Anand Hegde", location: "Hubli", rating: 5, text: "Booked a Goa tour package through SBT Travels. The itinerary was perfect, hotels were great, and the bus was ultra luxury. Highly recommend!", initials: "AH", color: "bg-green-500" },
  { name: "Lakshmi Devi", location: "Mangalore", rating: 5, text: "I've been using SBT for my Bangalore commute for 2 years. Always on time, clean buses, and great pricing. Best travel service in Karnataka!", initials: "LD", color: "bg-purple-500" },
  { name: "Suresh Patil", location: "Belgaum", rating: 4, text: "Fantastic temple tour experience. The guide was knowledgeable and the bus was comfortable throughout the journey.", initials: "SP", color: "bg-orange-500" },
  { name: "Kavitha Rao", location: "Dharwad", rating: 5, text: "The WhatsApp booking option is so convenient! Got my confirmation instantly and the seat map feature helped me pick the best seats.", initials: "KR", color: "bg-pink-500" },
  { name: "Mohan Das", location: "Shimoga", rating: 5, text: "SBT Travels is premium at an affordable price. The Coorg trip was absolutely breathtaking. My family loved every moment.", initials: "MD", color: "bg-cyan-500" },
  { name: "Nandini S", location: "Davangere", rating: 4, text: "Reliable parcel delivery service. Sent items from Bangalore to Davangere — arrived safely and on time. Their tracking is best in class.", initials: "NS", color: "bg-amber-500" },
];

function ReviewCard({ review }: { review: typeof REVIEWS[0] }) {
  return (
    <div className="glass-card rounded-2xl p-6 mx-3 w-72 flex-shrink-0 relative">
      <Quote size={28} className="text-primary/20 absolute top-4 right-4" />
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
          {review.initials}
        </div>
        <div>
          <p className="font-semibold text-foreground text-sm">{review.name}</p>
          <p className="text-xs text-muted-foreground">{review.location}</p>
        </div>
        <div className="ml-auto flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={12} className={i < review.rating ? "text-primary fill-primary" : "text-muted-foreground"} />
          ))}
        </div>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">"{review.text}"</p>
    </div>
  );
}

export function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame: number;
    let pos = 0;
    const speed = 0.5;
    const halfWidth = track.scrollWidth / 2;

    const animate = () => {
      pos += speed;
      if (pos >= halfWidth) pos = 0;
      track.style.transform = `translateX(-${pos}px)`;
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const doubled = [...REVIEWS, ...REVIEWS];

  return (
    <section id="reviews" className="py-24 bg-card/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Star size={16} className="fill-primary" /> Customer Reviews
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">Travelers Say</span>
          </h2>
          <p className="text-muted-foreground text-lg">Real stories from our happy customers</p>
        </motion.div>
      </div>

      {/* Auto-scrolling carousel */}
      <div className="overflow-hidden">
        <div ref={trackRef} className="flex will-change-transform" style={{ width: "max-content" }}>
          {doubled.map((review, idx) => (
            <ReviewCard key={idx} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
