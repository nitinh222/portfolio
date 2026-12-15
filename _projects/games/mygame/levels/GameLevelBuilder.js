class GameLevelBuilder {
  constructor(gameEnv) {
    this.gameEnv = gameEnv;
    this.classes = [];
  }

  initialize() {
    this.width = this.gameEnv.innerWidth;
    this.height = this.gameEnv.innerHeight;
    this.canvas = this.gameEnv.canvas;
    this.ctx = this.canvas.getContext('2d');

    this.player = { x: this.width / 2, y: this.height - 60, w: 24, h: 24 };
    this.speed = 4;

    this.presents = [
      { x: this.width * 0.15, y: this.height * 0.65, found: false },
      { x: this.width * 0.85, y: this.height * 0.3, found: false },
      { x: this.width * 0.7, y: this.height * 0.7, found: false },
      { x: this.width * 0.3, y: this.height * 0.4, found: false },
      { x: this.width * 0.5, y: this.height * 0.15, found: false }
    ];

    this.santa = { x: this.width * 0.1, y: this.height * 0.2, w: 30, h: 30 };
    this.message = null;
    this.messageTimer = 0;
    this.found = 0;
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
    if (this.keys[87]) this.player.y -= this.speed;
    if (this.keys[83]) this.player.y += this.speed;
    if (this.keys[65]) this.player.x -= this.speed;
    if (this.keys[68]) this.player.x += this.speed;

    this.player.x = Math.max(0, Math.min(this.width - this.player.w, this.player.x));
    this.player.y = Math.max(0, Math.min(this.height - this.player.h, this.player.y));

    this.presents.forEach(p => {
      if (!p.found && Math.hypot(this.player.x - p.x, this.player.y - p.y) < 30) {
        p.found = true;
        this.found++;
        this.message = "You found a present! 🎁";
        this.messageTimer = 90;
        if (this.found === this.presents.length) this.won = true;
      }
    });

    if (Math.hypot(this.player.x - this.santa.x, this.player.y - this.santa.y) < 40 && !this.message) {
      this.message = "Ho ho ho! Find all 5 presents hidden around the village!";
      this.messageTimer = 90;
    }

    if (this.messageTimer > 0) this.messageTimer--;
    else this.message = null;
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(0, 0, this.width, this.height);

    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(this.santa.x - this.santa.w / 2, this.santa.y - this.santa.h / 2, this.santa.w, this.santa.h);

    ctx.fillStyle = '#16a34a';
    this.presents.forEach(p => {
      if (!p.found) ctx.fillRect(p.x - 12, p.y - 12, 24, 24);
    });

    ctx.fillStyle = '#2563eb';
    ctx.fillRect(this.player.x, this.player.y, this.player.w, this.player.h);

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`Presents found: ${this.found} / ${this.presents.length}`, 10, 30);

    if (this.message) {
      ctx.fillStyle = 'rgba(0,0,0,0.75)';
      ctx.fillRect(this.width / 2 - 250, this.height - 70, 500, 50);
      ctx.fillStyle = '#ffffff';
      ctx.font = '16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(this.message, this.width / 2, this.height - 40);
    }

    if (this.won) {
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 28px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('You found all the presents!', this.width / 2, this.height / 2);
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

export default GameLevelBuilder;