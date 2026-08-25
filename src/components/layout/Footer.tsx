import { Github, Linkedin } from "lucide-react";
import { links } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-12">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-blue/20 to-transparent" />
      <div className="container-page flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-text-primary">João Arthur Klein</p>
          <p className="mt-1 text-sm text-text-secondary">Estudante e Desenvolvedor Frontend</p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-text-secondary transition-colors hover:text-brand-blue"
          >
            <Github size={20} />
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-text-secondary transition-colors hover:text-brand-blue"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>
      <p className="container-page mt-8 text-center text-xs text-text-muted">
        © 2025 · Feito com Next.js e Muito café!
      </p>
    </footer>
  );
}
