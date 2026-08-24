const HERO_PHRASES = [
  "< Hello, World! />",
  "< Frontend Developer />",
  "< Problem Solver />",
  "< Creative Coder />",
  "< UI Enthusiast />"
];

let typewriterIndex = 0;
let typewriterRunning = false;

function startHeroTypewriter() {
  if (typewriterRunning || typeof gsap === "undefined" || typeof TextPlugin === "undefined") return;

  typewriterRunning = true;
  gsap.registerPlugin(TextPlugin);

  const typeEl = document.getElementById("typewriter-text");
  if (!typeEl) return;

  function typePhrase() {
    const phrase = HERO_PHRASES[typewriterIndex];
    typewriterIndex = (typewriterIndex + 1) % HERO_PHRASES.length;

    gsap.timeline({
      onComplete: () => {
        gsap.delayedCall(1.8, erasePhrase);
      }
    }).to(typeEl, {
      duration: phrase.length * 0.045,
      text: { value: phrase, delimiter: "" },
      ease: "none"
    });
  }

  function erasePhrase() {
    const current = typeEl.textContent || "";
    gsap.timeline({ onComplete: typePhrase }).to(typeEl, {
      duration: current.length * 0.025,
      text: { value: "", delimiter: "" },
      ease: "none"
    });
  }

  typePhrase();
}

window.startHeroTypewriter = startHeroTypewriter;

function initScrollAnimations() {
  if (typeof gsap === "undefined") return;

  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  ScrollTrigger.config({ limitCallbacks: true, syncInterval: 40 });

  gsap.fromTo(".hero-name span", { y: 80, opacity: 0 }, {
    y: 0,
    opacity: 1,
    duration: 0.9,
    stagger: 0.15,
    ease: "power3.out",
    delay: 0.15
  });

  gsap.fromTo(".hero-tag", { y: 24, opacity: 0 }, {
    y: 0,
    opacity: 1,
    duration: 0.7,
    ease: "power3.out",
    delay: 0.55
  });

  gsap.fromTo(".hero-tagline", { y: 18, opacity: 0 }, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: "power3.out",
    delay: 0.72
  });

  gsap.utils.toArray(".section-title").forEach((el) => {
    gsap.fromTo(el, { y: 48, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        invalidateOnRefresh: false,
        fastScrollEnd: true
      }
    });
  });

  gsap.fromTo(".reveal-left", { x: -60, opacity: 0 }, {
    x: 0,
    opacity: 1,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#about",
      start: "top 72%",
      invalidateOnRefresh: false,
      fastScrollEnd: true
    }
  });

  gsap.fromTo(".reveal-right", { x: 60, opacity: 0 }, {
    x: 0,
    opacity: 1,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#about",
      start: "top 72%",
      invalidateOnRefresh: false,
      fastScrollEnd: true
    }
  });

  gsap.fromTo(".skill-item", { y: 18, opacity: 0 }, {
    y: 0,
    opacity: 1,
    duration: 0.45,
    stagger: 0.04,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".skills-section",
      start: "top 82%",
      invalidateOnRefresh: false,
      fastScrollEnd: true
    }
  });

  gsap.fromTo(".project-card", { y: 80, opacity: 0 }, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#projects",
      start: "top 80%",
      invalidateOnRefresh: false,
      fastScrollEnd: true
    }
  });

  gsap.fromTo(".timeline-item", { x: -40, opacity: 0 }, {
    x: 0,
    opacity: 1,
    duration: 0.75,
    stagger: 0.18,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".timeline",
      start: "top 82%",
      invalidateOnRefresh: false,
      fastScrollEnd: true
    }
  });

  gsap.utils.toArray(".nav-links a").forEach((link) => {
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
      invalidateOnRefresh: false,
      fastScrollEnd: true,
      onToggle: (self) => {
        if (!self.isActive) return;
        document.querySelectorAll(".nav-links a").forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${section.id}`);
        });
      }
    });
  });
}
