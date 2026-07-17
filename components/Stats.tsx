"use client";

import { motion } from "framer-motion";
import Counter from "./ui/Counter";

const items = [
  { value: 143, suffix: "+", label: "Happy Reviews" },
  { value: 1000, suffix: "+", label: "Happy Customers" },
  { value: null, suffix: "10AM–9PM", label: "Open Daily" },
  { value: null, suffix: "Premium", label: "Vegetarian Cafe" },
];

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-espresso py-20">
      <div className="grain-overlay absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 lg:grid-cols-4">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col items-center text-center"
          >
            <p className="font-display text-3xl font-bold text-gold sm:text-4xl">
              {item.value !== null ? (
                <>
                  <Counter to={item.value} />
                  {item.suffix}
                </>
              ) : (
                item.suffix
              )}
            </p>
            <p className="mt-2 font-body text-sm text-cream/70 sm:text-base">
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
