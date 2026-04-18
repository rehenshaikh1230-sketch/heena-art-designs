import { Link } from "@tanstack/react-router";
import { ChevronRight, Phone, Star } from "lucide-react";
import { motion } from "motion/react";
import type { PortfolioItem } from "../types";

const featuredPortfolio: PortfolioItem[] = [
  {
    id: 1,
    title: "The Royal Bride",
    description: "Intricate bridal design for hands and feet",
    category: "bridal",
    image: "/assets/generated/portfolio-bridal-royal.dim_800x600.jpg",
  },
  {
    id: 2,
    title: "Festive Harmony",
    description: "Elegant festive patterns for all occasions",
    category: "festive",
    image: "/assets/generated/portfolio-festive.dim_800x600.jpg",
  },
  {
    id: 3,
    title: "Intense Floral",
    description: "Detailed floral motifs with fine line artistry",
    category: "arabic",
    image: "/assets/generated/portfolio-arabic-floral.dim_800x600.jpg",
  },
];

const services = [
  {
    title: "Bridal Mehndi",
    description:
      "Full bridal sets with intricate traditional and contemporary designs for the most special day.",
    icon: "✦",
  },
  {
    title: "Festive Designs",
    description:
      "Beautiful patterns for Eid, Diwali, Navratri, and all festive celebrations.",
    icon: "❋",
  },
  {
    title: "Arabic Patterns",
    description:
      "Flowing, bold Arabic-style designs with fine detailing and modern sensibility.",
    icon: "◆",
  },
  {
    title: "Corporate Events",
    description:
      "Live mehndi sessions for corporate events, product launches, and brand activations.",
    icon: "◈",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Bride",
    quote:
      "Absolutely stunning work! The bridal mehndi was beyond my expectations. Every detail was perfect.",
  },
  {
    name: "Ritu Agarwal",
    role: "Event Host",
    quote:
      "Heena Art Designs was the highlight of our Diwali party. Guests were amazed by the intricate patterns.",
  },
  {
    name: "Meena Patel",
    role: "Bride's Mother",
    quote:
      "Professional, creative, and so talented. The designs lasted beautifully for the entire wedding weekend.",
  },
];

export default function Home() {
  return (
    <div data-ocid="home.page">
      {/* Hero */}
      <section
        className="relative min-h-[92vh] flex items-end overflow-hidden"
        data-ocid="home.hero.section"
      >
        <img
          src="/assets/generated/hero-mehndi-bridal.dim_1400x900.jpg"
          alt="Heena Art Designs — Traditional Mehndi Artistry"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-16 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-primary-foreground/70 mb-3 font-body">
              Traditional Artistry · Contemporary Vision
            </p>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground leading-[0.92] tracking-tight mb-5">
              Heena Art
              <br />
              Designs
            </h1>
            <p className="text-base md:text-lg font-body text-primary-foreground/80 max-w-md mb-8 leading-relaxed">
              Celebrating traditional artistry through mehndi — crafted for
              brides, festive occasions, and every beautiful moment.
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <a
                href="tel:7798338237"
                className="flex items-center gap-2.5 bg-primary text-primary-foreground px-6 py-3.5 rounded-sm font-body text-sm font-semibold tracking-[0.1em] uppercase shadow-gallery-lg hover:bg-primary/90 transition-smooth"
                data-ocid="hero.call_button"
              >
                <Phone className="w-4 h-4" />
                Book: 77983 38237
              </a>
              <Link
                to="/portfolio"
                className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground font-body text-sm tracking-[0.1em] uppercase transition-colors"
                data-ocid="hero.portfolio_link"
              >
                View Portfolio <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Phone prominently below hero */}
      <section
        className="bg-secondary border-b border-border"
        data-ocid="home.phone_banner.section"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6">
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body">
            Call or WhatsApp for orders &amp; appointments
          </p>
          <a
            href="tel:7798338237"
            className="flex items-center gap-2 font-display text-xl font-bold text-primary hover:text-primary/80 transition-colors"
            data-ocid="phone_banner.call_link"
          >
            <Phone className="w-4 h-4" />
            77983 38237
          </a>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section
        className="py-20 bg-background"
        data-ocid="home.portfolio.section"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-2">
              Featured Works
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground leading-tight">
              Explore Our Mehndi Portfolio
            </h2>
            <div className="section-divider w-24 mx-auto mt-5" />
          </motion.div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="home.portfolio.list"
          >
            {featuredPortfolio.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-card border border-border rounded-sm overflow-hidden shadow-gallery hover:shadow-gallery-lg transition-smooth"
                data-ocid={`home.portfolio.item.${i + 1}`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-bold tracking-[0.08em] uppercase text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 border border-primary text-primary px-7 py-3 rounded-sm text-xs tracking-[0.15em] uppercase font-body font-semibold hover:bg-primary hover:text-primary-foreground transition-smooth"
              data-ocid="home.view_all_portfolio.button"
            >
              View Full Portfolio <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-muted/30" data-ocid="home.services.section">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-2">
              What We Offer
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
              Our Services
            </h2>
            <div className="section-divider w-24 mx-auto mt-5" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card p-6 rounded-sm border border-border shadow-gallery hover:shadow-gallery-lg transition-smooth text-center"
                data-ocid={`home.service.item.${i + 1}`}
              >
                <span className="text-3xl text-primary block mb-4">
                  {service.icon}
                </span>
                <h3 className="font-display text-sm font-bold tracking-[0.12em] uppercase text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="py-20 bg-background"
        data-ocid="home.testimonials.section"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-2">
              Client Love
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
              What Our Clients Say
            </h2>
            <div className="section-divider w-24 mx-auto mt-5" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{
                  opacity: 0,
                  x: i === 0 ? -16 : i === 2 ? 16 : 0,
                  y: i === 1 ? 16 : 0,
                }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="bg-card p-7 rounded-sm border border-border shadow-gallery"
                data-ocid={`home.testimonial.item.${i + 1}`}
              >
                <div className="flex gap-0.5 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-3.5 h-3.5 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-sm text-foreground font-body leading-relaxed italic mb-5">
                  "{t.quote}"
                </p>
                <div>
                  <p className="font-display text-sm font-bold tracking-[0.08em] text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="bg-primary text-primary-foreground py-16"
        data-ocid="home.cta.section"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase opacity-70 font-body mb-3">
              Ready to Book?
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Let's Create Something Beautiful Together
            </h2>
            <p className="text-base opacity-80 font-body max-w-md mx-auto mb-8">
              Call or WhatsApp us to discuss your design, check availability,
              and secure your appointment.
            </p>
            <a
              href="tel:7798338237"
              className="inline-flex items-center gap-3 bg-primary-foreground/15 hover:bg-primary-foreground/25 border border-primary-foreground/40 px-8 py-4 rounded-sm font-display text-2xl font-bold tracking-wide transition-smooth"
              data-ocid="cta.call_button"
            >
              <Phone className="w-5 h-5" />
              77983 38237
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
