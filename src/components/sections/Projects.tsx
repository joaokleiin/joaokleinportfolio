"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";
import Badge from "@/components/ui/Badge";
import SectionTitle from "@/components/ui/SectionTitle";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-page">
        <SectionTitle title="Projetos que resolvem problemas reais" />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="neon-border group relative overflow-hidden rounded-2xl border border-white/10 bg-bg-card transition duration-300 hover:-translate-y-1 hover:shadow-neon-md"
            >
              <div className="relative h-52 overflow-hidden border-b border-border bg-bg-secondary">
                <Image
                  src={project.image}
                  alt={`Screenshot de ${project.title}`}
                  width={1280}
                  height={720}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-md border border-brand-blue/25 bg-brand-blue/10 px-2 py-0.5 font-mono text-xs text-brand-blue">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-text-primary">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {project.description}
                </p>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary transition-colors hover:text-brand-blue"
                >
                  <Github size={14} />
                  Ver repositório
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </motion.article>
          ))}

          <motion.article
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="grid min-h-[420px] place-items-center rounded-xl border border-dashed border-border bg-bg-card/50 p-6 opacity-60"
          >
            <p className="font-mono text-sm text-text-secondary">Novo projeto em construção</p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
