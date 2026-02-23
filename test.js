const links = document.querySelectorAll('.nav-link');

links.forEach(link => {
  link.addEventListener('click', function () {
    links.forEach(l => l.classList.remove('active-link'));
    this.classList.add('active-link');
  });
});
window.addEventListener("scroll", function () {
  const header = document.querySelector(".main-header");
  header.classList.toggle("scrolled", window.scrollY > 10);
});

// hero


// const canvas = document.getElementById("particleCanvas");
// const ctx = canvas.getContext("2d");

// canvas.width = window.innerWidth;
// canvas.height = window.innerHeight;

// let particles = [];

// for (let i = 0; i < 80; i++) {
//   particles.push({
//     x: Math.random() * canvas.width,
//     y: Math.random() * canvas.height,
//     dx: (Math.random() - 0.5) * 1,
//     dy: (Math.random() - 0.5) * 1,
//     radius: 2
//   });
// }

// function drawParticles() {
//   ctx.clearRect(0, 0, canvas.width, canvas.height);

//   particles.forEach(p => {
//     p.x += p.dx;
//     p.y += p.dy;

//     if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
//     if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

//     ctx.beginPath();
//     ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
//     ctx.fillStyle = "#1e90ff";
//     ctx.fill();
//   });

//   requestAnimationFrame(drawParticles);
// }

// drawParticles();

// window.addEventListener("resize", () => {
//   canvas.width = window.innerWidth;
//   canvas.height = window.innerHeight;
// });

const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particlesArray = [];
const numberOfParticles = 90;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = 2;
    this.speedX = (Math.random() - 0.5) * 0.7;
    this.speedY = (Math.random() - 0.5) * 0.7;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = "#2f80ff";
    ctx.shadowColor = "#2f80ff";
    ctx.shadowBlur = 15;
    ctx.fill();
  }
}

function init() {
  particlesArray = [];
  for (let i = 0; i < numberOfParticles; i++) {
    particlesArray.push(new Particle());
  }
}
init();

function connectParticles() {
  for (let a = 0; a < particlesArray.length; a++) {
    for (let b = a; b < particlesArray.length; b++) {
      let dx = particlesArray[a].x - particlesArray[b].x;
      let dy = particlesArray[a].y - particlesArray[b].y;
      let distance = dx * dx + dy * dy;

      if (distance < 10000) {
        ctx.beginPath();
        ctx.strokeStyle = "rgba(47,128,255,0.15)";
        ctx.lineWidth = 1;
        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
        ctx.stroke();
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particlesArray.forEach(p => {
    p.update();
    p.draw();
  });

  connectParticles();

  requestAnimationFrame(animate);
}

animate();