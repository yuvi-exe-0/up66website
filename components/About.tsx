"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { siteConfig } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative bg-app py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative h-[420px] w-full overflow-hidden rounded-xl3 shadow-card sm:h-[480px]">
            <Image
              src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=1200&auto=format&fit=crop"
              alt="Fresh pastries and coffee prepared at UP66 Cafe"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="glass absolute -bottom-6 -right-6 flex h-28 w-28 flex-col items-center justify-center rounded-xl2 text-center shadow-gold sm:h-32 sm:w-32">
            <span className="font-display text-2xl font-bold text-gold sm:text-3xl">
              100%
            </span>
            <span className="mt-1 px-2 text-[11px] leading-tight text-fg-muted">
              Vegetarian Kitchen
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-gold">
            About Us
          </p>
          <h2 className="font-display text-3xl font-bold text-fg sm:text-4xl md:text-5xl">
            A Gyanpur Favourite, Served Warm
          </h2>
          <p className="mt-6 font-body text-base leading-relaxed text-fg-muted sm:text-lg">
            {siteConfig.description}
          </p>
          <p className="mt-4 font-body text-base leading-relaxed text-fg-muted sm:text-lg">
            From handcrafted coffee to comforting vegetarian favourites, every
            dish at UP66 Cafe is made to bring people together &mdash; whether
            it&apos;s a quiet evening with friends or a full family gathering.
          </p>

          <div className="mt-8 flex flex-wrap gap-6">
            <div>
              <p className="font-display text-2xl font-bold text-gold">10+</p>
              <p className="text-sm text-fg-muted">Signature Menu Categories</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-gold">
                {siteConfig.rating}★
              </p>
              <p className="text-sm text-fg-muted">Average Google Rating</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-gold">
                Daily
              </p>
              <p className="text-sm text-fg-muted">10 AM &ndash; 9 PM</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
