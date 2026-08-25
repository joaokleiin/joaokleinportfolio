"use client";

import { motion } from "framer-motion";
import { Box, Check, Layout, Monitor, Wrench } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { services, type ServiceIcon } from "@/lib/data";

const icons: Record<ServiceIcon, typeof Layout> = {
  layout: Layout,
  monitor: Monitor,
  box: Box,
  wrench: Wrench
};

export default function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="container-page">
        <SectionTitle
          label="O que eu faço"
          title="Serviços"
          subtitle="Soluções completas, do design ao deploy."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {services.map((service, index) => {
            const Icon = icons[service.icon];

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-xl border border-border bg-bg-card p-6 transition duration-200 hover:-translate-y-1 hover:border-border-hover"
              >
                <Icon size={22} className="text-brand-blue" />
                <h3 className="mt-5 font-semibold text-text-primary">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {service.description}
                </p>
                <div className="mt-5 space-y-2">
                  {service.highlights.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                      <Check size={14} className="text-brand-blue" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
