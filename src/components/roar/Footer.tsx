import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Linkedin, Instagram, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";

export const Footer = () => {
  return (
    <footer className="bg-surface-darker pb-8 pt-16">
      <div className="container-roar">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-6 max-w-[260px] text-sm leading-relaxed text-muted-foreground">
              Your Safety. Our Responsibility. Certified fire protection for businesses that can't afford to compromise.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { Icon: Linkedin, href: "#" },
                { Icon: Instagram, href: "#" },
                { Icon: MessageCircle, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="label-eyebrow mb-5 text-foreground">Quick Links</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {[
                { to: "/", label: "Home" },
                { to: "/products", label: "Products" },
                { to: "/about", label: "About" },
                { to: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="label-eyebrow mb-5 text-foreground">Services</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {["Fire Extinguishers", "Alarm Systems", "Sprinklers", "Emergency Lighting", "AMC Services"].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="label-eyebrow mb-5 text-foreground">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3"><Phone className="h-4 w-4 mt-0.5 text-primary"/> +91 94090 63751</li>
              <li className="flex items-start gap-3"><Mail className="h-4 w-4 mt-0.5 text-primary"/> roarfiresales@gmail.com</li>
              <li className="flex items-start gap-3"><MapPin className="h-4 w-4 mt-0.5 text-primary"/> Vadodara, Gujarat</li>
            </ul>
            <a href="https://wa.me/919409063751" target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
              Chat with us →
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Roar Fire Safety. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
