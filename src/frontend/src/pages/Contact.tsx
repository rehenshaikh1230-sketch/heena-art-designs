import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, CheckCircle, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useContact } from "../hooks/useContact";
import type { ContactFormData } from "../types";

const initialForm: ContactFormData = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
  eventDate: "",
};

export default function Contact() {
  const [form, setForm] = useState<ContactFormData>(initialForm);
  const { submit, isSubmitting, isSuccess, isError, reset } = useContact();

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submit(form);
    if (!isError) setForm(initialForm);
  };

  return (
    <div className="bg-background min-h-screen" data-ocid="contact.page">
      {/* Page Header */}
      <section
        className="bg-card border-b border-border py-16 text-center"
        data-ocid="contact.header.section"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-2">
            Get in Touch
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground">
            Contact Us
          </h1>
          <div className="section-divider w-24 mx-auto mt-5" />
          <p className="mt-5 text-base text-muted-foreground font-body max-w-xl mx-auto leading-relaxed">
            Ready to book your appointment or have questions? We'd love to hear
            from you.
          </p>
        </motion.div>
      </section>

      {/* Phone prominent CTA */}
      <section
        className="bg-primary text-primary-foreground"
        data-ocid="contact.phone_cta.section"
      >
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase opacity-75 font-body">
              Fastest way to reach us
            </p>
            <p className="font-display text-base font-bold mt-0.5">
              Call or WhatsApp for immediate response
            </p>
          </div>
          <a
            href="tel:7798338237"
            className="flex items-center gap-2.5 bg-primary-foreground/15 hover:bg-primary-foreground/25 border border-primary-foreground/30 px-7 py-3 rounded-sm font-display text-2xl font-bold transition-smooth"
            data-ocid="contact.header_call_button"
          >
            <Phone className="w-5 h-5" />
            77983 38237
          </a>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="py-16" data-ocid="contact.form.section">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info */}
          <motion.aside
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h2 className="font-display text-xl font-bold text-foreground mb-4">
                Contact Details
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground font-body mb-0.5">
                      Phone / WhatsApp
                    </p>
                    <a
                      href="tel:7798338237"
                      className="font-display text-xl font-bold text-primary hover:text-primary/80 transition-colors"
                      data-ocid="contact.info_phone_link"
                    >
                      77983 38237
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-sm p-5 shadow-gallery">
              <h3 className="font-display text-sm font-bold tracking-[0.1em] uppercase text-foreground mb-3">
                Services We Offer
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground font-body">
                {[
                  "Bridal Mehndi",
                  "Festive Designs",
                  "Arabic Patterns",
                  "Corporate Events",
                  "Guest Mehndi",
                  "Workshop Sessions",
                ].map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-primary" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-secondary/60 border border-border rounded-sm p-5">
              <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground font-body mb-1">
                Availability
              </p>
              <p className="text-sm text-foreground font-body leading-relaxed">
                We accept bookings throughout the year. Bridal slots fill up
                quickly — please enquire at least 1-2 months in advance for
                wedding bookings.
              </p>
            </div>
          </motion.aside>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {isSuccess ? (
              <div
                className="flex flex-col items-center justify-center text-center py-16 bg-card border border-border rounded-sm shadow-gallery"
                data-ocid="contact.success_state"
              >
                <CheckCircle className="w-12 h-12 text-primary mb-4" />
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  Message Sent!
                </h3>
                <p className="text-muted-foreground font-body max-w-sm mb-6">
                  Thank you for reaching out. We'll get back to you shortly. You
                  can also call us directly at{" "}
                  <a
                    href="tel:7798338237"
                    className="text-primary font-semibold"
                  >
                    77983 38237
                  </a>
                  .
                </p>
                <Button
                  variant="outline"
                  onClick={reset}
                  data-ocid="contact.send_another_button"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-card border border-border rounded-sm p-7 shadow-gallery space-y-5"
                data-ocid="contact.form"
              >
                <h2 className="font-display text-xl font-bold text-foreground">
                  Send Us a Message
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="name"
                      className="text-xs tracking-[0.1em] uppercase font-body"
                    >
                      Your Name
                    </Label>
                    <Input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      data-ocid="contact.name.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="phone"
                      className="text-xs tracking-[0.1em] uppercase font-body"
                    >
                      Phone / WhatsApp
                    </Label>
                    <Input
                      id="phone"
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      placeholder="Your number"
                      data-ocid="contact.phone.input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="email"
                      className="text-xs tracking-[0.1em] uppercase font-body"
                    >
                      Email (optional)
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="your@email.com"
                      data-ocid="contact.email.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="eventDate"
                      className="text-xs tracking-[0.1em] uppercase font-body"
                    >
                      Event Date
                    </Label>
                    <Input
                      id="eventDate"
                      type="date"
                      value={form.eventDate}
                      onChange={(e) =>
                        handleChange("eventDate", e.target.value)
                      }
                      data-ocid="contact.event_date.input"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="service"
                    className="text-xs tracking-[0.1em] uppercase font-body"
                  >
                    Service Required
                  </Label>
                  <Select
                    value={form.service}
                    onValueChange={(v) => handleChange("service", v)}
                  >
                    <SelectTrigger
                      id="service"
                      data-ocid="contact.service.select"
                    >
                      <SelectValue placeholder="Select a service…" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bridal">Bridal Mehndi</SelectItem>
                      <SelectItem value="festive">Festive Designs</SelectItem>
                      <SelectItem value="arabic">Arabic Patterns</SelectItem>
                      <SelectItem value="corporate">Corporate Event</SelectItem>
                      <SelectItem value="guest">Guest Mehndi</SelectItem>
                      <SelectItem value="workshop">Workshop</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="message"
                    className="text-xs tracking-[0.1em] uppercase font-body"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Tell us about your event, design preferences, or any questions…"
                    data-ocid="contact.message.textarea"
                  />
                </div>

                {isError && (
                  <div
                    className="flex items-center gap-2 text-sm text-destructive"
                    data-ocid="contact.error_state"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    Something went wrong. Please try again or call us at 77983
                    38237.
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full"
                  data-ocid="contact.submit_button"
                >
                  {isSubmitting ? "Sending…" : "Send Message"}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
