import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, MapPin, Star, Clock, Award, Shield, Phone, Recycle,
  CheckCircle2, Hammer, PaintBucket, CloudRain, Zap, Facebook,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { serviceCategories } from "@/data/services";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.5 },
};

const summaryServices = [
  { icon: Hammer, name: "Structural Builds" },
  { icon: PaintBucket, name: "Interior Design" },
  { icon: CloudRain, name: "Roofing Solutions" },
  { icon: Zap, name: "Electrical & Plumbing" },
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
  { name: "Rabi Shah Thakuri", location: "", quote: "Very reasonable quote and the end result exceeded my expectations with high quality materials.", rating: 5 },
  { name: "Debyaswori Shrestha Pradhan", location: "", quote: "Very good work, love it. They were professional.", rating: 5 },
  { name: "Ganga Shrestha", location: "", quote: "Excellent service! Everyone was well-behaved and the work was satisfying. Highly recommend.", rating: 5 },
];

const Home = () => {
  return (
    <>
      <SEO
        title="Home Nepal Solution | Construction & Home Services in Kathmandu"
        description="Professional home renovation, construction, interior design and roofing services across Kathmandu, Bhaktapur & Lalitpur. Built for quality, comfort, and durability."
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0D1F3D_0%,#1B3A6B_100%)] text-white">
        <div className="absolute inset-0 opacity-30" aria-hidden>
          <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#6FA8FF]/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28 lg:py-32 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mx-auto flex max-w-4xl flex-col items-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur">
              <MapPin className="w-4 h-4 text-accent" /> Serving Kathmandu, Bhaktapur & Lalitpur
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Your Home Deserves <span className="text-gradient-gold">Expert Care</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
              Professional home renovation, construction, and interior services. From structural builds to 3D interior design — we deliver excellence every time.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Button asChild variant="hero" size="lg">
                <Link to="/quote">Book a Service <ArrowRight className="w-4 h-4" /></Link>
              </Button>
              <Button asChild variant="whiteNavy" size="lg">
                <Link to="/gallery">View Our Work</Link>
              </Button>
            </div>
            <div className="mt-8 flex w-full justify-center">
              <div className="w-full max-w-md rounded-2xl border border-white/15 bg-white/10 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.25)] backdrop-blur-sm">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70 mb-3">Popular Services</div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {summaryServices.map(({ icon: Icon, name }) => (
                    <li key={name} className="flex items-center gap-3 rounded-xl bg-white/8 px-3 py-2 text-left">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-accent">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-white">{name}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-10 grid w-full max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
              {[
                { num: "100+", label: "Projects Completed" },
                { num: "100%", label: "Satisfaction Rate" },
                { num: "2+", label: "Years in Business" },
                { num: "Serving", label: "Kathmandu, Bhaktapur & Lalitpur" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-5 backdrop-blur-sm">
                  <div className="text-2xl font-bold text-white font-heading md:text-3xl">{s.num}</div>
                  <div className="mt-1 text-xs text-white/75 md:text-sm">{s.label}</div>
                </div>
              ))}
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
                  <div className="mt-2 text-xs text-secondary flex items-center gap-2"><Facebook className="w-4 h-4" /> Verified Facebook Review</div>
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
