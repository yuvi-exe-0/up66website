import { Instagram, MapPin, MessageCircle } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-glass bg-espresso2 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#home" className="flex items-center gap-2">
              <span className="seal h-9 w-9 font-display text-sm font-bold text-gold">
                66
              </span>
              <span className="font-display text-lg font-bold text-white">
                UP<span className="text-gold">66</span> Cafe
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <p className="font-display font-semibold text-white">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="focus-ring text-sm text-cream/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display font-semibold text-white">
              Opening Hours
            </p>
            <p className="mt-4 text-sm text-cream/60">Monday &ndash; Sunday</p>
            <p className="text-sm text-cream/60">{siteConfig.hours}</p>
            <p className="mt-4 text-sm text-cream/60">{siteConfig.phone}</p>
          </div>

          <div>
            <p className="font-display font-semibold text-white">Connect</p>
            <div className="mt-4 flex gap-3">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="UP66 Cafe on Instagram"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold/10"
              >
                <Instagram size={18} />
              </a>
              <a
                href={`https://wa.me/${siteConfig.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with UP66 Cafe on WhatsApp"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold/10"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href={siteConfig.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="UP66 Cafe on Google Maps"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold/10"
              >
                <MapPin size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-glass pt-6 text-center text-xs text-cream/40">
          &copy; {new Date().getFullYear()} UP66 Cafe, Gyanpur. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
