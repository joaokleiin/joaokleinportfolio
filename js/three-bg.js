let backgroundStarted = false;

function initThreeBackground() {
  if (backgroundStarted) return;
  backgroundStarted = true;

  const canvas = document.getElementById("bg-canvas") || (() => {
    const c = document.createElement("canvas");
    c.id = "bg-canvas";
    c.setAttribute("aria-hidden", "true");
    c.style.cssText = "position:fixed;top:0;left:0;z-index:-1;pointer-events:none;will-change:transform;";
    document.body.prepend(c);
    return c;
  })();

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  const isMobile = W < 768;
  const COUNT = isMobile ? 280 : 520;
  const SPEED_BASE = 0.8;
  const TAIL_LENGTH = 0.04;
  const particles = [];
  let scrollRatio = 0;
  let animFrameId = 0;
  let lastTime = 0;
  const FPS_CAP = 30;
  const INTERVAL = 1000 / FPS_CAP;
  let t = 0;

  function noise(x, y, time) {
    return (
      Math.sin(x * 0.008 + time * 0.6) * Math.cos(y * 0.008 + time * 0.4) +
      Math.sin(x * 0.015 - time * 0.3) * Math.cos(y * 0.02 + time * 0.7) * 0.5 +
      Math.sin(x * 0.03 + time * 0.9) * Math.cos(y * 0.01 - time * 0.2) * 0.25
    );
  }

  function getAngle(x, y, time) {
    const turbulence = 1 + scrollRatio * 2.5;
    return noise(x, y, time) * Math.PI * 2 * turbulence;
  }

  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(random = false) {
      this.x = Math.random() * W;
      this.y = random ? Math.random() * H : (Math.random() < 0.5 ? -2 : H + 2);
      this.px = this.x;
      this.py = this.y;
      this.life = 0;
      this.maxLife = 180 + Math.random() * 200;
      this.speed = SPEED_BASE + Math.random() * 0.6;
      const mix = Math.random();
      this.r = Math.round(125 + mix * 130);
      this.g = Math.round(211 + mix * 44);
      this.b = 252;
      this.baseAlpha = 0.3 + Math.random() * 0.45;
    }

    update(time) {
      this.px = this.x;
      this.py = this.y;
      const angle = getAngle(this.x, this.y, time);
      this.x += Math.cos(angle) * this.speed;
      this.y += Math.sin(angle) * this.speed;
      this.life += 1;

      if (this.life > this.maxLife || this.x < -10 || this.x > W + 10 || this.y < -10 || this.y > H + 10) {
        this.reset();
      }
    }

    draw() {
      const progress = this.life / this.maxLife;
      const fade = progress < 0.1 ? progress / 0.1 : progress > 0.85 ? (1 - progress) / 0.15 : 1;
      const alpha = this.baseAlpha * fade;
      ctx.strokeStyle = `rgba(${this.r}, ${this.g}, ${this.b}, ${alpha})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(this.px, this.py);
      ctx.lineTo(this.x, this.y);
      ctx.stroke();
    }
  }

  for (let i = 0; i < COUNT; i += 1) {
    particles.push(new Particle());
  }

  const docHeight = () => document.documentElement.scrollHeight - window.innerHeight;

  window.addEventListener("scroll", () => {
    scrollRatio = docHeight() > 0 ? window.scrollY / docHeight() : 0;
  }, { passive: true });

  window.addEventListener("resize", () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = 0;
      return;
    }

    if (!document.hidden && !animFrameId) {
      lastTime = 0;
      animFrameId = requestAnimationFrame(animate);
    }
  });

  function animate(timestamp) {
    animFrameId = requestAnimationFrame(animate);

    if (timestamp - lastTime < INTERVAL) return;
    lastTime = timestamp - ((timestamp - lastTime) % INTERVAL);

    t += 0.004 + scrollRatio * 0.008;
    ctx.fillStyle = `rgba(8, 12, 20, ${TAIL_LENGTH + scrollRatio * 0.04})`;
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < particles.length; i += 1) {
      particles[i].update(t);
      particles[i].draw();
    }
  }

  animFrameId = requestAnimationFrame(animate);
}
