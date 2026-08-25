"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Box, Check, Layout, Monitor, Wrench } from "lucide-react";
import { useState } from "react";
import SectionTitle from "@/components/ui/SectionTitle";
import { services, type ServiceIcon } from "@/lib/data";

const icons: Record<ServiceIcon, typeof Layout> = {
  layout: Layout,
  monitor: Monitor,
  box: Box,
  wrench: Wrench
};

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="section-padding">
      <div className="container-page">
        <SectionTitle
          title="O que posso desenvolver para sua empresa?"
          subtitle="Clique em um serviço para expandir os detalhes."
          centered
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            const isActive = active === index;

            return (
              <motion.button
                key={service.title}
                type="button"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                layout
                onClick={() => setActive(isActive ? -1 : index)}
                className={`neon-card group min-h-[250px] rounded-xl border bg-bg-card p-6 text-left transition duration-300 ${
                  isActive
                    ? "border-border-hover lg:col-span-2"
                    : "border-border hover:-translate-y-1 hover:border-border-hover"
                } ${active !== -1 && !isActive ? "lg:opacity-55" : ""}`}
              >
                <div className={isActive ? "flex items-start gap-5" : "text-center"}>
                  <span
                    className={`inline-flex size-14 items-center justify-center rounded-xl border border-brand-blue/25 bg-brand-blue/10 text-brand-blue shadow-[0_0_30px_rgba(79,142,247,0.2)] ${
                      isActive ? "shrink-0" : "mx-auto"
                    }`}
                  >
                    <Icon size={25} />
                  </span>
                  <div className={isActive ? "min-w-0" : ""}>
                    <h3 className="mt-5 font-semibold text-text-primary group-hover:text-white">
                      {service.title}
                    </h3>
                    <AnimatePresence initial={false}>
                      {isActive ? (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                            {service.description}
                          </p>
                          <div className="mt-5 grid gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                            {service.highlights.map((item) => (
                              <span
                                key={item}
                                className="inline-flex items-center gap-2 rounded-lg border border-border bg-white/[0.03] px-3 py-2 text-xs text-text-secondary"
                              >
                                <Check size={14} className="text-brand-blue" />
                                {item}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
