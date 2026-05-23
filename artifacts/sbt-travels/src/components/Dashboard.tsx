import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@workspace/replit-auth-web";
import { useGetMyBookings } from "@workspace/api-client-react";
import {
  User,
  LogOut,
  Ticket,
  Calendar,
  MapPin,
  Clock,
  Download,
  CheckCircle,
  XCircle,
  AlertCircle,
  Bus,
  ArrowRight,
  IndianRupee,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type BookingStatus = "Confirmed" | "Cancelled" | "Pending";

const statusConfig: Record<BookingStatus, { icon: typeof CheckCircle; color: string; bg: string; label: string }> = {
  Confirmed: {
    icon: CheckCircle,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10 border-emerald-400/20",
    label: "Confirmed",
  },
  Cancelled: {
    icon: XCircle,
    color: "text-red-400",
    bg: "bg-red-400/10 border-red-400/20",
    label: "Cancelled",
  },
  Pending: {
    icon: AlertCircle,
    color: "text-amber-400",
    bg: "bg-amber-400/10 border-amber-400/20",
    label: "Pending",
  },
};

function generateTicketPDF(booking: {
  bookingId: string;
  busName: string;
  busFrom: string;
  busTo: string;
  departureTime: string;
  arrivalTime: string;
  busType: string;
  journeyDate: string;
  passengerName: string;
  passengerPhone: string;
  passengerEmail?: string | null;
  seats: number[];
  totalAmount: number;
  status: string;
  createdAt: string;
}) {
  const lines: string[] = [
    "================================================================",
    "           SHRI BASAVESHWARA TRAVELS — TICKET",
    "================================================================",
    "",
    `  Booking ID   : ${booking.bookingId}`,
    `  Status       : ${booking.status}`,
    `  Booked On    : ${new Date(booking.createdAt).toLocaleDateString("en-IN", { dateStyle: "long" })}`,
    "",
    "  JOURNEY DETAILS",
    "  ---------------",
    `  Bus          : ${booking.busName} (${booking.busType})`,
    `  From         : ${booking.busFrom}`,
    `  To           : ${booking.busTo}`,
    `  Date         : ${booking.journeyDate}`,
    `  Departure    : ${booking.departureTime}`,
    `  Arrival      : ${booking.arrivalTime}`,
    "",
    "  PASSENGER DETAILS",
    "  -----------------",
    `  Name         : ${booking.passengerName}`,
    `  Phone        : ${booking.passengerPhone}`,
    booking.passengerEmail ? `  Email        : ${booking.passengerEmail}` : "",
    `  Seats        : ${booking.seats.join(", ")}`,
    "",
    "  FARE",
    "  ----",
    `  Total Amount : ₹${booking.totalAmount.toFixed(2)}`,
    "",
    "================================================================",
    "  Thank you for travelling with Shri Basaveshwara Travels!",
    "  Contact: +91 98765 43210 | sbtravels@example.com",
    "================================================================",
  ]
    .filter((l) => l !== undefined)
    .join("\n");

  const blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `SBT-Ticket-${booking.bookingId}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export function Dashboard() {
  const { user, isLoading: authLoading, isAuthenticated, login, logout } = useAuth();
  const {
    data: bookings,
    isLoading: bookingsLoading,
    error,
  } = useGetMyBookings({ query: { enabled: isAuthenticated } });

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background dark flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background dark flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-md"
        >
          <div className="w-24 h-24 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-6">
            <User size={40} className="text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-3">My Bookings</h1>
          <p className="text-muted-foreground mb-8">
            Sign in to view your booking history and download your tickets.
          </p>
          <Button
            onClick={login}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-10 py-6 text-lg rounded-xl gap-3"
          >
            <User size={20} />
            Sign In
          </Button>
          <p className="mt-6 text-sm text-muted-foreground">
            <a href="/" className="text-primary hover:underline">← Back to Home</a>
          </p>
        </motion.div>
      </div>
    );
  }

  const displayName =
    user?.firstName || user?.email?.split("@")[0] || "Traveller";
  const initials = (user?.firstName?.[0] ?? "") + (user?.lastName?.[0] ?? "");

  return (
    <div className="min-h-screen bg-background dark">
      {/* Header */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="glass sticky top-0 z-40 border-b border-white/10"
      >
        <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
              <Bus size={20} className="text-primary-foreground" />
            </div>
            <span className="font-bold text-lg hidden sm:block">Shri Basaveshwara Travels</span>
          </a>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              {user?.profileImageUrl ? (
                <img
                  src={user.profileImageUrl}
                  alt={displayName}
                  className="w-9 h-9 rounded-full ring-2 ring-primary/40 object-cover"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-semibold text-sm">
                  {initials || displayName[0].toUpperCase()}
                </div>
              )}
              <span className="hidden sm:block text-sm font-medium">{displayName}</span>
            </div>
            <Button
              onClick={logout}
              variant="outline"
              size="sm"
              className="gap-2 border-white/20 hover:border-red-400/40 hover:text-red-400"
            >
              <LogOut size={15} />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-4 md:px-6 py-10">
        {/* Page title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            My{" "}
            <span className="text-gradient">Bookings</span>
          </h1>
          <p className="text-muted-foreground">
            All your travel bookings in one place.
          </p>
        </motion.div>

        {/* Loading */}
        {bookingsLoading && (
          <div className="flex items-center justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full"
            />
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="glass rounded-2xl p-8 text-center border border-red-400/20">
            <XCircle size={40} className="text-red-400 mx-auto mb-3" />
            <p className="text-red-400 font-medium">Failed to load bookings.</p>
            <p className="text-muted-foreground text-sm mt-1">Please try refreshing the page.</p>
          </div>
        )}

        {/* Empty state */}
        {!bookingsLoading && !error && (!bookings || bookings.length === 0) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="glass rounded-2xl p-14 text-center border border-white/10"
          >
            <Ticket size={56} className="text-primary/40 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">No bookings yet</h2>
            <p className="text-muted-foreground mb-6">
              You haven't booked any buses with us yet.
            </p>
            <a href="/#booking">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                <Bus size={16} />
                Book Your First Trip
              </Button>
            </a>
          </motion.div>
        )}

        {/* Bookings grid */}
        {!bookingsLoading && bookings && bookings.length > 0 && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground mb-4">
              {bookings.length} booking{bookings.length !== 1 ? "s" : ""} found
            </p>
            <AnimatePresence>
              {bookings.map((booking, i) => {
                const status = (booking.status ?? "Confirmed") as BookingStatus;
                const cfg = statusConfig[status] ?? statusConfig.Confirmed;
                const StatusIcon = cfg.icon;

                return (
                  <motion.div
                    key={booking.bookingId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="glass rounded-2xl border border-white/10 overflow-hidden hover:border-primary/30 transition-colors"
                  >
                    {/* Top bar */}
                    <div className="flex items-center justify-between px-5 py-3 border-b border-white/8 bg-white/3">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-muted-foreground bg-white/5 px-2 py-0.5 rounded">
                          {booking.bookingId}
                        </span>
                        <span
                          className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${cfg.bg} ${cfg.color}`}
                        >
                          <StatusIcon size={12} />
                          {cfg.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar size={12} />
                        {new Date(booking.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-5">
                      {/* Route */}
                      <div className="md:col-span-2 space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1">
                            <p className="text-xs text-muted-foreground mb-0.5">From</p>
                            <p className="font-bold text-lg">{booking.busFrom}</p>
                            <p className="text-xs text-primary mt-0.5">{booking.departureTime}</p>
                          </div>
                          <div className="flex flex-col items-center gap-1 px-4">
                            <ArrowRight size={18} className="text-primary" />
                            <span className="text-[10px] text-muted-foreground bg-white/5 px-2 py-0.5 rounded-full">
                              {booking.busType}
                            </span>
                          </div>
                          <div className="flex-1 text-right">
                            <p className="text-xs text-muted-foreground mb-0.5">To</p>
                            <p className="font-bold text-lg">{booking.busTo}</p>
                            <p className="text-xs text-primary mt-0.5">{booking.arrivalTime}</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1.5">
                            <Bus size={13} className="text-primary/60" />
                            {booking.busName}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Calendar size={13} className="text-primary/60" />
                            {booking.journeyDate}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin size={13} className="text-primary/60" />
                            Seats: {booking.seats.join(", ")}
                          </span>
                        </div>
                      </div>

                      {/* Fare + download */}
                      <div className="flex flex-col items-start md:items-end justify-between gap-4">
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground mb-0.5">Total Fare</p>
                          <p className="text-2xl font-bold text-primary flex items-center gap-1">
                            <IndianRupee size={18} />
                            {booking.totalAmount.toFixed(0)}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {booking.seats.length} seat{booking.seats.length !== 1 ? "s" : ""}
                          </p>
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2 border-primary/30 text-primary hover:bg-primary/10 w-full md:w-auto"
                          onClick={() => generateTicketPDF(booking)}
                        >
                          <Download size={14} />
                          Download Ticket
                        </Button>
                      </div>
                    </div>

                    {/* Passenger details footer */}
                    <div className="px-5 py-3 border-t border-white/8 bg-white/2 flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <User size={11} />
                        {booking.passengerName}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={11} />
                        {booking.passengerPhone}
                      </span>
                      {booking.passengerEmail && (
                        <span>{booking.passengerEmail}</span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
