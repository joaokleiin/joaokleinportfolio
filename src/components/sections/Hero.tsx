"use client";

import { motion } from "framer-motion";
import { BarChart3, Code2, MessageCircle, Smartphone } from "lucide-react";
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

function ProductMockup() {
  return (
    <motion.div
      animate={{ y: [0, -16, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="relative mx-auto min-h-[420px] w-full max-w-[620px]"
    >
      <div className="absolute inset-x-8 top-14 h-64 rounded-full bg-brand-blue/20 blur-3xl" />
      <div className="absolute right-2 top-8 z-20 hidden rounded-xl border border-brand-blue/20 bg-bg-card/80 px-3 py-2 text-xs text-text-secondary shadow-[0_0_32px_rgba(79,142,247,0.22)] backdrop-blur md:block">
        Deploy pronto
      </div>
      <div className="absolute left-0 top-24 z-20 hidden w-44 rounded-xl border border-border bg-bg-card/80 p-3 shadow-[0_0_32px_rgba(124,58,237,0.18)] backdrop-blur sm:block">
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <Code2 size={14} className="text-brand-blue" />
          Interface responsiva
        </div>
      </div>
      <div className="absolute bottom-12 right-0 z-30 w-28 rounded-[1.4rem] border border-white/10 bg-[#0B0B10] p-2 shadow-[0_0_42px_rgba(79,142,247,0.28)]">
        <div className="overflow-hidden rounded-[1rem] border border-white/10 bg-bg-primary p-3">
          <Smartphone size={18} className="mb-7 text-brand-blue" />
          <div className="space-y-2">
            <div className="h-2 rounded bg-brand-blue/70" />
            <div className="h-2 w-2/3 rounded bg-white/15" />
            <div className="h-12 rounded-md bg-white/[0.04]" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-3 left-12 z-20 rounded-xl border border-border bg-bg-card/80 p-3 shadow-[0_0_32px_rgba(79,142,247,0.18)] backdrop-blur">
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <BarChart3 size={14} className="text-brand-blue" />
          Métricas claras
        </div>
      </div>
      <div className="relative top-16 mx-auto w-[88%] rounded-t-xl border border-white/10 bg-bg-secondary p-3 shadow-2xl shadow-black/50">
        <div className="overflow-hidden rounded-lg border border-white/10 bg-bg-primary">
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
      <div className="relative top-16 mx-auto h-4 w-[94%] rounded-b border-t border-white/5 bg-gradient-to-b from-[#1a1a24] to-bg-card">
        <div className="mx-auto h-2 w-20 rounded-b border-x border-b border-white/10" />
      </div>
      <div className="relative top-16 mx-auto h-2 w-[72%] rounded-b-full bg-black/40 blur-sm" />
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="overflow-hidden pb-24 pt-20 md:pb-32 md:pt-28">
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
            <Button href={whatsappUrl} external className="whatsapp-glow px-7 py-3.5 font-semibold">
              <MessageCircle size={18} />
              Falar no WhatsApp
            </Button>
            <p className="mt-4 text-sm text-text-muted">Sem compromisso. Respondo rápido.</p>
          </motion.div>
        </motion.div>

        <ProductMockup />
      </div>
    </section>
  );
}
