"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { whatsappUrl } from "@/lib/data";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="glow-blob left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse,rgba(59,130,246,0.2),transparent_70%)]" />
      <div className="glow-blob bottom-0 right-[10%] size-[400px] bg-[radial-gradient(ellipse,rgba(124,58,237,0.12),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(59,130,246,0.1)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)] [background-size:32px_32px]" />
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
        className="container-page relative text-center"
      >
        <h2 className="text-4xl font-bold tracking-tight text-text-primary md:text-6xl">
          Tem uma ideia?
          <span className="gradient-text block">Vamos transformá-la em um produto.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-text-secondary">
          Se você precisa de um site, sistema ou tem uma ideia de SaaS, me chame.
          Sem formulários longos, só uma conversa.
        </p>
        <div className="mt-8">
          <Button href={whatsappUrl} external className="px-7 py-3.5">
            <MessageCircle size={18} />
            Falar no WhatsApp
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
