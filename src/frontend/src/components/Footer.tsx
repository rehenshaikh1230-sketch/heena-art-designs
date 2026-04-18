import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Phone } from "lucide-react";

const year = new Date().getFullYear();
const hostname =
  typeof window !== "undefined"
    ? encodeURIComponent(window.location.hostname)
    : "";
const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`;

export function Footer() {
  return (
    <footer
      className="bg-card border-t border-border"
      data-ocid="footer.section"
    >
      {/* Phone CTA Banner */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-display text-xs tracking-[0.22em] uppercase opacity-80">
              Book Your Appointment
            </p>
            <p className="font-display text-xl font-bold tracking-[0.06em] mt-0.5">
              Call or WhatsApp for Orders
            </p>
          </div>
          <a
            href="tel:7798338237"
            className="flex items-center gap-3 bg-primary-foreground/15 hover:bg-primary-foreground/25 border border-primary-foreground/30 px-6 py-3 rounded-sm transition-smooth"
            data-ocid="footer.call_button"
          >
            <Phone className="w-4 h-4" />
            <span className="font-display text-xl font-bold tracking-[0.04em]">
              77983 38237
            </span>
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Brand column */}
          <div>
            <p className="font-display text-base font-bold tracking-[0.18em] uppercase text-foreground">
              Heena Art Designs
            </p>
            <p className="font-body text-xs tracking-[0.22em] text-primary mt-0.5 mb-0.5">
              by Firdous Shaikh
            </p>
            <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
              Traditional Mehndi Artistry
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Celebrating the timeless beauty of traditional and contemporary
              mehndi art for every occasion.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs tracking-[0.2em] uppercase font-semibold text-foreground mb-4">
              Navigate
            </p>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-ocid={`footer.nav.${link.label.toLowerCase()}.link`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs tracking-[0.2em] uppercase font-semibold text-foreground mb-4">
              Get in Touch
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:7798338237"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
                data-ocid="footer.phone_link"
              >
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span className="font-semibold tracking-wide">77983 38237</span>
              </a>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Available for bridal, festive, and corporate bookings. Call or
                WhatsApp for enquiries.
              </p>
              <div className="flex gap-3 mt-1">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-2 rounded-full bg-muted hover:bg-accent hover:text-accent-foreground transition-smooth"
                  data-ocid="footer.instagram_link"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="p-2 rounded-full bg-muted hover:bg-accent hover:text-accent-foreground transition-smooth"
                  data-ocid="footer.facebook_link"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            © {year} Heena Art Designs · Firdous Shaikh. All rights reserved.
          </p>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Built with love using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
