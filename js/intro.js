function applyGlitch() {
  const introText = document.getElementById("intro-text");
  introText?.classList.add("glitch");
  setTimeout(() => introText?.classList.remove("glitch"), 300);
}

window.addEventListener("load", () => {
  if (new URLSearchParams(window.location.search).has("skipIntro")) {
    document.getElementById("intro-overlay").style.display = "none";
    document.getElementById("main-content").style.opacity = "1";
    initThreeBackground();
    initScrollAnimations();
    return;
  }

  if (typeof gsap === "undefined") {
    document.getElementById("intro-overlay").style.display = "none";
    document.getElementById("main-content").style.opacity = "1";
    initThreeBackground();
    initScrollAnimations();
    return;
  }

  const tl = gsap.timeline({
    onComplete: () => {
      document.getElementById("intro-overlay").style.display = "none";
      initThreeBackground();
      initScrollAnimations();
    }
  });

  tl.to("#intro-text", { opacity: 1, duration: 0.6 })
    .to("#intro-text", { duration: 0.7 })
    .call(() => {
      applyGlitch();
      document.getElementById("intro-text").textContent = "I'm João.";
    })
    .to("#intro-text", { duration: 0.6 })
    .call(() => {
      document.getElementById("intro-text").textContent = "Welcome.";
    })
    .to("#intro-text", { duration: 0.6 })
    .to("#intro-overlay", { scaleY: 0, transformOrigin: "top", duration: 1, ease: "power4.inOut" })
    .to("#main-content", { opacity: 1, duration: 0.4 }, "-=0.3");
});
