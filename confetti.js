const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let confettiPieces = [];
let confettiActive = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createConfetti() {
  const colors = ["#ff6b6b", "#feca57", "#48dbfb", "#1dd1a1", "#5f27cd"];

  confettiPieces = [];

  for (let i = 0; i < 80; i++) {
    confettiPieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 10 + 6, // lebar (persegi panjang)
      h: Math.random() * 18 + 8, // tinggi
      fallSpeed: Math.random() * 4 + 2,
      sway: Math.random() * 2 - 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 6 - 3,
    });
  }

  confettiActive = true;
  animateConfetti();
}

function stopConfetti() {
  confettiActive = false;
  confettiPieces = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function stopConfettiSmooth() {
  confettiActive = false;
  setTimeout(() => {
    confettiPieces = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, 500);
}

function animateConfetti() {
  if (!confettiActive) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettiPieces.forEach((p) => {
    ctx.save();

    ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
    ctx.rotate((p.rotation * Math.PI) / 180);

    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);

    ctx.restore();
  });

  confettiPieces.forEach((p) => {
    p.y += p.fallSpeed;
    p.x += Math.sin(p.y * 0.01) * p.sway;
    p.rotation += p.rotationSpeed;

    if (p.y > canvas.height) {
      p.y = -20;
      p.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(animateConfetti);
}
