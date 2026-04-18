import { motion } from "motion/react";
import { useState } from "react";
import type { PortfolioItem } from "../types";

const allPortfolio: PortfolioItem[] = [
  {
    id: 1,
    title: "The Royal Bride",
    description:
      "Intricate full bridal design for hands and feet with peacock motifs",
    category: "bridal",
    image: "/assets/generated/portfolio-bridal-royal.dim_800x600.jpg",
  },
  {
    id: 2,
    title: "Festive Harmony",
    description: "Elegant festive patterns for Eid and Diwali celebrations",
    category: "festive",
    image: "/assets/generated/portfolio-festive.dim_800x600.jpg",
  },
  {
    id: 3,
    title: "Intense Floral",
    description: "Detailed Arabic floral with fine line artistry",
    category: "arabic",
    image: "/assets/generated/portfolio-arabic-floral.dim_800x600.jpg",
  },
  {
    id: 4,
    title: "Trictive Motifs",
    description: "Traditional geometric motifs for hands and feet",
    category: "bridal",
    image: "/assets/generated/portfolio-bridal-geometric.dim_800x600.jpg",
  },
  {
    id: 5,
    title: "Modern Fusion",
    description: "Contemporary Indo-Arabic fusion designs for the modern bride",
    category: "indo-arabic",
    image: "/assets/generated/portfolio-indo-arabic.dim_800x600.jpg",
  },
  {
    id: 6,
    title: "Golden Vines",
    description: "Sweeping vine and leaf patterns with intricate detail",
    category: "arabic",
    image: "/assets/generated/portfolio-arabic-floral.dim_800x600.jpg",
  },
  {
    id: 7,
    title: "Celebration Fingers",
    description: "Minimalist finger designs perfect for engagement ceremonies",
    category: "modern",
    image: "/assets/generated/portfolio-modern-minimal.dim_800x600.jpg",
  },
  {
    id: 8,
    title: "Bridal Masterpiece",
    description:
      "Full sleeve bridal design with traditional motifs and storytelling",
    category: "bridal",
    image: "/assets/generated/portfolio-bridal-royal.dim_800x600.jpg",
  },
  {
    id: 9,
    title: "Festive Peacock",
    description: "Iconic peacock design for festive and wedding guests",
    category: "festive",
    image: "/assets/generated/portfolio-festive.dim_800x600.jpg",
  },
];

const categories: { key: "all" | PortfolioItem["category"]; label: string }[] =
  [
    { key: "all", label: "All" },
    { key: "bridal", label: "Bridal" },
    { key: "festive", label: "Festive" },
    { key: "arabic", label: "Arabic" },
    { key: "indo-arabic", label: "Indo-Arabic" },
    { key: "modern", label: "Modern" },
  ];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<
    "all" | PortfolioItem["category"]
  >("all");

  const filtered =
    activeCategory === "all"
      ? allPortfolio
      : allPortfolio.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-background min-h-screen" data-ocid="portfolio.page">
      {/* Page Header */}
      <section
        className="bg-card border-b border-border py-16 text-center"
        data-ocid="portfolio.header.section"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-2">
            Our Work
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground">
            Mehndi Portfolio
          </h1>
          <div className="section-divider w-24 mx-auto mt-5" />
          <p className="mt-5 text-base text-muted-foreground font-body max-w-xl mx-auto leading-relaxed">
            Each design is a unique creation, crafted with care and precision.
            Browse our gallery to find inspiration for your special occasion.
          </p>
        </motion.div>
      </section>

      {/* Filter Tabs */}
      <section
        className="bg-background border-b border-border sticky top-16 z-30"
        data-ocid="portfolio.filter.section"
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex gap-2 overflow-x-auto scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveCategory(cat.key)}
              className={`shrink-0 px-5 py-2 rounded-sm text-xs tracking-[0.15em] uppercase font-body font-semibold transition-smooth ${
                activeCategory === cat.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
              data-ocid={`portfolio.filter.${cat.key}.tab`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12" data-ocid="portfolio.gallery.section">
        <div className="max-w-7xl mx-auto px-6">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="portfolio.gallery.list"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.07, 0.4) }}
                className="group bg-card border border-border rounded-sm overflow-hidden shadow-gallery hover:shadow-gallery-lg transition-smooth"
                data-ocid={`portfolio.item.${i + 1}`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-sm font-bold tracking-[0.1em] uppercase text-foreground">
                      {item.title}
                    </h3>
                    <span className="shrink-0 text-[9px] tracking-[0.15em] uppercase bg-secondary text-secondary-foreground px-2 py-0.5 rounded-sm font-body">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div
              className="text-center py-20"
              data-ocid="portfolio.empty_state"
            >
              <p className="font-display text-2xl text-muted-foreground mb-2">
                No designs in this category yet
              </p>
              <p className="text-sm text-muted-foreground font-body">
                Check back soon or browse all designs.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
