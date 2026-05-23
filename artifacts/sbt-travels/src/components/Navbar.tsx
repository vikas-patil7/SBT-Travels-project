import { Button } from "@/components/ui/button";
import { Moon, Sun, Menu, Bus, Ticket, LogOut, User } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@workspace/replit-auth-web";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const { user, isAuthenticated, login, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    } else {
      document.documentElement.classList.add("dark");
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const links = [
    { name: "Home", id: "hero" },
    { name: "Book Bus", id: "booking" },
    { name: "Track Live", id: "tracking" },
    { name: "Parcels", id: "parcel" },
    { name: "Tours", id: "tours" },
    { name: "Reviews", id: "reviews" },
  ];

  const displayName = user?.firstName || user?.email?.split("@")[0] || "Me";
  const initials = (user?.firstName?.[0] ?? "") + (user?.lastName?.[0] ?? "");

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => scrollTo("hero")}
        >
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
            <Bus size={24} />
          </div>
          <div className="hidden md:flex flex-col">
            <span className="font-bold text-lg leading-tight tracking-tight">Shri Basaveshwara</span>
            <span className="text-xs text-primary font-semibold tracking-widest uppercase">Travels</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {links.map((link) => (
              <li key={link.name}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 border-l border-border pl-6">
            <button
              onClick={toggleTheme}
              className="text-foreground/80 hover:text-primary transition-colors"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <a href="/dashboard">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2 border-primary/30 text-primary hover:bg-primary/10"
                  >
                    {user?.profileImageUrl ? (
                      <img
                        src={user.profileImageUrl}
                        alt={displayName}
                        className="w-5 h-5 rounded-full object-cover"
                      />
                    ) : (
                      <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold">
                        {initials || displayName[0].toUpperCase()}
                      </span>
                    )}
                    My Bookings
                  </Button>
                </a>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="gap-1.5 text-muted-foreground hover:text-red-400"
                >
                  <LogOut size={15} />
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={login}
                  className="gap-2 text-foreground/80 hover:text-primary"
                >
                  <User size={16} />
                  Sign In
                </Button>
                <Button
                  onClick={() => scrollTo("contact")}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.5)] transition-all"
                >
                  Contact Us
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="lg:hidden flex items-center gap-4">
          <button onClick={toggleTheme} className="text-foreground/80">
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          {isAuthenticated && (
            <a href="/dashboard" className="text-primary">
              <Ticket size={20} />
            </a>
          )}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-foreground"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollTo(link.id)}
                  className="text-left py-2 text-foreground font-medium border-b border-white/5"
                >
                  {link.name}
                </button>
              ))}
              {isAuthenticated ? (
                <div className="flex flex-col gap-2 mt-2">
                  <a href="/dashboard" className="w-full">
                    <Button variant="outline" className="w-full gap-2 border-primary/30 text-primary">
                      <Ticket size={16} />
                      My Bookings
                    </Button>
                  </a>
                  <Button
                    variant="ghost"
                    className="w-full gap-2 text-muted-foreground hover:text-red-400"
                    onClick={logout}
                  >
                    <LogOut size={16} />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-2 mt-2">
                  <Button variant="outline" className="w-full gap-2" onClick={login}>
                    <User size={16} />
                    Sign In
                  </Button>
                  <Button onClick={() => scrollTo("contact")} className="w-full">
                    Contact Us
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
