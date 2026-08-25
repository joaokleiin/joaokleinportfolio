"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle } from "lucide-react";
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

function FloatingCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-w-[140px] rounded-xl border border-neon-border bg-bg-card/80 p-3 shadow-neon-sm backdrop-blur-md">
      {children}
    </div>
  );
}

function NotebookMockup() {
  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10 scale-75 rounded-full bg-brand-blue/20 blur-[50px]" />
      <div className="w-[min(380px,78vw)] overflow-hidden rounded-t-xl border border-white/10 border-b-0 bg-bg-secondary p-2 shadow-[0_-4px_40px_rgba(59,130,246,0.15)]">
        <div className="mb-2 flex items-center gap-1.5 px-1">
          <div className="size-2.5 rounded-full bg-red-500/60" />
          <div className="size-2.5 rounded-full bg-yellow-500/60" />
          <div className="size-2.5 rounded-full bg-green-500/60" />
        </div>
        <div className="overflow-hidden rounded-lg border border-white/10 bg-bg-card">
          <Image
            src="/projects/gestaoTI.png"
            alt="Preview do Sistema de Gestão de Equipamentos de TI"
            width={1280}
            height={720}
            className="aspect-video w-full object-cover object-top"
            priority
          />
        </div>
      </div>
      <div className="h-3.5 w-[min(380px,78vw)] rounded-b-sm border-x border-b border-white/10 bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1a]" />
      <div className="mx-auto h-2 w-[calc(min(420px,86vw))] rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}

function ProductMockup() {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="relative mx-auto flex min-h-[520px] w-full max-w-[620px] items-center justify-center"
    >
      <div className="absolute size-72 rounded-full bg-brand-blue/15 blur-[60px]" />
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute right-0 top-8 z-30 hidden md:block"
      >
        <FloatingCard>
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <CheckCircle2 size={14} className="text-emerald-400" />
            Deploy realizado
          </div>
          <p className="mt-1 font-semibold text-text-primary">production · v2.4.1</p>
        </FloatingCard>
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-16 left-0 z-30 hidden sm:block"
      >
        <FloatingCard>
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-md border border-neon-border bg-brand-blue/20 font-mono text-xs text-brand-blue">
              TS
            </div>
            <div>
              <p className="text-xs font-medium text-text-primary">TypeScript</p>
              <p className="text-xs text-text-muted">Strict mode on</p>
            </div>
          </div>
        </FloatingCard>
      </motion.div>
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute left-8 top-4 z-30 hidden sm:block"
      >
        <FloatingCard>
          <p className="mb-1 text-xs text-text-muted">Performance</p>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-bold text-emerald-400">98</span>
            <span className="text-xs text-text-muted">/ 100</span>
          </div>
        </FloatingCard>
      </motion.div>
      <div className="relative z-20">
        <NotebookMockup />
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="glow-blob -right-24 -top-24 size-[600px] bg-[radial-gradient(circle,rgba(59,130,246,0.18)_0%,transparent_70%)]" />
      <div className="glow-blob bottom-0 left-[10%] size-[400px] bg-[radial-gradient(circle,rgba(124,58,237,0.12)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(59,130,246,0.12)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_30%,transparent_100%)] [background-size:40px_40px]" />
      <div className="container-page relative z-10 grid items-center gap-14 lg:grid-cols-[1fr_0.9fr]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.h1
            variants={itemVariants}
            className="mt-5 text-5xl font-bold leading-[1.05] tracking-tight text-text-primary sm:text-6xl lg:text-7xl"
          >
            <span>Transformo ideias em</span>
            <span className="gradient-text block">produtos digitais.</span>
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
