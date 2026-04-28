import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, MapPin, Star, Clock, Award, Shield, Phone, Recycle,
  CheckCircle2, Hammer, PaintBucket, CloudRain, Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { serviceCategories } from "@/data/services";
import heroImg from "@/assets/hero-home.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.5 },
};

const summaryServices = [
  { icon: Hammer, name: "Structural Builds", price: "From NPR 2,500/sq.ft" },
  { icon: PaintBucket, name: "Interior Design", price: "From NPR 800/sq.ft" },
  { icon: CloudRain, name: "Roofing Solutions", price: "From NPR 450/sq.ft" },
  { icon: Zap, name: "Electrical & Plumbing", price: "Custom quote" },
];

const whyUs = [
  { icon: Award, title: "Certified Professionals", desc: "Licensed engineers and skilled craftsmen on every project." },
  { icon: Clock, title: "On-Time Delivery", desc: "We respect your timeline — milestones tracked weekly." },
  { icon: CheckCircle2, title: "Transparent Pricing", desc: "No hidden costs. Every line item explained upfront." },
  { icon: Shield, title: "Work Warranty", desc: "Up to 5 years warranty on structural work and finishes." },
  { icon: Phone, title: "24/7 Support", desc: "Always reachable for emergencies and follow-ups." },
  { icon: Recycle, title: "Quality Materials", desc: "Only certified, durable materials from trusted brands." },
];

const steps = [
  { n: 1, title: "Contact Us", desc: "Reach out via phone, WhatsApp, or our quote form." },
  { n: 2, title: "Free Site Inspection", desc: "Our team visits, measures, and recommends solutions." },
  { n: 3, title: "Work Begins", desc: "Approved plan, fixed pricing — we start on schedule." },
  { n: 4, title: "Handover & Warranty", desc: "Final walkthrough, documentation, and warranty card." },
];

const testimonials = [
  { name: "Sabin Shrestha", location: "Baluwatar, Kathmandu", quote: "They renovated our entire home in just 7 weeks. The quality and finishing exceeded expectations. Highly recommend!", rating: 5 },
  { name: "Anita Maharjan", location: "Suryabinayak, Bhaktapur", quote: "Best decision was hiring Home Nepal Solution for our modular kitchen. Beautiful design and flawless execution.", rating: 5 },
  { name: "Rajesh Karki", location: "Lalitpur", quote: "Professional team, transparent pricing, and they delivered exactly when they promised. Truly trustworthy.", rating: 5 },
];

const Home = () => {
  return (
    <>
      <SEO
        title="Home Nepal Solution | Construction & Home Services in Kathmandu"
        description="Professional home renovation, construction, interior design and roofing services across Kathmandu and Bhaktapur. Built for quality, comfort, and durability."
      />

      {/* HERO */}
      <section className="relative bg-gradient-hero overflow-hidden">
        <div className="container mx-auto py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 bg-white/80 backdrop-blur border border-secondary/20 text-primary text-sm font-medium px-4 py-2 rounded-full">
              <MapPin className="w-4 h-4 text-secondary" /> Serving Kathmandu & Bhaktapur
            </span>
            <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight">
              Your Home Deserves <span className="text-gradient-gold">Expert Care</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl leading-relaxed">
              Professional home renovation, construction, and interior services. From structural builds to 3D interior design — we deliver excellence every time.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild variant="hero" size="lg">
                <Link to="/quote">Book a Service <ArrowRight className="w-4 h-4" /></Link>
              </Button>
              <Button asChild variant="navyOutline" size="lg">
                <Link to="/gallery">View Our Work</Link>
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              {[
                { num: "500+", label: "Projects" },
                { num: "98%", label: "Satisfaction" },
                { num: "8+", label: "Years Experience" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl md:text-3xl font-bold text-primary font-heading">{s.num}</div>
                  <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={heroImg}
                alt="Modern Nepali home built by Home Nepal Solution"
                width={1280}
                height={960}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-2 md:left-auto md:-right-6 bg-card border border-border rounded-2xl shadow-elegant p-5 w-[88%] md:w-80">
              <div className="text-xs font-semibold text-secondary uppercase tracking-wider mb-3">Popular Services</div>
              <ul className="space-y-3">
                {summaryServices.map(({ icon: Icon, name, price }) => (
                  <li key={name} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-primary truncate">{name}</div>
                      <div className="text-xs text-muted-foreground">{price}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 md:py-24 bg-background">
        <div className="container mx-auto">
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold text-secondary uppercase tracking-wider">Our Services</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-primary">Everything Your Home Needs</h2>
            <p className="mt-4 text-muted-foreground">From foundation to finishing, we handle every aspect of your home with care and precision.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCategories.map((cat, i) => (
              <motion.article
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elegant hover:border-secondary hover:-translate-y-1 transition-smooth"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary mb-4 group-hover:bg-secondary group-hover:text-secondary-foreground transition-smooth">
                  <cat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{cat.emoji} {cat.title}</h3>
                <ul className="space-y-1.5 text-sm text-muted-foreground mb-5">
                  {cat.services.slice(0, 5).map((s) => (
                    <li key={s.name} className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span> {s.name}
                    </li>
                  ))}
                </ul>
                <Link to="/services" className="inline-flex items-center gap-1 text-secondary font-semibold text-sm hover:gap-2 transition-all">
                  Explore <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-20 md:py-24 bg-surface">
        <div className="container mx-auto">
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold text-secondary uppercase tracking-wider">Why Choose Us</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-primary">Why Kathmandu Trusts Us</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-card rounded-xl p-6 border border-border hover:shadow-elegant transition-smooth"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-4">
                  <w.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-primary text-lg mb-2">{w.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto">
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold text-accent uppercase tracking-wider">Our Process</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold">How It Works</h2>
            <p className="mt-4 text-primary-foreground/70">Simple, transparent, and tailored to your needs.</p>
          </motion.div>

          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="hidden md:block absolute top-7 left-[12%] right-[12%] border-t-2 border-dashed border-accent/40" aria-hidden />
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative text-center"
              >
                <div className="w-14 h-14 rounded-full bg-secondary text-secondary-foreground font-heading font-bold text-xl flex items-center justify-center mx-auto shadow-elegant ring-4 ring-primary">
                  {s.n}
                </div>
                <h3 className="mt-5 font-bold text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-primary-foreground/70">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 md:py-24 bg-surface">
        <div className="container mx-auto">
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold text-secondary uppercase tracking-wider">Testimonials</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-primary">What Our Clients Say</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.figure
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border shadow-card"
              >
                <div className="flex gap-1 text-accent mb-3">
                  {Array.from({ length: t.rating }).map((_, k) => <Star key={k} className="w-4 h-4 fill-accent" />)}
                </div>
                <blockquote className="text-foreground leading-relaxed">"{t.quote}"</blockquote>
                <figcaption className="mt-5 pt-5 border-t border-border">
                  <div className="font-bold text-primary">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.location}</div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-cta opacity-90" aria-hidden />
        <div className="container mx-auto relative text-center max-w-3xl">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl md:text-5xl font-bold">
              Ready to <span className="text-accent">Transform Your Home?</span>
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              Get a free site inspection and quote today.
            </p>
            <Button asChild variant="gold" size="lg" className="mt-8">
              <Link to="/quote">Get Free Quote <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;
