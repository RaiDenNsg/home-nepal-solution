import { Link } from "react-router-dom";
import { Facebook, Instagram, MessageCircle, MapPin, Phone, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { serviceCategories } from "@/data/services";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Logo variant="light" />
          <p className="mt-4 font-heading font-semibold text-accent">Build better. Live stronger.</p>
          <p className="mt-3 text-sm text-primary-foreground/80 leading-relaxed">
            Professional home renovation, construction, interior, and roofing services across Kathmandu, Bhaktapur & Lalitpur.
          </p>
          <div className="flex gap-3 mt-5">
            {[
              { Icon: Facebook, href: "https://www.facebook.com/share/17sW1hjubi/", label: "Facebook" },
              { Icon: Instagram, href: "https://www.instagram.com/homenepalsolution/", label: "Instagram" },
              { Icon: MessageCircle, href: "https://wa.me/9779821236868", label: "WhatsApp" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-secondary flex items-center justify-center transition-smooth"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-base mb-4">Services</h3>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            {serviceCategories.map((c) => (
              <li key={c.id}>
                <Link to="/services" className="hover:text-accent transition-smooth">{c.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-base mb-4">Company</h3>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li><Link to="/about" className="hover:text-accent transition-smooth">About Us</Link></li>
            <li><Link to="/gallery" className="hover:text-accent transition-smooth">Projects</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-smooth">Contact</Link></li>
            <li><Link to="/quote" className="hover:text-accent transition-smooth">Get a Quote</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-accent transition-smooth">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-base mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" /> Mill Road, Bhaktapur, Nepal</li>
            <li className="flex gap-2"><Phone className="w-4 h-4 mt-0.5 text-accent shrink-0" /> <a href="tel:+9779821236868" className="hover:text-accent">9821236868 / 9761681815</a></li>
            <li className="flex gap-2"><Mail className="w-4 h-4 mt-0.5 text-accent shrink-0" /> hnsgroup.np@gmail.com</li>
          </ul>
          <a
            href="https://wa.me/9779821236868"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-medium px-4 py-2 rounded-lg transition-smooth"
          >
            <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-primary-foreground/70">
          <p>© {new Date().getFullYear()} Home Nepal Solution <span className="text-accent font-semibold">Pvt. Ltd.</span> All rights reserved.</p>
          <p>Crafted with care in Kathmandu 🇳🇵</p>
        </div>
      </div>
    </footer>
  );
};
