import { motion } from "framer-motion";
import { Bus, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

const quickLinks = [
  { label: "Home", id: "hero" },
  { label: "Book Tickets", id: "booking" },
  { label: "Live Tracking", id: "tracking" },
  { label: "Parcel Tracking", id: "parcel" },
  { label: "Tour Packages", id: "tours" },
  { label: "Contact Us", id: "contact" },
];

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export function Footer() {
  return (
    <footer className="bg-card/50 border-t border-border pt-16 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50 pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                <Bus size={22} />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">Shri Basaveshwara Travels</h3>
                <p className="text-xs text-primary font-semibold tracking-widest uppercase">Premium Travel & Logistics</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mb-5">
              Karnataka's most trusted bus booking, tour, and logistics platform. Connecting cities, delivering dreams — since 2010.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, href: "#" },
                { Icon: Twitter, href: "#" },
                { Icon: Instagram, href: "#" },
                { Icon: Youtube, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-full bg-secondary/30 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-foreground mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(link => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-bold text-foreground mb-5 text-sm uppercase tracking-wider">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <MapPin size={15} className="text-primary mt-0.5 flex-shrink-0" />
                <span>Kempegowda Bus Station, Bangalore, Karnataka 560009</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Phone size={15} className="text-primary flex-shrink-0" />
                <span>+91 99999 99999</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Mail size={15} className="text-primary flex-shrink-0" />
                <span>info@sbtravels.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Shri Basaveshwara Travels. All rights reserved.</p>
          <div className="flex gap-5">
            <button className="hover:text-primary transition-colors">Privacy Policy</button>
            <button className="hover:text-primary transition-colors">Terms of Service</button>
            <button className="hover:text-primary transition-colors">Refund Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
