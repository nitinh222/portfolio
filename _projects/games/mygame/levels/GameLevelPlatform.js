class GameLevelPlatform {
  constructor(gameEnv) {
    this.gameEnv = gameEnv;
    this.classes = [];
  }

  initialize() {
    this.width = this.gameEnv.innerWidth;
    this.height = this.gameEnv.innerHeight;
    this.canvas = this.gameEnv.canvas;
    this.ctx = this.canvas.getContext('2d');

    this.player = { x: 30, y: this.height - 80, w: 30, h: 30, vy: 0, onGround: false };
    this.gravity = 0.6;
    this.jumpPower = -11;
    this.speed = 4;

    this.platforms = [
      { x: 0, y: this.height - 30, w: this.width, h: 30 },
      { x: 120, y: this.height - 150, w: 120, h: 20 },
      { x: 320, y: this.height - 250, w: 120, h: 20 },
      { x: 520, y: this.height - 330, w: 120, h: 20 },
      { x: 720, y: this.height - 410, w: 120, h: 20 },
      { x: 520, y: this.height - 490, w: 120, h: 20 }
    ];

    this.candyCanes = this.platforms.slice(1).map(p => ({ x: p.x + p.w / 2, y: p.y - 20, collected: false }));
    this.grinches = [
      { x: 350, y: this.height - 280, w: 30, h: 30, range: [320, 440], dir: 1 },
      { x: 650, y: this.height - 440, w: 30, h: 30, range: [620, 740], dir: 1 }
    ];

    this.score = 0;
    this.gameOver = false;
    this.won = false;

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
    if (this.gameOver) return;

    if (this.keys[65]) this.player.x -= this.speed; // A
    if (this.keys[68]) this.player.x += this.speed; // D
    if (this.keys[87] && this.player.onGround) {     // W = jump
      this.player.vy = this.jumpPower;
      this.player.onGround = false;
    }

    this.player.vy += this.gravity;
    this.player.y += this.player.vy;
    this.player.onGround = false;

    this.platforms.forEach(p => {
      if (this.player.x + this.player.w > p.x && this.player.x < p.x + p.w &&
          this.player.y + this.player.h > p.y && this.player.y + this.player.h < p.y + p.h + 15 &&
          this.player.vy >= 0) {
        this.player.y = p.y - this.player.h;
        this.player.vy = 0;
        this.player.onGround = true;
      }
    });

    if (this.player.y > this.height) {
      this.player.x = 30;
      this.player.y = this.height - 80;
      this.player.vy = 0;
    }

    this.candyCanes.forEach(c => {
      if (!c.collected && Math.hypot(this.player.x - c.x, this.player.y - c.y) < 30) {
        c.collected = true;
        this.score += 10;
      }
    });

    this.grinches.forEach(g => {
      g.x += g.dir * 1.5;
      if (g.x < g.range[0] || g.x > g.range[1]) g.dir *= -1;
      if (this.player.x < g.x + g.w && this.player.x + this.player.w > g.x &&
          this.player.y < g.y + g.h && this.player.y + this.player.h > g.y) {
        this.gameOver = true;
      }
    });

    if (this.candyCanes.every(c => c.collected)) {
      this.won = true;
      this.gameOver = true;
    }
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.fillStyle = '#bfdbfe';
    ctx.fillRect(0, 0, this.width, this.height);

    ctx.fillStyle = '#92400e';
    this.platforms.forEach(p => ctx.fillRect(p.x, p.y, p.w, p.h));

    ctx.fillStyle = '#ef4444';
    this.candyCanes.forEach(c => {
      if (!c.collected) {
        ctx.beginPath();
        ctx.arc(c.x, c.y, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    ctx.fillStyle = '#15803d';
    this.grinches.forEach(g => ctx.fillRect(g.x, g.y, g.w, g.h));

    ctx.fillStyle = '#2563eb';
    ctx.fillRect(this.player.x, this.player.y, this.player.w, this.player.h);

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`Candy Canes: ${this.score / 10} / ${this.candyCanes.length}`, 10, 30);

    if (this.gameOver) {
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 28px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(this.won ? 'You collected all the candy canes!' : 'Caught by the Grinch!', this.width / 2, this.height / 2);
      ctx.font = '18px Arial';
      ctx.fillText('Refresh to play again', this.width / 2, this.height / 2 + 30);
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

export default GameLevelPlatform;