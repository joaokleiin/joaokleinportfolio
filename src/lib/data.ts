export const whatsappNumber = "55[NUMERO]";

export const whatsappMessage =
  "Olá, vi seu site e gostaria de conversar sobre um projeto.";

export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

export const links = {
  github: "https://github.com/joaokleiin",
  linkedin: "https://www.linkedin.com/in/joaoarthurklein/"
};

export type ServiceIcon = "layout" | "monitor" | "box" | "wrench";

export const services = [
  {
    icon: "layout" as ServiceIcon,
    title: "Landing Pages",
    description:
      "Páginas de alta conversão, rápidas e responsivas. Desenvolvidas para transformar visitantes em clientes com design estratégico e performance.",
    highlights: ["Design responsivo", "SEO otimizado", "Alta performance"]
  },
  {
    icon: "monitor" as ServiceIcon,
    title: "Sistemas Web",
    description:
      "Aplicações web sob medida para automatizar processos internos, gerenciar dados e aumentar a produtividade da sua equipe.",
    highlights: ["Autenticação", "Dashboard", "Integração com APIs"]
  },
  {
    icon: "box" as ServiceIcon,
    title: "SaaS",
    description:
      "Do MVP ao produto escalável. Construo a estrutura técnica do seu SaaS, do backend ao painel do cliente, pronto para crescer.",
    highlights: ["Multi-tenancy", "Pagamentos", "Painel admin"]
  },
  {
    icon: "wrench" as ServiceIcon,
    title: "Outros",
    description:
      "Integrações com APIs, automações, dashboards analíticos ou qualquer demanda técnica específica. Se tem problema, tem solução.",
    highlights: ["Integrações", "Automações", "Consultoria"]
  }
];

export const problemSolution = [
  {
    problem: "Processos manuais",
    solution: "Sistema personalizado"
  },
  {
    problem: "Empresa sem presença digital",
    solution: "Site profissional"
  },
  {
    problem: "Ideia de produto",
    solution: "MVP ou SaaS"
  },
  {
    problem: "Informações espalhadas",
    solution: "Dashboard centralizado"
  }
];

export const steps = [
  {
    number: "01",
    title: "Conversa inicial",
    description:
      "Você me conta a ideia, o problema ou o que precisa. Sem formulários longos, sem burocracia."
  },
  {
    number: "02",
    title: "Proposta clara",
    description: "Envio escopo, prazo e valor. Sem surpresas no meio do caminho."
  },
  {
    number: "03",
    title: "Desenvolvimento",
    description:
      "Trabalho com atualizações frequentes para que você acompanhe o progresso."
  },
  {
    number: "04",
    title: "Entrega e suporte",
    description: "Projeto entregue, documentado e com suporte pós-lançamento."
  }
];

export const projects = [
  {
    title: "Sistema de Gestão de Equipamentos de TI",
    description:
      "Aplicação web para controle completo do parque tecnológico de órgãos públicos. Cadastro de ativos, histórico de manutenções e alocação por setor.",
    tags: ["React", "Node.js", "MongoDB", "Docker"],
    image: "/projects/gestaoTI.png",
    github: "https://github.com/joaokleiin/assetti"
    
  }
];

export const stats = [
  { value: "5+", label: "Projetos entregues" },
  { value: "3+", label: "Sistemas desenvolvidos" },
  { value: "10+", label: "Tecnologias dominadas" },
  { value: "100%", label: "Comprometimento" }
];

export const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "MongoDB",
  "PostgreSQL",
  "Docker",
  "Tailwind CSS",
  "Framer Motion",
  "GitHub",
  "Figma"
];

export const preferredStack = ["React", "Next.js", "TypeScript", "Node.js", "Docker"];
