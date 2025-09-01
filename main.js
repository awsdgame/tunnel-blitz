const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let playerAngle = 0; // angle around the tunnel
let speed = 5;
let obstacles = [];
let gameOver = false;
let score = 0;

// Controls
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") playerAngle -= 0.1;
  if (e.key === "ArrowRight") playerAngle += 0.1;
  if (e.key === "r" && gameOver) resetGame();
});

function spawnObstacle() {
  const angle = Math.random() * Math.PI * 2;
  obstacles.push({ z: canvas.height, angle });
}

function resetGame() {
  obstacles = [];
  score = 0;
  gameOver = false;
  speed = 5;
}
function update() {
  if (gameOver) return;

  if (Math.random() < 0.02) spawnObstacle();

  obstacles.forEach((o) => (o.z -= speed));

  // Collision check (better detection)
  const playerX = canvas.width / 2 + Math.cos(playerAngle) * 100;
  const playerY = canvas.height / 2 + Math.sin(playerAngle) * 100;

  obstacles.forEach((o) => {
    const ox = canvas.width / 2 + Math.cos(o.angle) * 100;
    const oy = canvas.height / 2 + Math.sin(o.angle) * 100;

    const dx = ox - playerX;
    const dy = oy - playerY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (o.z < 60 && dist < 35) {
      gameOver = true;
    }
  });

  // Remove passed
  obstacles = obstacles.filter((o) => o.z > 0);

  score++;
}


function drawTunnel() {
  ctx.strokeStyle = "#333";
  for (let i = 0; i < 20; i++) {
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2, 50 + i * 30, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawPlayer() {
  const x = canvas.width / 2 + Math.cos(playerAngle) * 100;
  const y = canvas.height / 2 + Math.sin(playerAngle) * 100;
  ctx.fillStyle = "cyan";
  ctx.beginPath();
  ctx.arc(x, y, 12, 0, Math.PI * 2); // smaller for fairness
  ctx.fill();
}

function drawObstacles() {
  obstacles.forEach((o) => {
    const x = canvas.width / 2 + Math.cos(o.angle) * 100;
    const y = canvas.height / 2 + Math.sin(o.angle) * 100;
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, Math.PI * 2); // slightly smaller than before
    ctx.fill();
  });
}

function drawHUD() {
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 20, 40);
  if (gameOver) {
    ctx.fillText("GAME OVER - Press R to Restart", canvas.width / 2 - 150, canvas.height / 2);
  }
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawTunnel();
  drawPlayer();
  drawObstacles();
  drawHUD();
  update();
  requestAnimationFrame(loop);
}

loop();
