import { motion } from "framer-motion";
import { ShieldCheck, Mail, MapPin, Database, Trash2, Users, Lock } from "lucide-react";
import { SEO } from "@/components/SEO";
import { PageHero } from "@/components/PageHero";

const sections = [
  {
    title: "What We Collect",
    icon: Database,
    body: "We may collect your name, phone number, email address, location, project description, and any reference images you share when you request a quote or contact us.",
  },
  {
    title: "Why We Collect It",
    icon: Users,
    body: "We use this information only to respond to quote requests, contact inquiries, and project discussions. We do not use your data for unrelated purposes.",
  },
  {
    title: "How We Protect It",
    icon: Lock,
    body: "Your data is stored securely and handled with care to reduce unauthorized access, loss, or misuse.",
  },
  {
    title: "Your Choices",
    icon: Trash2,
    body: "If you want your information deleted, email us at hnsgroup.np@gmail.com and we will review and process your request where applicable.",
  },
];

const PrivacyPolicy = () => {
  return (
    <>
      <SEO
        title="Privacy Policy | Home Nepal Solution"
        description="Privacy policy for Home Nepal Solution Pvt. Ltd. covering what data we collect, how we use it, and how to request deletion."
      />
      <PageHero title="Privacy Policy" subtitle="A clear summary of how Home Nepal Solution Pvt. Ltd. handles your information." breadcrumb="Privacy Policy" />

      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto max-w-5xl space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-card"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-3">
                <div>
                  <h2 className="text-2xl font-bold text-primary">Home Nepal Solution Pvt. Ltd.</h2>
                  <p className="text-muted-foreground mt-1">
                    This privacy policy explains how we collect and use information submitted through our website.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="w-4 h-4 text-secondary" />
                    <a href="mailto:hnsgroup.np@gmail.com" className="hover:text-secondary transition-smooth">hnsgroup.np@gmail.com</a>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4 text-secondary" />
                    <span>Mill Road, Bhaktapur, Nepal</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {sections.map((section, index) => (
              <motion.article
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="bg-card border border-border rounded-2xl p-6 shadow-card"
              >
                <div className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-4">
                  <section.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">{section.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{section.body}</p>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-2xl p-6 md:p-8 shadow-card"
          >
            <h3 className="text-xl md:text-2xl font-bold mb-3">No Selling or Sharing</h3>
            <p className="text-primary-foreground/85 leading-relaxed max-w-3xl">
              We do not sell, rent, or share your personal data with third parties for marketing. Information is only used to help us respond to your request and support your project needs.
            </p>
          </motion.div>

          <p className="text-center text-sm text-muted-foreground">Last Updated: June 2026</p>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicy;