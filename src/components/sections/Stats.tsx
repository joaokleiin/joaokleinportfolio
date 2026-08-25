"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/data";

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);
  const target = Number.parseInt(value, 10);
  const suffix = value.replace(String(target), "");

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 46;

    function tick() {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    }

    tick();
  }, [inView, target]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-gradient-to-b from-bg-secondary/30 to-transparent py-16">
      <div className="glow-blob left-1/2 top-1/2 h-[200px] w-[800px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse,rgba(59,130,246,0.07),transparent)]" />
      <div className="container-page relative z-10 grid grid-cols-2 rounded-xl border border-border bg-bg-card lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="border-b border-border p-6 text-center last:border-b-0 odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
          >
            <p className="gradient-text-blue text-4xl font-bold">
              <Counter value={stat.value} />
            </p>
            <p className="mt-2 font-mono text-sm text-text-secondary">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
