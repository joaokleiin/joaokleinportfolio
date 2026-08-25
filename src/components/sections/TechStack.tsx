"use client";

import { motion } from "framer-motion";
import { techStack } from "@/lib/data";

export default function TechStack() {
  return (
    <section className="border-y border-border bg-bg-primary/50 py-8">
      <div className="container-page">
        <p className="mb-5 text-center font-mono text-xs uppercase tracking-widest text-brand-blue">
          Tecnologias que uso no dia a dia
        </p>
        <div className="mask-marquee overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex w-max gap-8 whitespace-nowrap"
          >
            {[...techStack, ...techStack].map((tech, index) => (
              <span key={`${tech}-${index}`} className="font-mono text-sm text-text-secondary">
                {tech}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
