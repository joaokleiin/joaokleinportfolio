const projects = {
  "ti-management": {
    title: "Sistema de Gestão de Equipamentos de TI",
    description: `
      Sistema web desenvolvido para auxiliar na gestão e controle do parque de equipamentos de
      informática em ambientes corporativos e órgãos públicos.

      Permite o cadastro completo de ativos de TI, rastreamento por número de série/patrimônio,
      histórico de manutenções realizadas, alocação por setor ou usuário, e geração de relatórios
      de inventário.
    `,
    tech: ["React", "Node.js", "MongoDB", "Docker", "JavaScript"],
    github: "#",
    status: "Em desenvolvimento"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initCursor();
  initModal();
});

function initNavbar() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.querySelector(".hamburger");
  const links = document.querySelector(".nav-links");

  const updateNav = () => {
    navbar?.classList.toggle("is-scrolled", window.scrollY > 50);
  };

  updateNav();
  window.addEventListener("scroll", updateNav, { passive: true });

  window.closeMobileMenu = () => {
    links?.classList.remove("is-open");
    hamburger?.classList.remove("is-open");
    hamburger?.setAttribute("aria-expanded", "false");
  };

  hamburger?.addEventListener("click", () => {
    const open = !links.classList.contains("is-open");
    links.classList.toggle("is-open", open);
    hamburger.classList.toggle("is-open", open);
    hamburger.setAttribute("aria-expanded", String(open));

    if (open && typeof gsap !== "undefined") {
      gsap.fromTo(".nav-links li", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.32, stagger: 0.06, ease: "power2.out" });
    }
  });
}

function initCursor() {
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  if (!dot || !ring || window.matchMedia("(pointer: coarse)").matches) return;

  const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const dotPos = { ...mouse };
  const ringPos = { ...mouse };

  window.addEventListener("mousemove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
  }, { passive: true });

  document.querySelectorAll("a, button, .project-card").forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("is-hovering"));
    el.addEventListener("mouseleave", () => ring.classList.remove("is-hovering"));
  });

  function lerp(start, end, amount) {
    return start + (end - start) * amount;
  }

  function animateCursor() {
    dotPos.x = lerp(dotPos.x, mouse.x, 0.35);
    dotPos.y = lerp(dotPos.y, mouse.y, 0.35);
    ringPos.x = lerp(ringPos.x, mouse.x, 0.14);
    ringPos.y = lerp(ringPos.y, mouse.y, 0.14);
    dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) translate(-50%, -50%)`;
    ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(animateCursor);
  }

  animateCursor();
}

function initModal() {
  const overlay = document.getElementById("modal-overlay");
  const content = document.getElementById("modal-content");
  const body = document.getElementById("modal-body");
  const close = document.getElementById("modal-close");
  if (!overlay || !content || !body || !close) return;

  document.querySelectorAll(".btn-card-details").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.closest(".project-card")?.dataset.project;
      if (!key || !projects[key]) return;
      openProjectModal(projects[key]);
    });
  });

  close.addEventListener("click", closeModal);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !overlay.classList.contains("hidden")) closeModal();
  });

  function openProjectModal(project) {
    body.innerHTML = `
      <h2 id="modal-title">${project.title}</h2>
      <p>${project.description.trim().replace(/\n+/g, "</p><p>")}</p>
      <div class="modal-tech">
        ${project.tech.map((item) => `<span class="tag">${item}</span>`).join("")}
      </div>
      <p class="modal-status">${project.status}</p>
      <a class="btn btn-secondary modal-link magnetic" href="${project.github}" target="_blank" rel="noopener">
        <i class="fab fa-github" aria-hidden="true"></i> Repositório
      </a>
    `;

    overlay.classList.remove("hidden");
    overlay.setAttribute("aria-hidden", "false");

    if (typeof gsap !== "undefined") {
      gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power2.out" });
      gsap.fromTo(content, { scale: 0.85, y: 30, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.2)" });
    }
  }

  function closeModal() {
    if (typeof gsap === "undefined") {
      overlay.classList.add("hidden");
      overlay.setAttribute("aria-hidden", "true");
      return;
    }

    gsap.to(content, { scale: 0.92, y: 18, opacity: 0, duration: 0.22, ease: "power2.in" });
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => {
        overlay.classList.add("hidden");
        overlay.setAttribute("aria-hidden", "true");
        gsap.set([overlay, content], { clearProps: "all" });
      }
    });
  }
}
