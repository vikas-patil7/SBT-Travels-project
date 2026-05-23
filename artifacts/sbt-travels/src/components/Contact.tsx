import { motion } from "framer-motion";
import { useCreateInquiry } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import type { InquiryInput } from "@workspace/api-client-react";

export function Contact() {
  const createInquiry = useCreateInquiry();
  const { toast } = useToast();
  const [form, setForm] = useState<InquiryInput>({ name: "", phone: "", email: null, subject: null, message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      toast({ title: "Please fill required fields", variant: "destructive" });
      return;
    }
    createInquiry.mutate({ data: form }, {
      onSuccess: () => {
        toast({ title: "Message sent!", description: "We will get back to you within 24 hours." });
        setForm({ name: "", phone: "", email: null, subject: null, message: "" });
      },
      onError: () => toast({ title: "Failed to send message", variant: "destructive" }),
    });
  };

  return (
    <section id="contact" className="py-24 bg-card/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Phone size={16} /> Contact
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg">We are here to help you plan your perfect journey</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-2xl p-6 space-y-5">
              <h3 className="text-xl font-bold text-foreground">Shri Basaveshwara Travels</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Office Address</p>
                    <p className="text-sm text-muted-foreground">Kempegowda Bus Station, Bangalore<br />Karnataka - 560009, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Phone</p>
                    <p className="text-sm text-muted-foreground">+91 99999 99999<br />+91 88888 88888</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Email</p>
                    <p className="text-sm text-muted-foreground">info@sbtravels.com<br />support@sbtravels.com</p>
                  </div>
                </div>
              </div>
            </div>

            <Button
              onClick={() => window.open("https://wa.me/919999999999?text=Hello%2C%20I%20want%20to%20book%20a%20bus%20ticket.", "_blank")}
              className="w-full h-14 bg-[#25D366] text-white hover:bg-[#1ebe5c] font-semibold text-base shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:shadow-[0_0_30px_rgba(37,211,102,0.5)] transition-all"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Book on WhatsApp — Instant Confirmation
            </Button>

            {/* Map placeholder */}
            <div className="glass-card rounded-2xl overflow-hidden h-48">
              <div className="w-full h-full bg-gradient-to-br from-secondary/20 to-background flex items-center justify-center relative">
                <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 200">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <line key={`h${i}`} x1="0" y1={i * 20} x2="400" y2={i * 20} stroke="currentColor" strokeWidth="1" />
                  ))}
                  {Array.from({ length: 20 }).map((_, i) => (
                    <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="200" stroke="currentColor" strokeWidth="1" />
                  ))}
                </svg>
                <div className="relative z-10 text-center">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mx-auto mb-2 shadow-[0_0_20px_rgba(212,175,55,0.7)]">
                    <MapPin size={16} className="text-primary-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">Kempegowda Bus Station, Bangalore</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-7 space-y-4">
              <h3 className="text-xl font-bold text-foreground mb-2">Send an Inquiry</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Full Name *</label>
                  <Input
                    data-testid="input-contact-name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className="bg-background border-border focus:border-primary/60 rounded-xl"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Phone *</label>
                  <Input
                    data-testid="input-contact-phone"
                    placeholder="+91 XXXXX XXXXX"
                    value={form.phone}
                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    className="bg-background border-border focus:border-primary/60 rounded-xl"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Email</label>
                <Input
                  data-testid="input-contact-email"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email || ""}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value || null }))}
                  className="bg-background border-border focus:border-primary/60 rounded-xl"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Subject</label>
                <select
                  data-testid="select-contact-subject"
                  value={form.subject || ""}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value || null }))}
                  className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-foreground focus:outline-none focus:border-primary/60"
                >
                  <option value="">Select subject</option>
                  <option value="Bus Booking">Bus Booking</option>
                  <option value="Parcel Tracking">Parcel Tracking</option>
                  <option value="Tour Package">Tour Package</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Message *</label>
                <textarea
                  data-testid="input-contact-message"
                  placeholder="How can we help you?"
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  rows={4}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary/60 resize-none"
                />
              </div>
              <Button
                data-testid="button-send-inquiry"
                type="submit"
                disabled={createInquiry.isPending}
                className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all"
              >
                {createInquiry.isPending ? "Sending..." : (
                  <><Send size={16} className="mr-2" />Send Message</>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
