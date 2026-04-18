import { r as reactExports, j as jsxRuntimeExports } from "./index-QDkMlq-r.js";
import { m as motion } from "./proxy-CesirmAJ.js";
const allPortfolio = [
  {
    id: 1,
    title: "The Royal Bride",
    description: "Intricate full bridal design for hands and feet with peacock motifs",
    category: "bridal",
    image: "/assets/generated/portfolio-bridal-royal.dim_800x600.jpg"
  },
  {
    id: 2,
    title: "Festive Harmony",
    description: "Elegant festive patterns for Eid and Diwali celebrations",
    category: "festive",
    image: "/assets/generated/portfolio-festive.dim_800x600.jpg"
  },
  {
    id: 3,
    title: "Intense Floral",
    description: "Detailed Arabic floral with fine line artistry",
    category: "arabic",
    image: "/assets/generated/portfolio-arabic-floral.dim_800x600.jpg"
  },
  {
    id: 4,
    title: "Trictive Motifs",
    description: "Traditional geometric motifs for hands and feet",
    category: "bridal",
    image: "/assets/generated/portfolio-bridal-geometric.dim_800x600.jpg"
  },
  {
    id: 5,
    title: "Modern Fusion",
    description: "Contemporary Indo-Arabic fusion designs for the modern bride",
    category: "indo-arabic",
    image: "/assets/generated/portfolio-indo-arabic.dim_800x600.jpg"
  },
  {
    id: 6,
    title: "Golden Vines",
    description: "Sweeping vine and leaf patterns with intricate detail",
    category: "arabic",
    image: "/assets/generated/portfolio-arabic-floral.dim_800x600.jpg"
  },
  {
    id: 7,
    title: "Celebration Fingers",
    description: "Minimalist finger designs perfect for engagement ceremonies",
    category: "modern",
    image: "/assets/generated/portfolio-modern-minimal.dim_800x600.jpg"
  },
  {
    id: 8,
    title: "Bridal Masterpiece",
    description: "Full sleeve bridal design with traditional motifs and storytelling",
    category: "bridal",
    image: "/assets/generated/portfolio-bridal-royal.dim_800x600.jpg"
  },
  {
    id: 9,
    title: "Festive Peacock",
    description: "Iconic peacock design for festive and wedding guests",
    category: "festive",
    image: "/assets/generated/portfolio-festive.dim_800x600.jpg"
  }
];
const categories = [
  { key: "all", label: "All" },
  { key: "bridal", label: "Bridal" },
  { key: "festive", label: "Festive" },
  { key: "arabic", label: "Arabic" },
  { key: "indo-arabic", label: "Indo-Arabic" },
  { key: "modern", label: "Modern" }
];
function Portfolio() {
  const [activeCategory, setActiveCategory] = reactExports.useState("all");
  const filtered = activeCategory === "all" ? allPortfolio : allPortfolio.filter((p) => p.category === activeCategory);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", "data-ocid": "portfolio.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-card border-b border-border py-16 text-center",
        "data-ocid": "portfolio.header.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.3em] uppercase text-primary font-body mb-2", children: "Our Work" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-6xl font-bold text-foreground", children: "Mehndi Portfolio" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "section-divider w-24 mx-auto mt-5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-base text-muted-foreground font-body max-w-xl mx-auto leading-relaxed", children: "Each design is a unique creation, crafted with care and precision. Browse our gallery to find inspiration for your special occasion." })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-background border-b border-border sticky top-16 z-30",
        "data-ocid": "portfolio.filter.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 py-3 flex gap-2 overflow-x-auto scrollbar-none", children: categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveCategory(cat.key),
            className: `shrink-0 px-5 py-2 rounded-sm text-xs tracking-[0.15em] uppercase font-body font-semibold transition-smooth ${activeCategory === cat.key ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground hover:bg-secondary"}`,
            "data-ocid": `portfolio.filter.${cat.key}.tab`,
            children: cat.label
          },
          cat.key
        )) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12", "data-ocid": "portfolio.gallery.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
          "data-ocid": "portfolio.gallery.list",
          children: filtered.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4, delay: Math.min(i * 0.07, 0.4) },
              className: "group bg-card border border-border rounded-sm overflow-hidden shadow-gallery hover:shadow-gallery-lg transition-smooth",
              "data-ocid": `portfolio.item.${i + 1}`,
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
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-bold tracking-[0.1em] uppercase text-foreground", children: item.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-[9px] tracking-[0.15em] uppercase bg-secondary text-secondary-foreground px-2 py-0.5 rounded-sm font-body", children: item.category })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-sm text-muted-foreground font-body leading-relaxed", children: item.description })
                ] })
              ]
            },
            item.id
          ))
        }
      ),
      filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-20",
          "data-ocid": "portfolio.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl text-muted-foreground mb-2", children: "No designs in this category yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: "Check back soon or browse all designs." })
          ]
        }
      )
    ] }) })
  ] });
}
export {
  Portfolio as default
};
