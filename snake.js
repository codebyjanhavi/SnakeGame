
(() => {
  const GRID = 20;          
  const SPEED = 200;        
  const SIZE_FACTOR = 0.7;  

 
  const canvas = document.getElementById("board");
  const ctx = canvas.getContext("2d");
  const scoreVal = document.getElementById("scoreVal");
  const bestVal = document.getElementById("bestVal");
  const startBtn = document.getElementById("startBtn");
  const restartBtn = document.getElementById("restartBtn");
  const dpad = document.querySelector(".dpad");
  const cell = canvas.width / GRID;

  let snake, direction, food;
  let timer, running, score;
  let bestScore = Number(localStorage.getItem("snakeBest")) || 0;
  bestVal.textContent = bestScore;

  function init() {
    snake = [{ x: 10, y: 10 }];   
    direction = { x: 1, y: 0 };   
    food = randomCell();
    score = 0;
    running = false;

    scoreVal.textContent = score;
    clearInterval(timer);
    draw();
  }

  function randomCell() {
    return {
      x: Math.floor(Math.random() * GRID),
      y: Math.floor(Math.random() * GRID),
    };
  }

  function step() {
    const head = snake[snake.length - 1];
    const newHead = {
      x: head.x + direction.x,
      y: head.y + direction.y,
    };

    if (
      newHead.x < 0 ||
      newHead.y < 0 ||
      newHead.x >= GRID ||
      newHead.y >= GRID ||
      snake.some(p => p.x === newHead.x && p.y === newHead.y)
    ) {
      alert("Game Over!");
      init();
      return;
    }

    snake.push(newHead);
    if (newHead.x === food.x && newHead.y === food.y) {
      score++;
      scoreVal.textContent = score;

      if (score > bestScore) {
        bestScore = score;
        bestVal.textContent = bestScore;
        localStorage.setItem("snakeBest", bestScore);
      }
      food = randomCell();
    } else {
      snake.shift(); 
    }
    draw();
  }
 
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const size = cell * SIZE_FACTOR;
    const offset = (cell - size) / 2;
    ctx.fillStyle = "red";
    ctx.fillRect(
      food.x * cell + offset,
      food.y * cell + offset,
      size,
      size
    );
    ctx.fillStyle = "lime";
    snake.forEach(p => {
      ctx.fillRect(
        p.x * cell + offset,
        p.y * cell + offset,
        size,
        size
      );
    });
  }

  function setDirection(x, y) {
    if (snake.length > 1 && x === -direction.x && y === -direction.y) return;
    direction = { x, y };
  }

  startBtn.addEventListener("click", () => {
    running = !running;
    if (running) {
      timer = setInterval(step, SPEED);
    } else {
      clearInterval(timer);
    }
  });

  restartBtn.addEventListener("click", init);

  window.addEventListener("keydown", e => {
    if (e.key === "ArrowUp") setDirection(0, -1);
    if (e.key === "ArrowDown") setDirection(0, 1);
    if (e.key === "ArrowLeft") setDirection(-1, 0);
    if (e.key === "ArrowRight") setDirection(1, 0);
  });
  if (dpad) {
    dpad.addEventListener("click", e => {
      const dir = e.target.dataset.dir;
      if (dir === "up") setDirection(0, -1);
      if (dir === "down") setDirection(0, 1);
      if (dir === "left") setDirection(-1, 0);
      if (dir === "right") setDirection(1, 0);
    });
  }
  init();
})();
