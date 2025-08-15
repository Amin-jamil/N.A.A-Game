console.log("game.js loaded");

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Set warna stroke supaya nampak
ctx.strokeStyle = 'white';
ctx.lineWidth = 2;

let playerX = 400;
let playerY = 500;
let bullets =[];


function drawPlayer() {
  // kepala
  ctx.beginPath();
  ctx.arc(playerX, playerY - 40, 20, 0, Math.PI * 2);
  ctx.stroke();

  // badan
  ctx.beginPath();
  ctx.moveTo(playerX, playerY - 20);
  ctx.lineTo(playerX, playerY + 30);
  ctx.stroke();

  // tangan
  ctx.beginPath();
  ctx.moveTo(playerX - 20, playerY);
  ctx.lineTo(playerX + 20, playerY);
  ctx.stroke();

  // kaki kiri
  ctx.beginPath();
  ctx.moveTo(playerX, playerY + 30);
  ctx.lineTo(playerX - 20, playerY + 60);
  ctx.stroke();

  // kaki kanan
  ctx.beginPath();
  ctx.moveTo(playerX, playerY + 30);
  ctx.lineTo(playerX + 20, playerY + 60);
  ctx.stroke();
}

function drawBullets() {
  ctx.fillStyle = "red";
  bullets.forEach(bullet => {
    ctx.fillRect(bullet.x - 2, bullet.y, 4, 10);
  });
}

// Kawalan kiri kanan
document.addEventListener('keydown', function(e) {
  if (e.key === "ArrowLeft") {
    playerX -= 10;
  }
  if (e.key === "ArrowRight") {
    playerX += 10;
  }
  if (e.key === " ") {
    bullets.push({ x: playerX, y: playerY - 50});
  }
});


document.getElementById('leftBtn').addEventListener('click', () => { playerX -= 10;});

document.getElementById('rightBtn').addEventListener('click', () => { playerX += 10;});

document.getElementById('shootBtn').addEventListener('click', () => { x: playerX, y: playerY - 50;});
});

function updateBullets() {
  bullets.forEach(bullet => {
    bullet.y -= 5;
  });

  
  bullets = bullets.filter(bullet => bullet.y > 0);
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPlayer();
  drawBullets();
  updateBullets();
  requestAnimationFrame(gameLoop);
}

gameLoop();


