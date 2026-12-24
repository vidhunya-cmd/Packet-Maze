const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const levelDisplay = document.getElementById("levelDisplay");
const movesDisplay = document.getElementById("movesDisplay");
const statusDisplay = document.getElementById("statusDisplay");
const startOverlay = document.getElementById("startOverlay");
const winOverlay = document.getElementById("winOverlay");
const winMessage = document.getElementById("winMessage");
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const resetBtn = document.getElementById("resetBtn");

// 0 = path, 1 = wall, 2 = start (SRC), 3 = destination (DST)
const MAZE = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 2, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  [1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1],
  [1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 3, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

const ROWS = MAZE.length;
const COLS = MAZE[0].length;
const TILE_SIZE = canvas.width / COLS;

const state = {
  started: false,
  won: false,
  level: 1,
  moves: 0,
  player: { x: 1, y: 1 },
  trail: [],
};

function findTile(type) {
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (MAZE[y][x] === type) {
        return { x, y };
      }
    }
  }
  return { x: 1, y: 1 };
}

function resetGame() {
  const start = findTile(2);
  state.player = { x: start.x, y: start.y };
  state.trail = [{ x: start.x, y: start.y }];
  state.moves = 0;
  state.won = false;
  winOverlay.classList.add("hidden");
  updateHud();
  render();
}

function startGame() {
  state.started = true;
  startOverlay.classList.add("hidden");
  resetGame();
}

function updateHud() {
  levelDisplay.textContent = String(state.level);
  movesDisplay.textContent = String(state.moves);
  if (!state.started) {
    statusDisplay.textContent = "READY";
  } else if (state.won) {
    statusDisplay.textContent = "DELIVERED";
  } else {
    statusDisplay.textContent = "ROUTING";
  }
}

function movePlayer(dx, dy) {
  if (!state.started || state.won) return;

  const nextX = state.player.x + dx;
  const nextY = state.player.y + dy;

  if (nextY < 0 || nextY >= ROWS || nextX < 0 || nextX >= COLS) return;
  if (MAZE[nextY][nextX] === 1) return;

  state.player.x = nextX;
  state.player.y = nextY;
  state.moves += 1;
  state.trail.push({ x: nextX, y: nextY });

  if (MAZE[nextY][nextX] === 3) {
    state.won = true;
    winMessage.textContent = `Delivered in ${state.moves} moves.`;
    winOverlay.classList.remove("hidden");
  }

  updateHud();
  render();
}

function drawGrid() {
  // Deep dark-blue arena gradient
  const bgGrad = ctx.createRadialGradient(
    canvas.width / 2,
    canvas.height / 2,
    40,
    canvas.width / 2,
    canvas.height / 2,
    canvas.width * 0.72
  );
  bgGrad.addColorStop(0, "#081a36");
  bgGrad.addColorStop(1, "#030b18");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Faint glowing network lines across the arena
  ctx.save();
  ctx.strokeStyle = "rgba(0, 212, 255, 0.09)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= COLS; x++) {
    const px = x * TILE_SIZE;
    ctx.beginPath();
    ctx.moveTo(px, 0);
    ctx.lineTo(px, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y <= ROWS; y++) {
    const py = y * TILE_SIZE;
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(canvas.width, py);
    ctx.stroke();
  }
  ctx.restore();

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const px = x * TILE_SIZE;
      const py = y * TILE_SIZE;
      const tile = MAZE[y][x];

      if (tile === 1) {
        ctx.fillStyle = "#0e274a";
        ctx.fillRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
        ctx.strokeStyle = "rgba(0, 212, 255, 0.35)";
        ctx.lineWidth = 1.25;
        ctx.strokeRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
      } else {
        // Subtle intersection node dot for the network feel
        ctx.fillStyle = "rgba(0, 229, 255, 0.16)";
        ctx.fillRect(px + TILE_SIZE / 2 - 1, py + TILE_SIZE / 2 - 1, 2, 2);
      }

      if (tile === 2) {
        ctx.fillStyle = "rgba(0, 229, 255, 0.18)";
        ctx.fillRect(px + 3, py + 3, TILE_SIZE - 6, TILE_SIZE - 6);
        ctx.strokeStyle = "#00e5ff";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px + 4, py + 4, TILE_SIZE - 8, TILE_SIZE - 8);
        ctx.fillStyle = "#00e5ff";
        ctx.font = "bold 9px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("SRC", px + TILE_SIZE / 2, py + TILE_SIZE / 2);
      }

      if (tile === 3) {
        ctx.fillStyle = "rgba(34, 245, 154, 0.18)";
        ctx.fillRect(px + 3, py + 3, TILE_SIZE - 6, TILE_SIZE - 6);
        ctx.strokeStyle = "#22f59a";
        ctx.lineWidth = 2;
        ctx.strokeRect(px + 4, py + 4, TILE_SIZE - 8, TILE_SIZE - 8);
        ctx.fillStyle = "#22f59a";
        ctx.font = "bold 9px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("DST", px + TILE_SIZE / 2, py + TILE_SIZE / 2);
      }
    }
  }
}

function drawTrail() {
  if (state.trail.length < 2) return;

  ctx.save();
  ctx.strokeStyle = "rgba(0, 229, 255, 0.35)";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();

  state.trail.forEach((pt, idx) => {
    const cx = pt.x * TILE_SIZE + TILE_SIZE / 2;
    const cy = pt.y * TILE_SIZE + TILE_SIZE / 2;
    if (idx === 0) ctx.moveTo(cx, cy);
    else ctx.lineTo(cx, cy);
  });

  ctx.stroke();
  ctx.restore();
}

function drawPacket() {
  const cx = state.player.x * TILE_SIZE + TILE_SIZE / 2;
  const cy = state.player.y * TILE_SIZE + TILE_SIZE / 2;
  const size = TILE_SIZE * 0.44;

  ctx.save();
  ctx.shadowColor = "#00e5ff";
  ctx.shadowBlur = 12;
  ctx.fillStyle = "#00e5ff";
  ctx.fillRect(cx - size / 2, cy - size / 2, size, size);

  ctx.fillStyle = "#03131f";
  ctx.fillRect(cx - size / 4, cy - size / 4, size / 2, size / 2);
  ctx.restore();
}

function render() {
  drawGrid();
  drawTrail();
  drawPacket();
}

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  if (["arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
    event.preventDefault();
  }

  if (key === "arrowup" || key === "w") movePlayer(0, -1);
  else if (key === "arrowdown" || key === "s") movePlayer(0, 1);
  else if (key === "arrowleft" || key === "a") movePlayer(-1, 0);
  else if (key === "arrowright" || key === "d") movePlayer(1, 0);
  else if (key === "r" && state.started) resetGame();
});

startBtn.addEventListener("click", startGame);
nextBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", () => {
  if (state.started) resetGame();
});

// Initial render
resetGame();
