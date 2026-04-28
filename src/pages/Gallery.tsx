import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Eye } from "lucide-react";
import { SEO } from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const filters = [
  { id: "all", label: "All" },
  { id: "structural", label: "Structural" },
  { id: "interior", label: "Interior" },
  { id: "roofing", label: "Roofing" },
  { id: "smart", label: "Smart Home" },
];

const projects = [
  { title: "Modern Family Home", location: "Baluwatar, KTM", category: "structural" },
  { title: "Luxury Modular Kitchen", location: "Patan, Lalitpur", category: "interior" },
  { title: "UPVC Roof Installation", location: "Bhaktapur", category: "roofing" },
  { title: "Smart Lighting System", location: "Maharajgunj, KTM", category: "smart" },
  { title: "RCC Multi-storey Build", location: "Sano Thimi", category: "structural" },
  { title: "3D Living Room Design", location: "Jawalakhel", category: "interior" },
  { title: "Polycarbonate Carport", location: "Suryabinayak", category: "roofing" },
  { title: "Smart Home Hub Setup", location: "Naxal, KTM", category: "smart" },
  { title: "Toughened Glass Façade", location: "Durbarmarg", category: "structural" },
  { title: "Epoxy Floor Finishing", location: "Thapathali", category: "interior" },
  { title: "Waterproofing Project", location: "Kapan, KTM", category: "roofing" },
  { title: "Voice-Controlled Home", location: "Bhaisepati", category: "smart" },
];

const Gallery = () => {
  const [active, setActive] = useState("all");
  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <SEO
        title="Projects & Gallery | Home Nepal Solution"
        description="Browse our completed construction, interior, roofing and smart home projects across Kathmandu and Bhaktapur."
      />
      <PageHero title="Our Projects" subtitle="Real homes. Real craftsmanship. Real results." breadcrumb="Projects" />

      <section className="py-16 bg-background">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-smooth ${
                  active === f.id ? "bg-primary text-primary-foreground shadow-elegant" : "bg-card border border-border text-foreground hover:border-secondary hover:text-secondary"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {visible.map((p, i) => (
                <motion.article
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="group relative rounded-2xl overflow-hidden border border-border shadow-card hover:shadow-elegant transition-smooth"
                >
                  <img
                    src="https://placehold.co/400x300/E8F4FD/1B3A6B"
                    alt={`${p.title} - ${p.category} project in ${p.location}`}
                    className="aspect-[4/3] object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-secondary text-secondary-foreground text-xs font-semibold px-3 py-1 rounded-full capitalize">
                    {p.category}
                  </div>
                  <div className="p-5 bg-card">
                    <h3 className="font-bold text-primary">{p.title}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5" /> {p.location}
                    </p>
                  </div>
                  <div className="absolute inset-0 bg-primary/85 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
                    <Button asChild variant="gold" size="sm">
                      <Link to="/contact"><Eye className="w-4 h-4" /> View Project</Link>
                    </Button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Gallery;
