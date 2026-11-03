import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { serviceCategories } from "@/data/services";

const Services = () => {
  const [active, setActive] = useState<string | "all">("all");

  const visible = active === "all" ? serviceCategories : serviceCategories.filter((c) => c.id === active);

  return (
    <>
      <SEO
        title="Our Services | Home Nepal Solution"
        description="Explore our full range of construction, interior, roofing, plumbing and electrical services in Kathmandu, Bhaktapur & Lalitpur."
      />
      <PageHero title="Our Services" subtitle="End-to-end home services delivered by certified professionals." breadcrumb="Services" />

      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto grid lg:grid-cols-[260px_1fr] gap-10">
          {/* Sidebar filter */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="bg-card border border-border rounded-xl p-5 shadow-card">
              <div className="flex items-center gap-2 text-primary font-bold mb-4">
                <Filter className="w-4 h-4" /> Filter by Category
              </div>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setActive("all")}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-smooth ${
                      active === "all" ? "bg-secondary text-secondary-foreground" : "hover:bg-muted text-foreground"
                    }`}
                  >
                    All Services
                  </button>
                </li>
                {serviceCategories.map((c) => (
                  <li key={c.id}>
                    <button
                      onClick={() => setActive(c.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-smooth ${
                        active === c.id ? "bg-secondary text-secondary-foreground" : "hover:bg-muted text-foreground"
                      }`}
                    >
                      {c.emoji} {c.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* List */}
          <div className="space-y-12">
            {visible.map((cat) => (
              <motion.section
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                aria-labelledby={`cat-${cat.id}`}
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <cat.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h2 id={`cat-${cat.id}`} className="text-2xl md:text-3xl font-bold text-primary">{cat.title}</h2>
                    <p className="mt-1 text-muted-foreground">{cat.short}</p>
                  </div>
                </div>

                {cat.pricing && (
                  <div className="mb-6 rounded-xl border border-secondary/20 bg-secondary/5 p-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-secondary mb-2">Pricing</div>
                    <p className="whitespace-pre-line text-sm font-medium text-primary leading-relaxed">{cat.pricing}</p>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  {cat.services.map((s) => (
                    <article key={s.name} className="group bg-card border border-border rounded-xl p-5 hover:shadow-elegant hover:border-secondary transition-smooth">
                      <div className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                          <s.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-primary mb-1">{s.name}</h3>
                          <p className="text-sm text-muted-foreground mb-4">{s.desc}</p>
                          <Button asChild variant="cyanOutline" size="sm">
                            <Link to={`/quote?service=${encodeURIComponent(s.name)}`}>Request This Service <ArrowRight className="w-3 h-3" /></Link>
                          </Button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </motion.section>
            ))}
          </div>

          <p className="mt-10 text-sm text-muted-foreground italic">
            *Prices are estimates and may vary based on project size, materials, and location. Contact us for a free quote.
          </p>
        </div>
      </section>
    </>
  );
};

export default Services;
