import { Award, Heart, Phone, Users } from "lucide-react";
import { motion } from "motion/react";

const stats = [
  { label: "Brides Adorned", value: "500+", icon: Heart },
  { label: "Years of Experience", value: "8+", icon: Award },
  { label: "Events Covered", value: "1200+", icon: Users },
];

export default function About() {
  return (
    <div className="bg-background min-h-screen" data-ocid="about.page">
      {/* Page Header */}
      <section
        className="bg-card border-b border-border py-16 text-center"
        data-ocid="about.header.section"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-2">
            The Artist
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground">
            Firdous Shaikh
          </h1>
          <p className="font-body text-base text-muted-foreground tracking-[0.12em] mt-2">
            Founder &amp; Lead Artist · Heena Art Designs
          </p>
          <div className="section-divider w-24 mx-auto mt-5" />
        </motion.div>
      </section>

      {/* Story section */}
      <section className="py-20 bg-background" data-ocid="about.story.section">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-3">
              Who We Are
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-1 leading-tight">
              Tradition Meets Artistry
            </h2>
            <p className="font-body text-sm text-primary mb-6 tracking-[0.08em]">
              by Firdous Shaikh
            </p>
            <div className="space-y-4 text-base text-muted-foreground font-body leading-relaxed">
              <p>
                Heena Art Designs was born from Firdous Shaikh's deep passion
                for the ancient art of mehndi. With over 8 years of experience,
                Firdous has adorned hundreds of brides and decorated thousands
                of hands across weddings, festivals, and celebrations.
              </p>
              <p>
                Her artistry draws from the rich traditions of Rajasthani,
                Mughal, and Arabic mehndi schools, blended with contemporary
                design sensibilities to create looks that are both timeless and
                fresh.
              </p>
              <p>
                Firdous believes mehndi is more than decoration — it's a ritual
                of celebration, a mark of joy, and a connection to heritage.
                Every design she creates carries that intention.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-gallery-lg">
              <img
                src="/assets/generated/about-artist-portrait.dim_600x750.jpg"
                alt="Firdous Shaikh — Heena Art Designs"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-primary text-primary-foreground p-5 rounded-sm shadow-gallery-lg">
              <p className="font-display text-2xl font-bold">8+</p>
              <p className="text-xs tracking-[0.15em] uppercase opacity-80 font-body">
                Years of Artistry
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section
        className="py-16 bg-muted/30 border-y border-border"
        data-ocid="about.stats.section"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="text-center"
                  data-ocid={`about.stat.item.${i + 1}`}
                >
                  <div className="flex justify-center mb-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <p className="font-display text-4xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section
        className="py-20 bg-background"
        data-ocid="about.philosophy.section"
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-3">
              Our Philosophy
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Art That Tells Your Story
            </h2>
            <p className="text-base text-muted-foreground font-body leading-relaxed">
              Firdous takes time to understand your vision, your event, and your
              personal style before placing a single line of mehndi. The result
              is always deeply personal, always beautiful, and always yours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="bg-primary text-primary-foreground py-14"
        data-ocid="about.cta.section"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs tracking-[0.3em] uppercase opacity-70 font-body mb-3">
            Book Your Session
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
            Ready to experience the art?
          </h2>
          <p className="font-body text-sm opacity-75 mb-6 tracking-[0.06em]">
            Call Firdous Shaikh directly for bookings &amp; enquiries
          </p>
          <a
            href="tel:7798338237"
            className="inline-flex items-center gap-3 bg-primary-foreground/15 hover:bg-primary-foreground/25 border border-primary-foreground/40 px-8 py-4 rounded-sm font-display text-2xl font-bold tracking-wide transition-smooth"
            data-ocid="about.call_button"
          >
            <Phone className="w-5 h-5" />
            77983 38237
          </a>
        </div>
      </section>
    </div>
  );
}
