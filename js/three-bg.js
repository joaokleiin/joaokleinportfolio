let threeBackgroundStarted = false;

function initThreeBackground() {
  if (threeBackgroundStarted || typeof THREE === "undefined") return;
  threeBackgroundStarted = true;

  const isMobile = window.innerWidth < 768;
  const isVerySmall = window.innerWidth < 500;
  const PARTICLE_COUNT = isMobile ? 350 : 900;
  const CONNECTION_DISTANCE = isMobile ? 95 : 120;
  const PARTICLE_SIZE = isMobile ? 0.7 : 0.8;
  const SPEED = 0.003;
  const bounds = { x: 800, y: 800, z: 400 };

  const canvasHost = document.body;
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050508, 0.0015);

  const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 1, 1200);
  camera.position.z = 360;

  const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.4 : 2));
  renderer.domElement.setAttribute("aria-hidden", "true");
  renderer.domElement.style.cssText = "position:fixed;top:0;left:0;z-index:-1;pointer-events:none;";
  canvasHost.appendChild(renderer.domElement);

  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const colors = new Float32Array(PARTICLE_COUNT * 3);
  const velocities = [];
  const basePositions = [];
  const green = new THREE.Color(0x00ff88);
  const cyan = new THREE.Color(0x00d4ff);

  for (let i = 0; i < PARTICLE_COUNT; i += 1) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * bounds.x;
    positions[i3 + 1] = (Math.random() - 0.5) * bounds.y;
    positions[i3 + 2] = (Math.random() - 0.5) * bounds.z;
    basePositions[i] = new THREE.Vector3(positions[i3], positions[i3 + 1], positions[i3 + 2]);

    const color = Math.random() > 0.5 ? green : cyan;
    colors[i3] = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;

    velocities.push(new THREE.Vector3(
      (Math.random() - 0.5) * SPEED * 48,
      (Math.random() - 0.5) * SPEED * 48,
      (Math.random() - 0.5) * SPEED * 32
    ));
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const particleMaterial = new THREE.PointsMaterial({
    size: PARTICLE_SIZE,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const particles = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particles);

  const maxConnections = isMobile ? 900 : 2600;
  const linePositions = new Float32Array(maxConnections * 6);
  const lineColors = new Float32Array(maxConnections * 6);
  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
  lineGeometry.setAttribute("color", new THREE.BufferAttribute(lineColors, 3));
  lineGeometry.setDrawRange(0, 0);

  const lineMaterial = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: isVerySmall ? 0 : 0.32,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
  scene.add(lines);

  const mouse = new THREE.Vector2(9999, 9999);
  const mouseWorld = new THREE.Vector3(9999, 9999, 0);

  window.addEventListener("pointermove", (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    mouseWorld.set(mouse.x * 360, mouse.y * 230, 0);
  }, { passive: true });

  function updateParticles() {
    let connectionIndex = 0;

    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      const i3 = i * 3;
      positions[i3] += velocities[i].x;
      positions[i3 + 1] += velocities[i].y;
      positions[i3 + 2] += velocities[i].z;

      if (Math.abs(positions[i3]) > bounds.x / 2) velocities[i].x *= -1;
      if (Math.abs(positions[i3 + 1]) > bounds.y / 2) velocities[i].y *= -1;
      if (Math.abs(positions[i3 + 2]) > bounds.z / 2) velocities[i].z *= -1;

      const dx = positions[i3] - mouseWorld.x;
      const dy = positions[i3 + 1] - mouseWorld.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 80) {
        const force = (80 - dist) / 80;
        positions[i3] += (dx / Math.max(dist, 1)) * force * 1.8;
        positions[i3 + 1] += (dy / Math.max(dist, 1)) * force * 1.8;
      }

      basePositions[i].set(positions[i3], positions[i3 + 1], positions[i3 + 2]);
    }

    if (!isVerySmall) {
      for (let i = 0; i < PARTICLE_COUNT; i += 1) {
        for (let j = i + 1; j < PARTICLE_COUNT; j += 1) {
          if (connectionIndex >= maxConnections) break;

          const dist = basePositions[i].distanceTo(basePositions[j]);
          if (dist < CONNECTION_DISTANCE) {
            const alpha = 1 - dist / CONNECTION_DISTANCE;
            const p = connectionIndex * 6;
            const i3 = i * 3;
            const j3 = j * 3;

            linePositions[p] = positions[i3];
            linePositions[p + 1] = positions[i3 + 1];
            linePositions[p + 2] = positions[i3 + 2];
            linePositions[p + 3] = positions[j3];
            linePositions[p + 4] = positions[j3 + 1];
            linePositions[p + 5] = positions[j3 + 2];

            for (let k = 0; k < 2; k += 1) {
              const c = p + k * 3;
              lineColors[c] = 0;
              lineColors[c + 1] = 1 * alpha;
              lineColors[c + 2] = 0.53 * alpha;
            }

            connectionIndex += 1;
          }
        }
      }
    }

    particleGeometry.attributes.position.needsUpdate = true;
    lineGeometry.attributes.position.needsUpdate = true;
    lineGeometry.attributes.color.needsUpdate = true;
    lineGeometry.setDrawRange(0, connectionIndex * 2);
  }

  function animate(time = 0) {
    updateParticles();
    const t = time * 0.001;
    camera.position.x = Math.sin(t * 0.1) * 50;
    camera.position.y = Math.cos(t * 0.08) * 24;
    camera.lookAt(0, 0, 0);
    particles.rotation.y = t * 0.03;
    lines.rotation.y = particles.rotation.y;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.4 : 2));
  });

  animate();
}
