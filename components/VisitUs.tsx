"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";
import { siteConfig } from "@/lib/data";
import Card from "./ui/Card";
import Button from "./ui/Button";

export default function VisitUs() {
  return (
    <section id="visit" className="relative bg-app py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-gold">
            Visit Us
          </p>
          <h2 className="font-display text-3xl font-bold text-fg sm:text-4xl md:text-5xl">
            Find Us In Gyanpur
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <Card className="flex h-full flex-col justify-between p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <p className="font-display font-semibold text-fg">
                      Address
                    </p>
                    <p className="mt-1 text-sm text-fg-muted">
                      {siteConfig.address.line1}
                      <br />
                      {siteConfig.address.line2}
                      <br />
                      {siteConfig.address.line3}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <Phone size={20} />
                  </span>
                  <div>
                    <p className="font-display font-semibold text-fg">
                      Phone
                    </p>
                    <a
                      href={`tel:${siteConfig.phoneRaw}`}
                      className="focus-ring mt-1 block text-sm text-fg-muted hover:text-gold"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <Clock size={20} />
                  </span>
                  <div>
                    <p className="font-display font-semibold text-fg">
                      Hours
                    </p>
                    <p className="mt-1 text-sm text-fg-muted">
                      {siteConfig.hours}
                    </p>
                  </div>
                </div>
              </div>

              <Button href={siteConfig.mapsLink} className="mt-8 w-full">
                Get Directions
              </Button>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="overflow-hidden rounded-xl2 border border-glass shadow-card lg:col-span-3"
          >
            <iframe
              src={siteConfig.mapsEmbed}
              title="UP66 Cafe location on Google Maps"
              className="h-[420px] w-full grayscale-[15%] lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
