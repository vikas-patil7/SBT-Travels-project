import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchBuses, useCreateBooking, getSearchBusesQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Bus, Clock, Star, Wifi, Wind, Zap, ChevronRight, MapPin, CheckCircle, Users } from "lucide-react";
import type { SearchBusesParams, SearchBusesResponseItem, BookingInput } from "@workspace/api-client-react";

const CITIES = ["Bangalore", "Mysore", "Hubli", "Dharwad", "Mangalore", "Belgaum", "Bidar", "Gulbarga", "Shimoga", "Davangere", "Goa", "Hyderabad", "Chennai", "Mumbai"];

const amenityIcon = (amenity: string) => {
  if (amenity.toLowerCase().includes("wifi")) return <Wifi size={12} />;
  if (amenity.toLowerCase().includes("ac")) return <Wind size={12} />;
  if (amenity.toLowerCase().includes("charging")) return <Zap size={12} />;
  return null;
};

function SeatLayout({ totalSeats, availableSeats, selectedSeats, onToggle }: {
  totalSeats: number;
  availableSeats: number;
  selectedSeats: number[];
  onToggle: (seat: number) => void;
}) {
  const seatsPerRow = 4;
  const rows = Math.ceil(totalSeats / seatsPerRow);
  const bookedSeats = Array.from({ length: totalSeats - availableSeats }, (_, i) => i + 1);

  return (
    <div className="mt-4">
      <div className="flex gap-4 text-xs mb-3">
        <div className="flex items-center gap-1.5"><div className="w-4 h-4 rounded bg-muted border border-border" /> Available</div>
        <div className="flex items-center gap-1.5"><div className="w-4 h-4 rounded bg-primary" /> Selected</div>
        <div className="flex items-center gap-1.5"><div className="w-4 h-4 rounded bg-muted-foreground/30" /> Booked</div>
      </div>
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${seatsPerRow}, 1fr)` }}>
        {Array.from({ length: totalSeats }, (_, i) => i + 1).map(seat => {
          const isBooked = bookedSeats.includes(seat);
          const isSelected = selectedSeats.includes(seat);
          return (
            <button
              key={seat}
              data-testid={`seat-${seat}`}
              disabled={isBooked}
              onClick={() => onToggle(seat)}
              className={`h-8 rounded text-xs font-semibold transition-all border ${
                isBooked ? "bg-muted-foreground/20 border-transparent text-muted-foreground cursor-not-allowed" :
                isSelected ? "bg-primary text-primary-foreground border-primary shadow-[0_0_8px_rgba(212,175,55,0.5)]" :
                "bg-card border-border hover:border-primary/50 text-foreground hover:bg-primary/10"
              }`}
            >
              {seat}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function BusBooking() {
  const [searchParams, setSearchParams] = useState<SearchBusesParams>({ from: "", to: "", date: "" });
  const [searched, setSearched] = useState(false);
  const [selectedBus, setSelectedBus] = useState<SearchBusesResponseItem | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [passengerName, setPassengerName] = useState("");
  const [passengerPhone, setPassengerPhone] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState<{ bookingId: string; totalAmount: number } | null>(null);
  const { toast } = useToast();

  const { data: buses, isLoading } = useSearchBuses(
    searchParams,
    { query: { enabled: searched && !!searchParams.from && !!searchParams.to && !!searchParams.date, queryKey: getSearchBusesQueryKey(searchParams) } }
  );

  const createBooking = useCreateBooking();

  const handleSearch = () => {
    if (!searchParams.from || !searchParams.to || !searchParams.date) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }
    setSearched(true);
  };

  const toggleSeat = (seat: number) => {
    setSelectedSeats(prev => prev.includes(seat) ? prev.filter(s => s !== seat) : [...prev, seat]);
  };

  const handleBook = () => {
    if (!selectedBus || selectedSeats.length === 0 || !passengerName || !passengerPhone) {
      toast({ title: "Please fill all booking details", variant: "destructive" });
      return;
    }
    const input: BookingInput = {
      busId: selectedBus.id,
      passengerName,
      passengerPhone,
      seats: selectedSeats,
      journeyDate: searchParams.date,
    };
    createBooking.mutate({ data: input }, {
      onSuccess: (booking) => {
        setBookingSuccess({ bookingId: booking.bookingId, totalAmount: booking.totalAmount });
        setSelectedBus(null);
        setSelectedSeats([]);
      },
      onError: () => toast({ title: "Booking failed. Please try again.", variant: "destructive" }),
    });
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } }
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="booking" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary/20 via-transparent to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Bus size={16} /> Bus Booking
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">Perfect Bus</span></h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">Search from hundreds of routes and book your seat in minutes</p>
        </motion.div>

        {/* Search Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl p-6 mb-10 max-w-4xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">From</label>
              <select
                data-testid="input-from"
                value={searchParams.from}
                onChange={e => setSearchParams(p => ({ ...p, from: e.target.value }))}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary/60"
              >
                <option value="">Select city</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">To</label>
              <select
                data-testid="input-to"
                value={searchParams.to}
                onChange={e => setSearchParams(p => ({ ...p, to: e.target.value }))}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary/60"
              >
                <option value="">Select city</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Journey Date</label>
              <Input
                type="date"
                data-testid="input-date"
                value={searchParams.date}
                min={new Date().toISOString().split("T")[0]}
                onChange={e => setSearchParams(p => ({ ...p, date: e.target.value }))}
                className="bg-background border-border focus:border-primary/60 rounded-xl h-12"
              />
            </div>
          </div>
          <Button
            data-testid="button-search"
            onClick={handleSearch}
            size="lg"
            className="w-full mt-4 h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all"
          >
            Search Buses <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>

        {/* Results */}
        {isLoading && (
          <div className="space-y-4 max-w-4xl mx-auto">
            {[1, 2, 3].map(i => (
              <div key={i} className="glass-card rounded-2xl p-6 animate-pulse">
                <div className="h-6 bg-muted rounded w-1/3 mb-3" />
                <div className="h-4 bg-muted rounded w-1/2" />
              </div>
            ))}
          </div>
        )}

        {buses && buses.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">No buses found for this route and date.</div>
        )}

        {buses && buses.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4 max-w-4xl mx-auto"
          >
            {buses.map(bus => (
              <motion.div
                key={bus.id}
                variants={cardVariants}
                data-testid={`card-bus-${bus.id}`}
                className="glass-card rounded-2xl p-6 hover:border-primary/40 transition-all cursor-pointer group"
                onClick={() => { setSelectedBus(bus); setSelectedSeats([]); }}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{bus.name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${bus.busType === "AC" ? "bg-primary/20 text-primary" : "bg-secondary/30 text-secondary-foreground"}`}>
                        {bus.busType}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-semibold">{bus.seatType}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5"><MapPin size={14} className="text-primary" />{bus.from}</span>
                      <ChevronRight size={14} />
                      <span className="flex items-center gap-1.5"><MapPin size={14} className="text-primary" />{bus.to}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                      <span className="flex items-center gap-1.5"><Clock size={14} />{bus.departureTime} → {bus.arrivalTime}</span>
                      <span className="flex items-center gap-1.5"><Users size={14} />{bus.availableSeats} seats left</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {bus.amenities.map(a => (
                        <span key={a} className="flex items-center gap-1 text-xs bg-secondary/20 text-secondary-foreground px-2 py-0.5 rounded-full">
                          {amenityIcon(a)}{a}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-row md:flex-col items-center md:items-end gap-4 md:gap-1">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-primary fill-primary" />
                      <span className="font-bold text-sm">{bus.rating.toFixed(1)}</span>
                    </div>
                    <div className="text-2xl font-bold text-primary">Rs. {bus.price.toLocaleString()}</div>
                    <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">Select Seats</Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Seat Selection Modal */}
        <Dialog open={!!selectedBus} onOpenChange={() => { setSelectedBus(null); setSelectedSeats([]); }}>
          <DialogContent className="glass-card border-border max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-foreground text-xl">{selectedBus?.name}</DialogTitle>
            </DialogHeader>
            {selectedBus && (
              <div className="space-y-4">
                <SeatLayout
                  totalSeats={selectedBus.totalSeats}
                  availableSeats={selectedBus.availableSeats}
                  selectedSeats={selectedSeats}
                  onToggle={toggleSeat}
                />
                {selectedSeats.length > 0 && (
                  <div className="border-t border-border pt-4 space-y-3">
                    <p className="text-sm font-semibold text-muted-foreground">Passenger Details</p>
                    <Input data-testid="input-passenger-name" placeholder="Full Name" value={passengerName} onChange={e => setPassengerName(e.target.value)} />
                    <Input data-testid="input-passenger-phone" placeholder="Phone Number" value={passengerPhone} onChange={e => setPassengerPhone(e.target.value)} />
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground text-sm">{selectedSeats.length} seat(s) × Rs. {selectedBus.price}</span>
                      <span className="font-bold text-primary text-lg">Rs. {(selectedSeats.length * selectedBus.price).toLocaleString()}</span>
                    </div>
                    <Button
                      data-testid="button-confirm-booking"
                      onClick={handleBook}
                      disabled={createBooking.isPending}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                    >
                      {createBooking.isPending ? "Booking..." : "Confirm Booking"}
                    </Button>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Booking Success */}
        <Dialog open={!!bookingSuccess} onOpenChange={() => setBookingSuccess(null)}>
          <DialogContent className="glass-card border-border text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center gap-4 py-4">
              <CheckCircle size={56} className="text-primary" />
              <h3 className="text-2xl font-bold">Booking Confirmed!</h3>
              <p className="text-muted-foreground text-sm">Your booking ID: <span className="text-primary font-bold">{bookingSuccess?.bookingId}</span></p>
              <p className="font-bold text-xl text-primary">Rs. {bookingSuccess?.totalAmount.toLocaleString()}</p>
              <Button onClick={() => setBookingSuccess(null)} className="bg-primary text-primary-foreground">Done</Button>
            </motion.div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
