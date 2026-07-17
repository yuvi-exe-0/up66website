"use client";

import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { FormEvent, useState } from "react";
import Card from "./ui/Card";
import Button from "./ui/Button";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Wire this up to your API route, email service, or CRM of choice.
    setStatus("sent");
  }

  return (
    <section id="contact" className="relative bg-app py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-gold">
            Get In Touch
          </p>
          <h2 className="font-display text-3xl font-bold text-fg sm:text-4xl md:text-5xl">
            Send Us A Message
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12"
        >
          <Card className="p-8 sm:p-10">
            {status === "sent" ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 size={48} className="text-gold" />
                <p className="mt-4 font-display text-xl font-semibold text-fg">
                  Message sent
                </p>
                <p className="mt-2 text-sm text-fg-muted">
                  Thanks for reaching out &mdash; our team will get back to
                  you shortly.
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => setStatus("idle")}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-fg-muted"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="focus-ring w-full rounded-xl border border-glass bg-transparent px-4 py-3 text-fg placeholder:text-fg-muted/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-fg-muted"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 00000 00000"
                    className="focus-ring w-full rounded-xl border border-glass bg-transparent px-4 py-3 text-fg placeholder:text-fg-muted/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-fg-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us about your reservation or query..."
                    className="focus-ring w-full resize-none rounded-xl border border-glass bg-transparent px-4 py-3 text-fg placeholder:text-fg-muted/60"
                  />
                </div>

                <Button type="submit" className="w-full sm:w-auto">
                  Send Message
                  <Send size={16} />
                </Button>
              </form>
            )}
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
