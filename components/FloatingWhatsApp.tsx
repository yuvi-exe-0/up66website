"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={`https://wa.me/${siteConfig.phoneRaw}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with UP66 Cafe on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_25px_rgba(37,211,102,0.5)] focus-ring"
    >
      <MessageCircle size={26} fill="white" className="text-[#25D366]" />
    </motion.a>
  );
}
