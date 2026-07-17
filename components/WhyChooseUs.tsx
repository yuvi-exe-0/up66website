"use client";

import { motion } from "framer-motion";
import {
  Coffee,
  Leaf,
  ShieldCheck,
  Users,
  Zap,
  Sofa,
  type LucideIcon,
} from "lucide-react";
import { whyChooseUs } from "@/lib/data";
import Card from "./ui/Card";

const icons: Record<string, LucideIcon> = {
  Leaf,
  Coffee,
  ShieldCheck,
  Users,
  Zap,
  Sofa,
};

export default function WhyChooseUs() {
  return (
    <section className="relative bg-app py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-gold">
            Why Choose Us
          </p>
          <h2 className="font-display text-3xl font-bold text-fg sm:text-4xl md:text-5xl">
            Crafted For Comfort, Made With Care
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <Card className="group h-full p-7">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/10 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
                    <Icon size={26} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-fg-muted">
                    {item.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
