"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";
import Button from "./ui/Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 transition-all duration-500 sm:px-8 ${
          scrolled ? "glass mx-4 shadow-card sm:mx-8" : "mx-4 sm:mx-8"
        }`}
      >
        <a href="#home" className="focus-ring flex items-center gap-2 py-3">
          <span className="seal h-9 w-9 font-display text-sm font-bold text-gold">
            66
          </span>
          <span className="font-display text-lg font-bold tracking-wide text-fg">
            UP<span className="text-gold">66</span> Cafe
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring font-body text-sm font-medium text-fg-muted transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button href="#visit" size="md">
            Reserve Table
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile"
            className="glass mx-4 mt-2 flex flex-col gap-1 rounded-3xl p-4 shadow-card lg:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="focus-ring rounded-xl px-4 py-3 text-fg-muted transition-colors hover:bg-gold/10 hover:text-gold"
              >
                {link.label}
              </a>
            ))}
            <Button href="#visit" className="mt-2 w-full">
              Reserve Table
            </Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
