"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { menuItems } from "@/lib/data";
import Card from "./ui/Card";

export default function FeaturedMenu() {
  return (
    <section id="menu" className="relative bg-app py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-gold">
            Featured Menu
          </p>
          <h2 className="font-display text-3xl font-bold text-fg sm:text-4xl md:text-5xl">
            Favourites From Our Kitchen
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            >
              <Card className="group h-full overflow-hidden p-0">
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-gold backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-fg">
                      {item.name}
                    </h3>
                  </div>
                  <p className="mt-2 font-body text-sm leading-relaxed text-fg-muted">
                    {item.description}
                  </p>
                  <p className="mt-4 font-display text-base font-semibold text-gold">
                    {item.price}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
