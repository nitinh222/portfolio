class GameLevelRacing {
  constructor(gameEnv) {
    this.gameEnv = gameEnv;
    this.classes = [];
  }

  initialize() {
    this.width = this.gameEnv.innerWidth;
    this.height = this.gameEnv.innerHeight;
    this.canvas = this.gameEnv.canvas;
    this.ctx = this.canvas.getContext('2d');

    this.sleigh = { x: this.width / 2, y: this.height - 80, w: 30, h: 50, speed: 0 };
    this.maxSpeed = 6;
    this.accel = 0.15;
    this.totalLaps = 3;
    this.currentLap = 0;
    this.distance = 0;
    this.lapDistance = 3000;
    this.finished = false;
    this.startTime = Date.now();
    this.finishTimeMs = null;

    this.obstacles = [];
    for (let i = 0; i < 12; i++) {
      this.obstacles.push({
        x: 60 + Math.random() * (this.width - 120),
        y: -i * 300 - 200,
        w: 40,
        h: 40
      });
    }

    this.keys = {};
    this.addEventListeners();
    this.isRunning = true;
    this.gameLoop();
  }

  addEventListeners() {
    this.handleKeyDown = (e) => { this.keys[e.keyCode] = true; };
    this.handleKeyUp = (e) => { this.keys[e.keyCode] = false; };
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
  }

  gameLoop() {
    if (!this.isRunning) return;
    this.update();
    this.draw();
    requestAnimationFrame(() => this.gameLoop());
  }

  update() {
    if (this.finished) return;

    if (this.keys[87]) this.sleigh.speed = Math.min(this.maxSpeed, this.sleigh.speed + this.accel);
    else this.sleigh.speed = Math.max(0, this.sleigh.speed - this.accel);

    if (this.keys[65]) this.sleigh.x -= 5;
    if (this.keys[68]) this.sleigh.x += 5;
    this.sleigh.x = Math.max(40, Math.min(this.width - 40, this.sleigh.x));

    this.distance += this.sleigh.speed;
    if (this.distance >= this.lapDistance) {
      this.distance = 0;
      this.currentLap++;
      if (this.currentLap >= this.totalLaps) {
        this.finished = true;
        this.finishTimeMs = Date.now() - this.startTime;
      }
      this.obstacles.forEach(o => { o.y = -Math.random() * 1500 - 200; o.x = 60 + Math.random() * (this.width - 120); });
    }

    this.obstacles.forEach(o => {
      o.y += this.sleigh.speed;
      if (o.y > this.height + 50) {
        o.y = -Math.random() * 600 - 200;
        o.x = 60 + Math.random() * (this.width - 120);
      }
      if (this.sleigh.x < o.x + o.w && this.sleigh.x + this.sleigh.w > o.x &&
          this.sleigh.y < o.y + o.h && this.sleigh.y + this.sleigh.h > o.y) {
        this.sleigh.speed = Math.max(0, this.sleigh.speed - 3);
      }
    });
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(0, 0, this.width, this.height);

    ctx.fillStyle = '#374151';
    ctx.fillRect(40, 0, this.width - 80, this.height);

    this.obstacles.forEach(o => {
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(o.x, o.y, o.w, o.h);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(o.x + 15, o.y, 10, o.h);
    });

    ctx.fillStyle = '#ef4444';
    ctx.fillRect(this.sleigh.x - this.sleigh.w / 2, this.sleigh.y, this.sleigh.w, this.sleigh.h);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`Lap: ${Math.min(this.currentLap + 1, this.totalLaps)} / ${this.totalLaps}`, 10, 30);
    ctx.fillText(`Speed: ${this.sleigh.speed.toFixed(1)}`, 10, 55);

    const elapsed = this.finished ? this.finishTimeMs : Date.now() - this.startTime;
    ctx.fillText(`Time: ${(elapsed / 1000).toFixed(1)}s`, 10, 80);

    ctx.font = '14px Arial';
    ctx.fillText('W = accelerate, A/D = steer', 10, this.height - 15);

    if (this.finished) {
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 28px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Finished!', this.width / 2, this.height / 2 - 20);
      ctx.font = '22px Arial';
      ctx.fillText(`Your time: ${(this.finishTimeMs / 1000).toFixed(2)}s`, this.width / 2, this.height / 2 + 20);
      ctx.font = '16px Arial';
      ctx.fillText('Refresh to try beating Santa\'s time', this.width / 2, this.height / 2 + 55);
    }
  }

  cleanup() {
    this.isRunning = false;
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
  }

  destroy() {
    this.cleanup();
  }
}

export default GameLevelRacing;