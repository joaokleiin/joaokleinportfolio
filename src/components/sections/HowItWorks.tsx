"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import { steps } from "@/lib/data";

export default function HowItWorks() {
  return (
    <section id="process" className="section-padding">
      <div className="container-page">
        <SectionTitle label="Processo" title="Como funciona?" centered />

        <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:gap-0">
          {steps.map((step, index) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative flex-1 lg:px-5"
            >
              {index < steps.length - 1 ? (
                <div className="absolute left-[5.5rem] right-0 top-7 hidden border-t border-border lg:block" />
              ) : null}
              <p className="gradient-text font-mono text-5xl font-bold opacity-80">{step.number}</p>
              <h3 className="mt-5 font-semibold text-text-primary">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">{step.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
