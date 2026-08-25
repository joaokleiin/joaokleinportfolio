"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { problemSolution } from "@/lib/data";

export default function ProblemSolution() {
  return (
    <section className="section-padding">
      <div className="container-page">
        <SectionTitle label="Por que contratar" title="Problema para solução" centered />

        <div className="mx-auto mt-10 max-w-4xl rounded-xl border border-border bg-bg-card">
          {problemSolution.map((item, index) => (
            <motion.div
              key={item.problem}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="grid gap-4 border-b border-border p-5 last:border-b-0 md:grid-cols-[1fr_auto_1fr] md:items-center md:p-6"
            >
              <p className="text-text-secondary">{item.problem}</p>
              <ArrowRight size={18} className="text-brand-blue" />
              <p className="font-medium text-text-primary">{item.solution}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
