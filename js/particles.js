/**
 * Interactive Dynamic Neural Particle Network
 * High-performance 60fps HTML5 Canvas Particle System
 */

(function () {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  // Avoid continuous canvas work on touch devices and for reduced motion.
  if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) {
    canvas.hidden = true;
    return;
  }

  const ctx = canvas.getContext('2d');
  let particlesArray = [];
  let animationFrameId;

  // Window sizing
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();

  // Mouse interaction state
  const mouse = {
    x: null,
    y: null,
    radius: 140
  };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  let lastWidth = window.innerWidth;

  window.addEventListener('resize', () => {
    const widthChanged = window.innerWidth !== lastWidth;
    lastWidth = window.innerWidth;
    resizeCanvas();
    if (widthChanged) {
      initParticles();
    }
  });

  // Get dynamic RGB from CSS variable
  function getPrimaryRGB() {
    const style = getComputedStyle(document.documentElement);
    const rgbStr = style.getPropertyValue('--primary-rgb').trim();
    return rgbStr || '0, 242, 254';
  }

  // Particle Class
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.baseX = this.x;
      this.baseY = this.y;
      this.density = (Math.random() * 20) + 1;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.alpha = Math.random() * 0.6 + 0.2;
    }

    draw(rgb) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fillStyle = `rgba(${rgb}, ${this.alpha})`;
      ctx.fill();
    }

    update() {
      // Natural floating movement
      this.x += this.vx;
      this.y += this.vy;

      // Bounce off screen boundaries
      if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
      if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

      // Mouse interaction (repulsion)
      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {
          let forceDirectionX = dx / distance;
          let forceDirectionY = dy / distance;
          let maxDistance = mouse.radius;
          let force = (maxDistance - distance) / maxDistance;
          let directionX = forceDirectionX * force * this.density;
          let directionY = forceDirectionY * force * this.density;

          this.x -= directionX;
          this.y -= directionY;
        }
      }
    }
  }

  function initParticles() {
    particlesArray = [];
    const particleCount = Math.floor((canvas.width * canvas.height) / 14000);
    const count = Math.min(Math.max(particleCount, 40), 100);

    for (let i = 0; i < count; i++) {
      particlesArray.push(new Particle());
    }
  }

  function connectParticles(rgb) {
    const maxDistance = 120;
    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a + 1; b < particlesArray.length; b++) {
        let dx = particlesArray[a].x - particlesArray[b].x;
        let dy = particlesArray[a].y - particlesArray[b].y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < maxDistance) {
          let opacity = (1 - (distance / maxDistance)) * 0.25;
          ctx.strokeStyle = `rgba(${rgb}, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const rgb = getPrimaryRGB();

    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw(rgb);
    }
    connectParticles(rgb);

    if (!document.hidden) animationFrameId = requestAnimationFrame(animate);
  }

  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(animationFrameId);
    if (!document.hidden) animate();
  });
  initParticles();
  animate();
})();
