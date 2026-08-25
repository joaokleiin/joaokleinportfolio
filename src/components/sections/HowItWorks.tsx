"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import { steps } from "@/lib/data";

export default function HowItWorks() {
  return (
    <section id="process" className="section-padding">
      <div className="container-page">
        <SectionTitle label="Processo" title="Como funciona?" centered />

        <div className="relative mt-12 flex flex-col gap-8 lg:flex-row lg:gap-0">
          <div className="absolute left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] top-8 hidden h-px bg-gradient-to-r from-brand-blue/40 via-brand-purple/40 to-brand-blue/40 lg:block" />
          {steps.map((step, index) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative flex-1 lg:px-5"
            >
              <div className="relative z-10 mb-4 flex size-16 items-center justify-center rounded-full border border-neon-border bg-bg-card shadow-neon-sm">
                <span className="font-mono text-sm font-bold text-brand-blue">{step.number}</span>
                <div className="absolute inset-0 -z-10 rounded-full bg-brand-blue/10 blur-md" />
              </div>
              <h3 className="mt-5 font-semibold text-text-primary">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">{step.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
