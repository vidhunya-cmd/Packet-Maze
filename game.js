const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const levelDisplay = document.getElementById("levelDisplay");
const movesDisplay = document.getElementById("movesDisplay");
const scoreDisplay = document.getElementById("scoreDisplay");
const timerDisplay = document.getElementById("timerDisplay");
const statusDisplay = document.getElementById("statusDisplay");
const startOverlay = document.getElementById("startOverlay");
const winOverlay = document.getElementById("winOverlay");
const gameOverOverlay = document.getElementById("gameOverOverlay");
const pauseOverlay = document.getElementById("pauseOverlay");
const winMessage = document.getElementById("winMessage");
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const retryBtn = document.getElementById("retryBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const resetBtn = document.getElementById("resetBtn");

// 0 = path, 1 = wall, 2 = start (SRC), 3 = destination (DST), 4 = congestion (BUSY)
const LEVELS = [
  {
    name: "Tutorial",
    timeLimit: 75,
    packetSpeed: 12,
    routeStepTime: 0.17,
    maze: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 2, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 3, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
    hazards: [],
  },
  {
    name: "Network Core",
    timeLimit: 45,
    packetSpeed: 16,
    routeStepTime: 0.13,
    maze: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 2, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 1, 4, 0, 0, 0, 0, 1, 4, 0, 1],
      [1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 4, 0, 0, 0, 0, 1],
      [1, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1],
      [1, 0, 4, 0, 0, 1, 0, 0, 0, 0, 1, 0, 4, 0, 0, 1],
      [1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 3, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
    hazards: [
      { x1: 5, y1: 1, x2: 9, y2: 1, speed: 2.4 },
      { x1: 1, y1: 5, x2: 7, y2: 5, speed: 2.6 },
      { x1: 6, y1: 7, x2: 9, y2: 7, speed: 2.4 },
      { x1: 8, y1: 9, x2: 14, y2: 9, speed: 2.7 },
    ],
  },
  {
    name: "Mainframe Overload",
    timeLimit: 40,
    packetSpeed: 20,
    routeStepTime: 0.1,
    maze: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 4, 1],
      [1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 4, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 1, 4, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1],
      [1, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 1],
      [1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1],
      [1, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
    hazards: [
      { x1: 7, y1: 1, x2: 11, y2: 1, speed: 2.8 },
      { x1: 1, y1: 3, x2: 3, y2: 3, speed: 2.6 },
      { x1: 5, y1: 5, x2: 11, y2: 5, speed: 3.0 },
      { x1: 1, y1: 7, x2: 7, y2: 7, speed: 2.9 },
      { x1: 9, y1: 7, x2: 14, y2: 7, speed: 2.8 },
      { x1: 3, y1: 9, x2: 14, y2: 9, speed: 3.2 },
    ],
  },
];

let MAZE = LEVELS[0].maze;
const ROWS = MAZE.length;
const COLS = MAZE[0].length;
const TILE_SIZE = canvas.width / COLS;

function createHazards(levelIndex = 0) {
  return LEVELS[levelIndex].hazards.map((cfg) => ({
    ...cfg,
    x: cfg.x1,
    y: cfg.y1,
    dir: 1,
    progress: 0,
  }));
}

const state = {
  started: false,
  paused: false,
  won: false,
  gameOver: false,
  level: 1,
  moves: 0,
  score: 0,
  timeLeft: LEVELS[0].timeLimit,
  player: { x: 2, y: 3 },
  renderPos: { x: 2, y: 3 },
  trail: [],
  routeQueue: [],
  routeTimer: 0,
  collisionFlash: 0,
  hazards: createHazards(0),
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
  const levelIndex = Math.min(state.level - 1, LEVELS.length - 1);
  MAZE = LEVELS[levelIndex].maze;
  const start = findTile(2);
  state.player = { x: start.x, y: start.y };
  state.renderPos = { x: start.x, y: start.y };
  state.trail = [{ x: start.x, y: start.y }];
  state.routeQueue = [];
  state.routeTimer = 0;
  state.collisionFlash = 0;
  state.moves = 0;
  state.timeLeft = LEVELS[levelIndex].timeLimit;
  state.hazards = createHazards(levelIndex);
  state.won = false;
  state.gameOver = false;
  state.paused = false;
  winOverlay.classList.add("hidden");
  gameOverOverlay.classList.add("hidden");
  pauseOverlay.classList.add("hidden");
  pauseBtn.textContent = "Pause (P)";
  updateHud();
  render();
}

function togglePause() {
  if (!state.started || state.won || state.gameOver) return;
  state.paused = !state.paused;
  pauseOverlay.classList.toggle("hidden", !state.paused);
  pauseBtn.textContent = state.paused ? "Resume (P)" : "Pause (P)";
  updateHud();
}

function advanceLevel() {
  if (state.level < LEVELS.length) {
    state.level += 1;
  } else {
    state.level = 1;
    state.score = 0;
  }
  resetGame();
}

function startGame() {
  state.started = true;
  startOverlay.classList.add("hidden");
  resetGame();
}

let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, duration, type = "sine", volume = 0.08, delay = 0) {
  const ac = getAudioContext();
  if (!ac) return;
  const now = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(now);
  osc.stop(now + duration);
}

function playMoveSound() {
  playTone(540, 0.055, "sine", 0.045);
}

function playCollisionSound() {
  playTone(160, 0.14, "sawtooth", 0.07);
}

function playDeliverySound() {
  playTone(523.25, 0.12, "triangle", 0.08, 0);
  playTone(659.25, 0.12, "triangle", 0.08, 0.1);
  playTone(783.99, 0.24, "triangle", 0.09, 0.2);
}

function updateHud() {
  levelDisplay.textContent = String(state.level);
  movesDisplay.textContent = String(state.moves);
  scoreDisplay.textContent = String(state.score);
  const seconds = Math.max(0, Math.ceil(state.timeLeft));
  timerDisplay.textContent = `${seconds}s`;
  timerDisplay.style.color = seconds <= 10 ? "#ff4d6d" : "";
  if (!state.started) {
    statusDisplay.textContent = "READY";
    statusDisplay.style.color = "";
  } else if (state.paused) {
    statusDisplay.textContent = "PAUSED";
    statusDisplay.style.color = "#ffd180";
  } else if (state.won) {
    statusDisplay.textContent = "DELIVERED";
    statusDisplay.style.color = "#22f59a";
  } else if (state.gameOver) {
    statusDisplay.textContent = "TIME UP";
    statusDisplay.style.color = "#ff4d6d";
  } else if (state.collisionFlash > 0) {
    statusDisplay.textContent = "BLOCKED";
    statusDisplay.style.color = "#ff4d6d";
  } else {
    statusDisplay.textContent = "ROUTING";
    statusDisplay.style.color = "";
  }
}

function isObstacle(x, y) {
  return (
    y < 0 ||
    y >= ROWS ||
    x < 0 ||
    x >= COLS ||
    MAZE[y][x] === 1 ||
    MAZE[y][x] === 4
  );
}

function movePlayer(dx, dy) {
  if (!state.started || state.paused || state.won || state.gameOver) return false;

  const nextX = state.player.x + dx;
  const nextY = state.player.y + dy;

  // Collision detection with network obstacles / arena bounds
  if (isObstacle(nextX, nextY)) {
    state.routeQueue = [];
    state.collisionFlash = 0.35;
    playCollisionSound();
    updateHud();
    return false;
  }

  state.player.x = nextX;
  state.player.y = nextY;
  state.moves += 1;
  state.trail.push({ x: nextX, y: nextY });

  if (MAZE[nextY][nextX] === 3) {
    state.won = true;
    state.routeQueue = [];
    const points = Math.max(50, 200 - state.moves * 2);
    state.score += points;
    playDeliverySound();
    const isFinalLevel = state.level >= LEVELS.length;
    if (isFinalLevel) {
      winOverlay.querySelector("h2").textContent = "Victory!";
      winMessage.textContent = `All ${LEVELS.length} levels completed! Final score: ${state.score} pts (+${points} pts).`;
      nextBtn.textContent = "Play Again";
    } else {
      winOverlay.querySelector("h2").textContent = "Level Completed!";
      winMessage.textContent = `Level ${state.level} completed! +${points} pts (reached DST in ${state.moves} moves).`;
      nextBtn.textContent = "Next Level";
    }
    winOverlay.classList.remove("hidden");
  } else {
    playMoveSound();
  }

  updateHud();
  render();
  return true;
}

function drawNetworkPaths() {
  const isWalkable = (x, y) => !isObstacle(x, y);

  ctx.save();
  ctx.lineCap = "round";

  // Draw glowing links between adjacent walkable tiles
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (!isWalkable(x, y)) continue;

      const cx = x * TILE_SIZE + TILE_SIZE / 2;
      const cy = y * TILE_SIZE + TILE_SIZE / 2;

      const neighbors = [
        { nx: x + 1, ny: y },
        { nx: x, ny: y + 1 },
      ];

      neighbors.forEach(({ nx, ny }) => {
        if (!isWalkable(nx, ny)) return;
        const ncx = nx * TILE_SIZE + TILE_SIZE / 2;
        const ncy = ny * TILE_SIZE + TILE_SIZE / 2;

        // Outer glow
        ctx.strokeStyle = "rgba(0, 212, 255, 0.22)";
        ctx.lineWidth = 6;
        ctx.shadowColor = "#00d4ff";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(ncx, ncy);
        ctx.stroke();

        // Crisp inner core line
        ctx.strokeStyle = "rgba(110, 238, 255, 0.65)";
        ctx.lineWidth = 1.6;
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(ncx, ncy);
        ctx.stroke();
      });
    }
  }

  // Draw connected network nodes on walkable tiles
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const tile = MAZE[y][x];
      if (tile === 1 || tile === 2 || tile === 3) continue;

      const degree =
        (isWalkable(x + 1, y) ? 1 : 0) +
        (isWalkable(x - 1, y) ? 1 : 0) +
        (isWalkable(x, y + 1) ? 1 : 0) +
        (isWalkable(x, y - 1) ? 1 : 0);

      const cx = x * TILE_SIZE + TILE_SIZE / 2;
      const cy = y * TILE_SIZE + TILE_SIZE / 2;
      const isHub = degree >= 3;
      const radius = isHub ? 5.5 : 3.2;

      ctx.shadowColor = "#00e5ff";
      ctx.shadowBlur = isHub ? 12 : 6;

      // Outer ring for hub/junction nodes
      if (isHub) {
        ctx.fillStyle = "#061b38";
        ctx.strokeStyle = "#00e5ff";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(cx, cy, radius + 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      ctx.fillStyle = isHub ? "#7af2ff" : "#00c8ff";
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

function drawGrid(time = 0) {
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
  ctx.strokeStyle = "rgba(0, 212, 255, 0.08)";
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

  // Draw walls first
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (MAZE[y][x] !== 1) continue;
      const px = x * TILE_SIZE;
      const py = y * TILE_SIZE;
      ctx.fillStyle = "#0d2445";
      ctx.fillRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
      ctx.strokeStyle = "rgba(0, 212, 255, 0.3)";
      ctx.lineWidth = 1.25;
      ctx.strokeRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
    }
  }

  // Draw glowing connected network paths and nodes
  drawNetworkPaths();

  // Draw congested (busy) network obstacle nodes
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (MAZE[y][x] !== 4) continue;

      const px = x * TILE_SIZE;
      const py = y * TILE_SIZE;
      const pulse = 0.5 + 0.5 * Math.sin(time * 0.008 + x + y);

      ctx.save();
      ctx.fillStyle = `rgba(255, 136, 0, ${0.18 + pulse * 0.16})`;
      ctx.fillRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);

      ctx.strokeStyle = `rgba(255, 145, 0, ${0.65 + pulse * 0.3})`;
      ctx.lineWidth = 1.8;
      ctx.shadowColor = "#ff7b00";
      ctx.shadowBlur = 10 + pulse * 6;
      ctx.strokeRect(px + 3, py + 3, TILE_SIZE - 6, TILE_SIZE - 6);

      ctx.shadowBlur = 0;
      ctx.fillStyle = "#ffd180";
      ctx.font = "bold 8px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("BUSY", px + TILE_SIZE / 2, py + TILE_SIZE / 2);
      ctx.restore();
    }
  }

  // Draw SRC and DST endpoint nodes on top
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const tile = MAZE[y][x];
      if (tile !== 2 && tile !== 3) continue;

      const px = x * TILE_SIZE;
      const py = y * TILE_SIZE;

      if (tile === 2) {
        ctx.fillStyle = "rgba(0, 229, 255, 0.2)";
        ctx.fillRect(px + 3, py + 3, TILE_SIZE - 6, TILE_SIZE - 6);
        ctx.strokeStyle = "#00e5ff";
        ctx.lineWidth = 1.8;
        ctx.strokeRect(px + 4, py + 4, TILE_SIZE - 8, TILE_SIZE - 8);
        ctx.fillStyle = "#00e5ff";
        ctx.font = "bold 9px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("SRC", px + TILE_SIZE / 2, py + TILE_SIZE / 2);
      }

      if (tile === 3) {
        const cx = px + TILE_SIZE / 2;
        const cy = py + TILE_SIZE / 2;
        const pulse = 0.5 + 0.5 * Math.sin(time * 0.006);

        ctx.save();
        // Expanding glowing beacon ring
        const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, TILE_SIZE * (0.62 + pulse * 0.2));
        halo.addColorStop(0, "rgba(34, 245, 154, 0.55)");
        halo.addColorStop(0.55, "rgba(34, 245, 154, 0.18)");
        halo.addColorStop(1, "rgba(34, 245, 154, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, TILE_SIZE * (0.62 + pulse * 0.2), 0, Math.PI * 2);
        ctx.fill();

        // Outer pulsing circle
        ctx.strokeStyle = `rgba(34, 245, 154, ${0.45 + pulse * 0.45})`;
        ctx.lineWidth = 2;
        ctx.shadowColor = "#22f59a";
        ctx.shadowBlur = 14 + pulse * 8;
        ctx.beginPath();
        ctx.arc(cx, cy, TILE_SIZE * (0.36 + pulse * 0.08), 0, Math.PI * 2);
        ctx.stroke();

        // Solid glowing destination pad
        ctx.fillStyle = "#08291f";
        ctx.strokeStyle = "#22f59a";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(cx, cy, TILE_SIZE * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Bold high-contrast label
        ctx.shadowBlur = 8;
        ctx.fillStyle = "#b8ffe0";
        ctx.font = "bold 9px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("DST", cx, cy);
        ctx.restore();
      }
    }
  }
}

function drawTrail() {
  if (state.trail.length < 2) return;

  ctx.save();
  ctx.strokeStyle = "rgba(0, 229, 255, 0.38)";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();

  state.trail.forEach((pt, idx) => {
    const isLast = idx === state.trail.length - 1;
    const tx = isLast ? state.renderPos.x : pt.x;
    const ty = isLast ? state.renderPos.y : pt.y;
    const cx = tx * TILE_SIZE + TILE_SIZE / 2;
    const cy = ty * TILE_SIZE + TILE_SIZE / 2;
    if (idx === 0) ctx.moveTo(cx, cy);
    else ctx.lineTo(cx, cy);
  });

  ctx.stroke();
  ctx.restore();
}

function drawPacket(time = 0) {
  const cx = state.renderPos.x * TILE_SIZE + TILE_SIZE / 2;
  const cy = state.renderPos.y * TILE_SIZE + TILE_SIZE / 2;
  const pulse = 1 + Math.sin(time * 0.005) * 0.1;
  const half = TILE_SIZE * 0.28 * pulse;

  ctx.save();
  ctx.translate(cx, cy);

  // Soft outer radial halo (flashes red on obstacle collision)
  const hit = state.collisionFlash > 0;
  const halo = ctx.createRadialGradient(0, 0, half * 0.2, 0, 0, half * 2.1);
  halo.addColorStop(0, hit ? "rgba(255, 77, 109, 0.7)" : "rgba(0, 229, 255, 0.55)");
  halo.addColorStop(0.5, hit ? "rgba(255, 77, 109, 0.24)" : "rgba(0, 180, 255, 0.18)");
  halo.addColorStop(1, hit ? "rgba(255, 77, 109, 0)" : "rgba(0, 180, 255, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, half * 2.1, 0, Math.PI * 2);
  ctx.fill();

  // Glowing outer diamond packet body
  ctx.shadowColor = hit ? "#ff4d6d" : "#00e5ff";
  ctx.shadowBlur = 16;
  ctx.fillStyle = hit ? "#ff4d6d" : "#00e5ff";
  ctx.strokeStyle = hit ? "#ffd6de" : "#d8fbff";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -half);
  ctx.lineTo(half, 0);
  ctx.lineTo(0, half);
  ctx.lineTo(-half, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Dark inner core frame
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#04182e";
  const inner = half * 0.52;
  ctx.beginPath();
  ctx.moveTo(0, -inner);
  ctx.lineTo(inner, 0);
  ctx.lineTo(0, inner);
  ctx.lineTo(-inner, 0);
  ctx.closePath();
  ctx.fill();

  // Bright data core dot
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(0, 0, half * 0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawHazards(time = 0) {
  state.hazards.forEach((hz, idx) => {
    const cx = hz.x * TILE_SIZE + TILE_SIZE / 2;
    const cy = hz.y * TILE_SIZE + TILE_SIZE / 2;
    const pulse = 0.5 + 0.5 * Math.sin(time * 0.01 + idx);
    const size = TILE_SIZE * (0.24 + pulse * 0.04);

    ctx.save();
    ctx.translate(cx, cy);

    const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, TILE_SIZE * 0.5);
    halo.addColorStop(0, "rgba(255, 56, 100, 0.55)");
    halo.addColorStop(1, "rgba(255, 56, 100, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, TILE_SIZE * 0.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = "#ff3864";
    ctx.shadowBlur = 12;
    ctx.fillStyle = "#ff3864";
    ctx.strokeStyle = "#ffd6e0";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size, size * 0.8);
    ctx.lineTo(-size, size * 0.8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  });
}

function render(time = 0) {
  drawGrid(time);
  drawTrail();
  drawHazards(time);
  drawPacket(time);
}

let lastTime = 0;

function findRoute(start, target) {
  if (isObstacle(target.x, target.y)) {
    return [];
  }

  const key = (x, y) => `${x},${y}`;
  const queue = [{ x: start.x, y: start.y }];
  const visited = new Set([key(start.x, start.y)]);
  const parent = new Map();
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur.x === target.x && cur.y === target.y) {
      const path = [];
      let step = cur;
      while (step.x !== start.x || step.y !== start.y) {
        path.push({ x: step.x, y: step.y });
        step = parent.get(key(step.x, step.y));
      }
      path.reverse();
      return path;
    }

    for (const [dx, dy] of dirs) {
      const nx = cur.x + dx;
      const ny = cur.y + dy;
      const nk = key(nx, ny);
      if (!isObstacle(nx, ny) && !visited.has(nk)) {
        visited.add(nk);
        parent.set(nk, cur);
        queue.push({ x: nx, y: ny });
      }
    }
  }

  return [];
}

function animate(time) {
  const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0.016;
  lastTime = time;

  // Update countdown timer while actively playing
  if (state.started && !state.paused && !state.won && !state.gameOver) {
    const prevSecond = Math.ceil(state.timeLeft);
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    if (state.timeLeft === 0) {
      state.gameOver = true;
      state.routeQueue = [];
      gameOverOverlay.querySelector("h2").textContent = "Time's Up!";
      gameOverOverlay.querySelector("p").textContent =
        "The packet did not reach the destination before the timer reached zero.";
      gameOverOverlay.classList.remove("hidden");
      updateHud();
    } else if (Math.ceil(state.timeLeft) !== prevSecond) {
      updateHud();
    }
  }

  // Move patrolling network hazards and check collision with player packet
  if (state.started && !state.paused && !state.won && !state.gameOver) {
    for (const hz of state.hazards) {
      const dist = Math.hypot(hz.x2 - hz.x1, hz.y2 - hz.y1) || 1;
      hz.progress += (hz.speed / dist) * dt * hz.dir;
      if (hz.progress >= 1) {
        hz.progress = 1;
        hz.dir = -1;
      } else if (hz.progress <= 0) {
        hz.progress = 0;
        hz.dir = 1;
      }
      hz.x = hz.x1 + (hz.x2 - hz.x1) * hz.progress;
      hz.y = hz.y1 + (hz.y2 - hz.y1) * hz.progress;

      const gap = Math.hypot(state.renderPos.x - hz.x, state.renderPos.y - hz.y);
      if (gap < 0.45) {
        state.gameOver = true;
        state.routeQueue = [];
        state.collisionFlash = 0.5;
        playCollisionSound();
        gameOverOverlay.querySelector("h2").textContent = "Packet Intercepted!";
        gameOverOverlay.querySelector("p").textContent =
          "A moving network hazard hit your packet. Try routing around it.";
        gameOverOverlay.classList.remove("hidden");
        updateHud();
        break;
      }
    }
  }

  // Decay collision feedback flash
  if (state.collisionFlash > 0) {
    state.collisionFlash = Math.max(0, state.collisionFlash - dt);
    if (state.collisionFlash === 0) {
      updateHud();
    }
  }

  // Step through queued click-to-route waypoints using level packet speed
  const currentLevel = LEVELS[Math.min(state.level - 1, LEVELS.length - 1)];
  if (state.started && !state.paused && !state.won && !state.gameOver && state.routeQueue.length > 0) {
    state.routeTimer += dt;
    if (state.routeTimer >= currentLevel.routeStepTime) {
      state.routeTimer = 0;
      const next = state.routeQueue.shift();
      movePlayer(next.x - state.player.x, next.y - state.player.y);
    }
  }

  // Smoothly interpolate packet position toward target tile
  const speed = currentLevel.packetSpeed;
  const factor = 1 - Math.exp(-speed * dt);
  state.renderPos.x += (state.player.x - state.renderPos.x) * factor;
  state.renderPos.y += (state.player.y - state.renderPos.y) * factor;

  if (Math.abs(state.player.x - state.renderPos.x) < 0.005) {
    state.renderPos.x = state.player.x;
  }
  if (Math.abs(state.player.y - state.renderPos.y) < 0.005) {
    state.renderPos.y = state.player.y;
  }

  render(time);
  requestAnimationFrame(animate);
}

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  if (["arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
    event.preventDefault();
  }

  const isMoveKey = [
    "arrowup",
    "arrowdown",
    "arrowleft",
    "arrowright",
    "w",
    "a",
    "s",
    "d",
  ].includes(key);

  if (isMoveKey && !state.started) {
    startGame();
  }

  // Manual keyboard input overrides any queued click-route
  if (isMoveKey) {
    state.routeQueue = [];
  }

  if (key === "p" && state.started) {
    togglePause();
    return;
  }

  if (state.paused) return;

  if (key === "arrowup" || key === "w") movePlayer(0, -1);
  else if (key === "arrowdown" || key === "s") movePlayer(0, 1);
  else if (key === "arrowleft" || key === "a") movePlayer(-1, 0);
  else if (key === "arrowright" || key === "d") movePlayer(1, 0);
  else if (key === "r" && state.started) resetGame();
});

canvas.addEventListener("click", (event) => {
  if (!state.started) {
    startGame();
  }
  if (state.won) return;

  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const clickX = (event.clientX - rect.left) * scaleX;
  const clickY = (event.clientY - rect.top) * scaleY;
  const tileX = Math.floor(clickX / TILE_SIZE);
  const tileY = Math.floor(clickY / TILE_SIZE);

  const route = findRoute(state.player, { x: tileX, y: tileY });
  if (route.length > 0) {
    state.routeQueue = route;
    state.routeTimer = 0.14;
  }
});

startBtn.addEventListener("click", startGame);
nextBtn.addEventListener("click", advanceLevel);
retryBtn.addEventListener("click", resetGame);
pauseBtn.addEventListener("click", togglePause);
resumeBtn.addEventListener("click", togglePause);
resetBtn.addEventListener("click", () => {
  if (state.started) resetGame();
});

// Initial render and animation loop
resetGame();
requestAnimationFrame(animate);
