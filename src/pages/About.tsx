import { motion } from "framer-motion";
import { Target, Eye, Award, Heart, Lightbulb, Users, ShieldCheck, BadgeCheck } from "lucide-react";
import { SEO } from "@/components/SEO";
import { PageHero } from "@/components/PageHero";

const values = [
  { icon: Award, title: "Quality", desc: "Premium materials, certified craftsmanship, no compromises." },
  { icon: ShieldCheck, title: "Trust", desc: "Honest pricing, clear communication, lasting relationships." },
  { icon: Lightbulb, title: "Innovation", desc: "Modern techniques, smart-home tech, sustainable solutions." },
  { icon: Heart, title: "Customer First", desc: "Your vision and satisfaction guide every decision we make." },
];

const team = [
  { name: "Bishal Adhikari", role: "Founder & Lead Engineer", initials: "BA" },
  { name: "Sushma Karki", role: "Head of Interior Design", initials: "SK" },
  { name: "Prakash Tamang", role: "Operations Manager", initials: "PT" },
];

const certs = ["ISO 9001:2015", "Nepal Engineers Council", "Govt. Registered Pvt. Ltd.", "Eco-Friendly Builder"];

const About = () => (
  <>
    <SEO
      title="About Us | Home Nepal Solution"
      description="Learn about Home Nepal Solution Pvt. Ltd. — a trusted construction and home services company in Kathmandu and Bhaktapur."
    />
    <PageHero title="About Home Nepal Solution" subtitle="Building homes and trust since 2017." breadcrumb="About" />

    {/* Story */}
    <section className="py-20 bg-background">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="text-sm font-semibold text-secondary uppercase tracking-wider">Our Story</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-primary">A Decade of Building Better Homes</h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Founded in Kathmandu in 2017, Home Nepal Solution started with a simple belief: every Nepali family deserves a home built with skill, integrity, and care. What began as a small structural team has grown into a complete home-services company serving Kathmandu and Bhaktapur.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Today, we've delivered 500+ projects — from full-scale RCC structures to elegant modular kitchens and modern smart-home installations. Our team of certified engineers, designers, and craftsmen treat every project as their own.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div><div className="text-3xl font-bold text-primary font-heading">500+</div><div className="text-xs text-muted-foreground mt-1">Projects Delivered</div></div>
            <div><div className="text-3xl font-bold text-primary font-heading">8+</div><div className="text-xs text-muted-foreground mt-1">Years in Business</div></div>
            <div><div className="text-3xl font-bold text-primary font-heading">40+</div><div className="text-xs text-muted-foreground mt-1">Team Members</div></div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
          <div className="aspect-[4/3] rounded-2xl bg-gradient-hero border border-border shadow-elegant flex items-center justify-center overflow-hidden">
            <div className="text-center p-8">
              <div className="text-7xl">🏗️</div>
              <p className="mt-4 font-heading font-bold text-primary text-xl">Building Nepal, one home at a time.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Mission Vision */}
    <section className="py-20 bg-surface">
      <div className="container mx-auto grid md:grid-cols-2 gap-6">
        {[
          { icon: Target, label: "Mission", title: "Deliver homes that families love.", desc: "To provide reliable, high-quality construction and home services that improve lives across Nepal — combining craftsmanship with modern technology." },
          { icon: Eye, label: "Vision", title: "Become Nepal's most trusted home brand.", desc: "To be the first name Nepali families think of when they want to build, renovate, or upgrade their home — known for integrity and excellence." },
        ].map((m) => (
          <motion.div key={m.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-2xl p-8 shadow-card">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-4">
              <m.icon className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-secondary uppercase tracking-wider">{m.label}</p>
            <h3 className="mt-1 text-2xl font-bold text-primary">{m.title}</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">{m.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Values */}
    <section className="py-20 bg-background">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Core Values</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div key={v.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="text-center bg-card border border-border rounded-xl p-6 hover:shadow-elegant transition-smooth">
              <div className="w-14 h-14 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto mb-4">
                <v.icon className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-primary text-lg">{v.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="py-20 bg-surface">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold text-secondary uppercase tracking-wider flex items-center justify-center gap-2"><Users className="w-4 h-4" /> Our Team</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-primary">Meet the People Behind the Work</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {team.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-card border border-border rounded-2xl p-8 text-center shadow-card hover:shadow-elegant transition-smooth">
              <div className="w-24 h-24 rounded-full bg-gradient-cta text-primary-foreground flex items-center justify-center font-heading font-bold text-2xl mx-auto shadow-elegant">
                {p.initials}
              </div>
              <h3 className="mt-5 font-bold text-primary text-lg">{p.name}</h3>
              <p className="text-sm text-muted-foreground">{p.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Certifications */}
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold">Certifications & Recognitions</h2>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {certs.map((c) => (
            <div key={c} className="bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col items-center gap-2">
              <BadgeCheck className="w-8 h-8 text-accent" />
              <p className="text-sm font-medium">{c}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default About;
