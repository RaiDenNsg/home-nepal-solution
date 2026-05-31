import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle2, Send } from "lucide-react";
import { SEO } from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { serviceCategories } from "@/data/services";
import { submitContact } from "@/lib/api";

const schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
  email: z.string().trim().email("Invalid email").max(255),
  service: z.string().min(1, "Please select a service"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000),
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

type FormData = z.infer<typeof schema>;

const Contact = () => {
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setFeedback(null);

    const result = await submitContact({
      name: data.name,
      phone: data.phone,
      email: data.email,
      service_category: data.service,
      message: data.message,
    });

    if (!result.success) {
      setFeedback({
        type: "error",
        message: "Something went wrong. Please try again.",
      });
      return;
    }

    reset();
    setFeedback({
      type: "success",
      message: "Thank you! We'll get back to you within 24 hours.",
    });
  };

  return (
    <>
      <SEO
        title="Contact Us | Home Nepal Solution"
        description="Get in touch with Home Nepal Solution for construction, interior, roofing, or finishing services in Kathmandu, Bhaktapur & Lalitpur."
      />
      <PageHero title="Contact Us" subtitle="We'd love to hear about your project." breadcrumb="Contact" />

      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto grid lg:grid-cols-2 gap-10">
          {/* Left */}
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-6 shadow-card">
              <h2 className="text-2xl font-bold text-primary mb-5">Get in Touch</h2>
              <ul className="space-y-4 text-sm">
                <li className="flex gap-3"><div className="w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0"><MapPin className="w-5 h-5" /></div><div><div className="font-semibold text-primary">Address</div><div className="text-muted-foreground">Mill Road, Bhaktapur, Nepal</div></div></li>
                <li className="flex gap-3"><div className="w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0"><Phone className="w-5 h-5" /></div><div><div className="font-semibold text-primary">Phone</div><a href="tel:+9779821236868" className="text-muted-foreground hover:text-secondary">9821236868 / 9761681815</a></div></li>
                <li className="flex gap-3"><div className="w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0"><Mail className="w-5 h-5" /></div><div><div className="font-semibold text-primary">Email</div><a href="mailto:hnsgroup.np@gmail.com" className="text-muted-foreground hover:text-secondary">hnsgroup.np@gmail.com</a></div></li>
                <li className="flex gap-3"><div className="w-10 h-10 rounded-lg bg-green-500/10 text-green-600 flex items-center justify-center shrink-0"><MessageCircle className="w-5 h-5" /></div><div><div className="font-semibold text-primary">WhatsApp</div><a href="https://wa.me/9779821236868" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-secondary">Chat with us instantly</a></div></li>
                <li className="flex gap-3"><div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0"><Clock className="w-5 h-5" /></div><div><div className="font-semibold text-primary">Working Hours</div><div className="text-muted-foreground">Sun – Fri: 9:00 AM – 6:00 PM</div></div></li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.1691994754196!2d85.37435649999999!3d27.6751632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1b4b995484dd%3A0x33587a13ad7fdb6a!2sHome%20Nepal%20Solution!5e1!3m2!1sen!2snp!4v1777915736296!5m2!1sen!2snp"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl w-full"
              />
            </div>
          </div>

          {/* Right form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-card space-y-5"
            noValidate
          >
            <h2 className="text-2xl font-bold text-primary">Send us a message</h2>

            {/* Honeypot */}
            <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} className="hidden" aria-hidden />

            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Your name" autoComplete="name" {...register("name")} aria-invalid={!!errors.name} />
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="+977-..." autoComplete="tel" {...register("phone")} aria-invalid={!!errors.phone} />
                {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>}
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" autoComplete="email" {...register("email")} aria-invalid={!!errors.email} />
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div>
              <Label htmlFor="service">Service Interested In</Label>
              <select
                id="service"
                {...register("service")}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                defaultValue=""
              >
                <option value="" disabled>Select a service</option>
                {serviceCategories.map((c) => <option key={c.id} value={c.title}>{c.title}</option>)}
              </select>
              {errors.service && <p className="text-xs text-destructive mt-1">{errors.service.message}</p>}
            </div>

            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" rows={5} placeholder="Tell us about your project..." autoComplete="off" {...register("message")} aria-invalid={!!errors.message} />
              {errors.message && <p className="text-xs text-destructive mt-1">{errors.message.message}</p>}
            </div>

            <Button type="submit" variant="hero" size="lg" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Sending..." : <>Send Message <Send className="w-4 h-4" /></>}
            </Button>

            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-center gap-2 p-3 rounded-lg text-sm ${
                  feedback.type === "success"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                <CheckCircle2 className="w-5 h-5" /> {feedback.message}
              </motion.div>
            )}
          </motion.form>
        </div>
      </section>
    </>
  );
};

export default Contact;
