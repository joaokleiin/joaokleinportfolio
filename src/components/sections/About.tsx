"use client";

import { motion } from "framer-motion";
import { SiDocker, SiNextdotjs, SiNodedotjs, SiReact, SiTypescript } from "react-icons/si";
import type { IconType } from "react-icons";
import Image from "next/image";
import Badge from "@/components/ui/Badge";
import { preferredStack } from "@/lib/data";

const preferredStackIcons: Record<string, IconType> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  "Node.js": SiNodedotjs,
  Docker: SiDocker
};

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.85fr_1fr]">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="relative"
        >
          <div className="absolute inset-6 rounded-3xl bg-brand-blue/10 blur-3xl" />
          <Image
            src="/projects/photo.png"
            alt="João Arthur Klein"
            width={900}
            height={1125}
            className="photo-cut relative aspect-[4/5] w-full max-w-md object-cover object-[center_15%] shadow-[0_0_0_1px_rgba(79,142,247,0.25),0_30px_90px_rgba(0,0,0,0.45)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-brand-blue">Prazer,</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-text-primary">
            João Arthur Klein
          </h2>
          <p className="mt-2 font-medium text-brand-blue">Desenvolvedor Frontend e Estudante</p>
          <p className="mt-6 max-w-2xl leading-relaxed text-text-secondary">
            Tenho 20 anos e sou estudante de Análise e Desenvolvimento de Sistemas
            na Universidade de Passo Fundo. Atuo como Técnico de Informática na
            Prefeitura Municipal de Soledade, onde desenvolvo soluções reais para
            problemas reais. Apaixonado por interfaces bem-feitas e sistemas que
            funcionam de verdade.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {preferredStack.map((item) => {
              const Icon = preferredStackIcons[item];

              return (
                <Badge key={item}>
                  <span title={item} aria-label={item}>
                    <Icon size={16} aria-hidden="true" />
                  </span>
                </Badge>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
