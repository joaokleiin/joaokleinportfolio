"use client";

import { motion } from "framer-motion";
import { techStack } from "@/lib/data";

export default function TechStack() {
  return (
    <section className="-mt-16 pb-16">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="neon-card relative overflow-hidden rounded-xl border border-border bg-bg-card/90 px-5 py-6 backdrop-blur-xl md:px-8"
        >
          <div className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-brand-blue to-transparent" />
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
                <span
                  key={`${tech}-${index}`}
                  className="font-mono text-sm text-text-secondary transition-colors hover:text-text-primary"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
