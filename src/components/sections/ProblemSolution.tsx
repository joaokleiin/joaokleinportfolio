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

        <div className="relative mx-auto mt-10 max-w-4xl overflow-hidden rounded-xl border border-border bg-bg-card shadow-card">
          <div className="glow-blob left-1/2 top-1/2 size-[500px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse,rgba(59,130,246,0.08),transparent_70%)]" />
          {problemSolution.map((item, index) => (
            <motion.div
              key={item.problem}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative z-10 grid gap-4 border-b border-white/[0.06] p-5 last:border-b-0 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6 md:p-6"
            >
              <p className="flex items-center gap-3 text-sm text-text-secondary transition-colors group-hover:text-text-primary"><span className="size-1.5 shrink-0 rounded-full bg-red-400/60" />{item.problem}</p>
              <ArrowRight size={18} className="text-brand-blue" />
              <p className="flex items-center gap-3 text-sm font-medium text-text-primary"><span className="size-1.5 shrink-0 rounded-full bg-brand-blue" />{item.solution}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
