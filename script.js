// Interactive Canvas Background Animation
const canvas = document.getElementById('interactive-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');

  // Set canvas size
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Mouse position
  let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  // Particle class
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.radius = Math.random() * 2 + 1;
      this.opacity = Math.random() * 0.5 + 0.3;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
    }

    draw() {
      ctx.fillStyle = `rgba(77, 181, 255, ${this.opacity})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    distance(x, y) {
      const dx = this.x - x;
      const dy = this.y - y;
      return Math.sqrt(dx * dx + dy * dy);
    }
  }

  // Create particles
  const particles = [];
  const particleCount = 60;
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Draw line between particles
  function drawLine(p1, p2, maxDistance = 150) {
    const distance = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
    if (distance < maxDistance) {
      const opacity = (1 - distance / maxDistance) * 0.3;
      ctx.strokeStyle = `rgba(77, 181, 255, ${opacity})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
  }

  // Animation loop
  function animate() {
    ctx.fillStyle = 'rgba(232, 238, 245, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle) => {
      particle.update();
      particle.draw();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        drawLine(particles[i], particles[j]);
      }
    }

    particles.forEach((particle) => {
      const distToMouse = particle.distance(mouse.x, mouse.y);
      if (distToMouse < 200) {
        const opacity = (1 - distToMouse / 200) * 0.5;
        ctx.strokeStyle = `rgba(0, 86, 210, ${opacity})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    });

    requestAnimationFrame(animate);
  }

  animate();
}

// Year update
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal animation
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));

// Contact form
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert("Merci de remplir tous les champs !");
    return;
  }

  const subject = encodeURIComponent(`Message de ${name}`);
  const body = encodeURIComponent(`Nom : ${name}\nEmail : ${email}\n\n${message}`);
  window.location.href = `mailto:hosamhlawa9@gmail.com?subject=${subject}&body=${body}`;
}
