"use client";

import { motion } from "framer-motion";
import { Github } from "lucide-react";
import Image from "next/image";
import Badge from "@/components/ui/Badge";
import SectionTitle from "@/components/ui/SectionTitle";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-page">
        <SectionTitle label="Portfólio" title="Projetos que resolvem problemas reais" />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group overflow-hidden rounded-xl border border-border bg-bg-card transition duration-200 hover:border-border-hover"
            >
              <div className="overflow-hidden border-b border-border">
                <Image
                  src={project.image}
                  alt={`Screenshot de ${project.title}`}
                  width={1280}
                  height={720}
                  className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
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
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-blue"
                >
                  <Github size={16} />
                  Ver repositório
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
