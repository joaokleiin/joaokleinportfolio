"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { whatsappUrl } from "@/lib/data";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } }
};

function NotebookMockup() {
  return (
    <motion.div
      animate={{ y: [0, -16, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="relative mx-auto w-full max-w-[560px]"
    >
      <div className="absolute inset-x-8 top-8 h-56 rounded-full bg-brand-blue/10 blur-3xl" />
      <div className="relative rounded-t-lg border border-white/10 bg-bg-secondary p-3 shadow-2xl shadow-black/50">
        <div className="overflow-hidden rounded-md border border-white/10 bg-bg-primary">
          <Image
            src="/projects/gestao-ti.png"
            alt="Preview do Sistema de Gestão de Equipamentos de TI"
            width={1280}
            height={720}
            className="aspect-video w-full object-cover"
            priority
          />
        </div>
      </div>
      <div className="relative h-4 rounded-b bg-gradient-to-b from-[#1a1a24] to-bg-card border-t border-white/5">
        <div className="mx-auto h-2 w-20 rounded-b border-x border-b border-white/10" />
      </div>
      <div className="mx-auto h-2 w-[72%] rounded-b-full bg-black/40 blur-sm" />
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="overflow-hidden py-20 md:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1fr_0.9fr]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.h1
            variants={itemVariants}
            className="mt-5 text-5xl font-bold tracking-tight text-text-primary sm:text-6xl lg:text-7xl"
          >
            Transformo ideias em produtos digitais.
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary"
          >
            Sites, sistemas e SaaS desenvolvidos para empresas que querem vender mais,
            automatizar processos e ter uma presença digital profissional.
          </motion.p>
          <motion.div variants={itemVariants} className="mt-8">
            <Button href={whatsappUrl} external className="px-7 py-3.5">
              <MessageCircle size={18} />
              Falar no WhatsApp
            </Button>
            <p className="mt-4 text-sm text-text-muted">Sem compromisso. Respondo rápido.</p>
          </motion.div>
        </motion.div>

        <NotebookMockup />
      </div>
    </section>
  );
}
