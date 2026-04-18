import { c as createLucideIcon, j as jsxRuntimeExports, P as Phone, L as Link } from "./index-QDkMlq-r.js";
import { m as motion } from "./proxy-CesirmAJ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
const featuredPortfolio = [
  {
    id: 1,
    title: "The Royal Bride",
    description: "Intricate bridal design for hands and feet",
    category: "bridal",
    image: "/assets/generated/portfolio-bridal-royal.dim_800x600.jpg"
  },
  {
    id: 2,
    title: "Festive Harmony",
    description: "Elegant festive patterns for all occasions",
    category: "festive",
    image: "/assets/generated/portfolio-festive.dim_800x600.jpg"
  },
  {
    id: 3,
    title: "Intense Floral",
    description: "Detailed floral motifs with fine line artistry",
    category: "arabic",
    image: "/assets/generated/portfolio-arabic-floral.dim_800x600.jpg"
  }
];
const services = [
  {
    title: "Bridal Mehndi",
    description: "Full bridal sets with intricate traditional and contemporary designs for the most special day.",
    icon: "✦"
  },
  {
    title: "Festive Designs",
    description: "Beautiful patterns for Eid, Diwali, Navratri, and all festive celebrations.",
    icon: "❋"
  },
  {
    title: "Arabic Patterns",
    description: "Flowing, bold Arabic-style designs with fine detailing and modern sensibility.",
    icon: "◆"
  },
  {
    title: "Corporate Events",
    description: "Live mehndi sessions for corporate events, product launches, and brand activations.",
    icon: "◈"
  }
];
const testimonials = [
  {
    name: "Priya Sharma",
    role: "Bride",
    quote: "Absolutely stunning work! The bridal mehndi was beyond my expectations. Every detail was perfect."
  },
  {
    name: "Ritu Agarwal",
    role: "Event Host",
    quote: "Heena Art Designs was the highlight of our Diwali party. Guests were amazed by the intricate patterns."
  },
  {
    name: "Meena Patel",
    role: "Bride's Mother",
    quote: "Professional, creative, and so talented. The designs lasted beautifully for the entire wedding weekend."
  }
];
function Home() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "home.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-[92vh] flex items-end overflow-hidden",
        "data-ocid": "home.hero.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/generated/hero-mehndi-bridal.dim_1400x900.jpg",
              alt: "Heena Art Designs — Traditional Mehndi Artistry",
              className: "absolute inset-0 w-full h-full object-cover object-center"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hero-overlay absolute inset-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 w-full max-w-7xl mx-auto px-6 pb-16 md:pb-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 32 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.3em] uppercase text-primary-foreground/70 mb-3 font-body", children: "Traditional Artistry · Contemporary Vision" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground leading-[0.92] tracking-tight mb-5", children: [
                  "Heena Art",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  "Designs"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base md:text-lg font-body text-primary-foreground/80 max-w-md mb-8 leading-relaxed", children: "Celebrating traditional artistry through mehndi — crafted for brides, festive occasions, and every beautiful moment." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: "tel:7798338237",
                      className: "flex items-center gap-2.5 bg-primary text-primary-foreground px-6 py-3.5 rounded-sm font-body text-sm font-semibold tracking-[0.1em] uppercase shadow-gallery-lg hover:bg-primary/90 transition-smooth",
                      "data-ocid": "hero.call_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }),
                        "Book: 77983 38237"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Link,
                    {
                      to: "/portfolio",
                      className: "flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground font-body text-sm tracking-[0.1em] uppercase transition-colors",
                      "data-ocid": "hero.portfolio_link",
                      children: [
                        "View Portfolio ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                      ]
                    }
                  )
                ] })
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-secondary border-b border-border",
        "data-ocid": "home.phone_banner.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.2em] uppercase text-muted-foreground font-body", children: "Call or WhatsApp for orders & appointments" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: "tel:7798338237",
              className: "flex items-center gap-2 font-display text-xl font-bold text-primary hover:text-primary/80 transition-colors",
              "data-ocid": "phone_banner.call_link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }),
                "77983 38237"
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 bg-background",
        "data-ocid": "home.portfolio.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.3em] uppercase text-primary font-body mb-2", children: "Featured Works" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-5xl font-bold text-foreground leading-tight", children: "Explore Our Mehndi Portfolio" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "section-divider w-24 mx-auto mt-5" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
              "data-ocid": "home.portfolio.list",
              children: featuredPortfolio.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.5, delay: i * 0.1 },
                  className: "group bg-card border border-border rounded-sm overflow-hidden shadow-gallery hover:shadow-gallery-lg transition-smooth",
                  "data-ocid": `home.portfolio.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/3] overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: item.image,
                        alt: item.title,
                        className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-bold tracking-[0.08em] uppercase text-foreground mb-1", children: item.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body leading-relaxed", children: item.description })
                    ] })
                  ]
                },
                item.id
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/portfolio",
              className: "inline-flex items-center gap-2 border border-primary text-primary px-7 py-3 rounded-sm text-xs tracking-[0.15em] uppercase font-body font-semibold hover:bg-primary hover:text-primary-foreground transition-smooth",
              "data-ocid": "home.view_all_portfolio.button",
              children: [
                "View Full Portfolio ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
              ]
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-muted/30", "data-ocid": "home.services.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.3em] uppercase text-primary font-body mb-2", children: "What We Offer" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-5xl font-bold text-foreground", children: "Our Services" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "section-divider w-24 mx-auto mt-5" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: services.map((service, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.4, delay: i * 0.1 },
          className: "bg-card p-6 rounded-sm border border-border shadow-gallery hover:shadow-gallery-lg transition-smooth text-center",
          "data-ocid": `home.service.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl text-primary block mb-4", children: service.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-bold tracking-[0.12em] uppercase text-foreground mb-2", children: service.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body leading-relaxed", children: service.description })
          ]
        },
        service.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 bg-background",
        "data-ocid": "home.testimonials.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.3em] uppercase text-primary font-body mb-2", children: "Client Love" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-5xl font-bold text-foreground", children: "What Our Clients Say" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "section-divider w-24 mx-auto mt-5" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: testimonials.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: {
                opacity: 0,
                x: i === 0 ? -16 : i === 2 ? 16 : 0,
                y: i === 1 ? 16 : 0
              },
              whileInView: { opacity: 1, x: 0, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: i * 0.12 },
              className: "bg-card p-7 rounded-sm border border-border shadow-gallery",
              "data-ocid": `home.testimonial.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 mb-4", children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: "w-3.5 h-3.5 fill-primary text-primary"
                  },
                  star
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground font-body leading-relaxed italic mb-5", children: [
                  '"',
                  t.quote,
                  '"'
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm font-bold tracking-[0.08em] text-foreground", children: t.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t.role })
                ] })
              ]
            },
            t.name
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-primary text-primary-foreground py-16",
        "data-ocid": "home.cta.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.3em] uppercase opacity-70 font-body mb-3", children: "Ready to Book?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-5xl font-bold mb-4", children: "Let's Create Something Beautiful Together" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base opacity-80 font-body max-w-md mx-auto mb-8", children: "Call or WhatsApp us to discuss your design, check availability, and secure your appointment." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: "tel:7798338237",
                  className: "inline-flex items-center gap-3 bg-primary-foreground/15 hover:bg-primary-foreground/25 border border-primary-foreground/40 px-8 py-4 rounded-sm font-display text-2xl font-bold tracking-wide transition-smooth",
                  "data-ocid": "cta.call_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-5 h-5" }),
                    "77983 38237"
                  ]
                }
              )
            ]
          }
        ) })
      }
    )
  ] });
}
export {
  Home as default
};
