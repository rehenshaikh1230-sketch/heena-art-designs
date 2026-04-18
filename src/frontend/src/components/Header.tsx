import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "@tanstack/react-router";
import { LogIn, LogOut, Menu, Phone, User, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isLoggedIn, isLoggingIn, shortPrincipal, login, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-card border-b border-border shadow-gallery"
          : "bg-card/95 backdrop-blur-sm border-b border-border/50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          className="flex flex-col leading-none group shrink-0"
          data-ocid="brand.link"
        >
          <span className="font-display text-base font-bold tracking-[0.18em] uppercase text-foreground group-hover:text-primary transition-colors duration-200">
            Heena Art Designs
          </span>
          <span className="text-[9px] tracking-[0.22em] uppercase text-primary/70 font-body">
            by Firdous Shaikh
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-6 lg:gap-8"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-xs tracking-[0.15em] uppercase font-body font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
              activeProps={{
                className:
                  "text-xs tracking-[0.15em] uppercase font-body font-medium text-primary",
              }}
              data-ocid={`nav.${link.label.toLowerCase()}.link`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side: Sign In + Phone CTA */}
        <div className="hidden md:flex items-center gap-3">
          {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 bg-muted rounded-sm"
                data-ocid="header.user_badge"
              >
                <User className="w-3 h-3 text-primary" />
                <span className="text-xs font-body text-muted-foreground tracking-wide">
                  {shortPrincipal}
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={signOut}
                className="text-xs tracking-[0.1em] uppercase h-8 px-3 gap-1.5 border-border text-muted-foreground hover:text-foreground"
                data-ocid="header.signout_button"
              >
                <LogOut className="w-3 h-3" />
                Sign Out
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={login}
              disabled={isLoggingIn}
              className="text-xs tracking-[0.1em] uppercase h-8 px-3 gap-1.5 border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
              data-ocid="header.signin_button"
            >
              <LogIn className="w-3 h-3" />
              {isLoggingIn ? "Signing in…" : "Sign In"}
            </Button>
          )}
          <a
            href="tel:7798338237"
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-sm text-xs tracking-[0.12em] uppercase font-body font-semibold hover:bg-primary/90 transition-smooth shadow-gallery"
            data-ocid="header.call_button"
          >
            <Phone className="w-3.5 h-3.5" />
            77983 38237
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          data-ocid="header.hamburger_button"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="md:hidden bg-card border-t border-border px-6 py-4 flex flex-col gap-4"
          data-ocid="header.mobile_menu"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-xs tracking-[0.15em] uppercase font-body font-medium text-muted-foreground hover:text-foreground transition-colors"
              activeProps={{
                className:
                  "text-xs tracking-[0.15em] uppercase font-body font-medium text-primary",
              }}
              onClick={() => setMenuOpen(false)}
              data-ocid={`mobile.nav.${link.label.toLowerCase()}.link`}
            >
              {link.label}
            </Link>
          ))}

          {/* Mobile sign in / out */}
          {isLoggedIn ? (
            <div className="flex flex-col gap-2 pt-1 border-t border-border">
              <div className="flex items-center gap-2 text-xs text-muted-foreground font-body">
                <User className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{shortPrincipal}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  signOut();
                  setMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 border border-border px-4 py-2.5 rounded-sm text-xs tracking-[0.1em] uppercase font-body font-semibold text-muted-foreground hover:text-foreground transition-colors"
                data-ocid="mobile.signout_button"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                login();
                setMenuOpen(false);
              }}
              disabled={isLoggingIn}
              className="flex items-center justify-center gap-2 border border-primary/50 text-primary px-4 py-2.5 rounded-sm text-xs tracking-[0.1em] uppercase font-body font-semibold hover:bg-primary hover:text-primary-foreground transition-smooth"
              data-ocid="mobile.signin_button"
            >
              <LogIn className="w-3.5 h-3.5" />
              {isLoggingIn ? "Signing in…" : "Sign In with Internet Identity"}
            </button>
          )}

          <a
            href="tel:7798338237"
            className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-sm text-xs tracking-[0.12em] uppercase font-body font-semibold mt-1"
            data-ocid="mobile.call_button"
          >
            <Phone className="w-3.5 h-3.5" />
            Call: 77983 38237
          </a>
        </div>
      )}
    </header>
  );
}
