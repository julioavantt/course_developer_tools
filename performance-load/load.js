const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const NUM_BALLS = 80;
const RADIO = 14;

class Ball {
  constructor() {
    this.x = Math.random() * (canvas.width - 2 * RADIO) + RADIO;
    this.y = Math.random() * (canvas.height - 2 * RADIO) + RADIO;
    this.vx = (Math.random() - 0.5) * 5;
    this.vy = (Math.random() - 0.5) * 5;
    this.color = "#cee42f";
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, RADIO, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.closePath();
  }

  move() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x + RADIO > canvas.width || this.x - RADIO < 0) this.vx *= -1;
    if (this.y + RADIO > canvas.height || this.y - RADIO < 0) this.vy *= -1;
  }
}

const balls = [];

for (let i = 0; i < NUM_BALLS; i++) balls.push(new Ball());

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  balls.forEach((p) => {
    p.move();
    p.draw();
  });
  requestAnimationFrame(animate);
}

animate();
