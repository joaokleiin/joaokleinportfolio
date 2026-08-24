function initScrollAnimations() {
  if (typeof gsap === "undefined") return;

  gsap.registerPlugin(ScrollTrigger, TextPlugin, ScrollToPlugin);

  gsap.to(".hero-kicker", {
    text: document.querySelector(".hero-kicker")?.dataset.text || "< Hello, World! />",
    duration: 1,
    ease: "none"
  });

  gsap.from(".hero-title span", {
    y: 80,
    opacity: 0,
    duration: 0.9,
    stagger: 0.15,
    ease: "power3.out",
    delay: 0.15
  });

  gsap.from(".hero-role", {
    y: 30,
    opacity: 0,
    duration: 0.75,
    ease: "power3.out",
    delay: 0.55
  });

  gsap.from(".hero-tagline", {
    opacity: 0,
    duration: 0.8,
    delay: 0.72
  });

  gsap.from(".hero-actions .btn", {
    scale: 0.8,
    opacity: 0,
    duration: 0.55,
    stagger: 0.1,
    ease: "back.out(1.4)",
    delay: 0.85
  });

  gsap.utils.toArray(".section-title").forEach((el) => {
    gsap.from(el, {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%" }
    });
  });

  gsap.from(".reveal-left", {
    x: -60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: { trigger: "#about", start: "top 72%" }
  });

  gsap.from(".reveal-right", {
    x: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: { trigger: "#about", start: "top 72%" }
  });

  gsap.from(".skill-badges span", {
    y: 20,
    opacity: 0,
    duration: 0.45,
    stagger: 0.04,
    ease: "power2.out",
    scrollTrigger: { trigger: ".skills-wrap", start: "top 82%" }
  });

  gsap.from(".project-card", {
    y: 80,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: { trigger: "#projects", start: "top 80%" }
  });

  gsap.from(".timeline-item", {
    x: -40,
    opacity: 0,
    duration: 0.75,
    stagger: 0.18,
    ease: "power3.out",
    scrollTrigger: { trigger: ".timeline", start: "top 82%" }
  });

  gsap.utils.toArray(".nav-links a, .nav-logo, .hero-actions a, .scroll-indicator").forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = link.getAttribute("href");
      if (!target || !target.startsWith("#") || target === "#") return;
      event.preventDefault();
      gsap.to(window, { scrollTo: { y: target, offsetY: 70 }, duration: 1, ease: "power3.inOut" });
      window.closeMobileMenu?.();
    });
  });

  const sections = gsap.utils.toArray("section[id]");
  sections.forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: "top center",
      end: "bottom center",
      onToggle: (self) => {
        if (!self.isActive) return;
        document.querySelectorAll(".nav-links a").forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${section.id}`);
        });
      }
    });
  });
}
