"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { siteConfig, testimonials } from "@/lib/data";
import Card from "./ui/Card";

export default function Reviews() {
  return (
    <section id="reviews" className="relative bg-app py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-gold">
            Customer Reviews
          </p>
          <h2 className="font-display text-3xl font-bold text-fg sm:text-4xl md:text-5xl">
            Loved By Our Regulars
          </h2>

          <div className="mt-6 flex items-center gap-2 rounded-full border border-glass bg-surface px-5 py-2.5 shadow-card">
            <span className="font-display text-xl font-bold text-gold">
              {siteConfig.rating}
            </span>
            <div className="flex" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={
                    i < Math.round(siteConfig.rating)
                      ? "fill-gold text-gold"
                      : "text-fg-muted"
                  }
                />
              ))}
            </div>
            <span className="text-sm text-fg-muted">
              Google &middot; {siteConfig.reviewCount} reviews
            </span>
          </div>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
            >
              <Card className="h-full p-7">
                <Quote className="mb-4 text-gold/50" size={28} />
                <p className="font-body text-sm leading-relaxed text-fg-muted sm:text-base">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <p className="font-display font-semibold text-fg">
                    {t.name}
                  </p>
                  <div className="flex" aria-hidden="true">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        size={14}
                        className={
                          j < t.rating
                            ? "fill-gold text-gold"
                            : "text-fg-muted"
                        }
                      />
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
