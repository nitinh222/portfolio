class GameLevelClicker {
  constructor(gameEnv) {
    this.gameEnv = gameEnv;
    this.classes = [];
  }

  initialize() {
    this.width = this.gameEnv.innerWidth;
    this.height = this.gameEnv.innerHeight;
    this.canvas = this.gameEnv.canvas;
    this.ctx = this.canvas.getContext('2d');

    this.score = 0;
    this.goalScore = 150;
    this.clickPower = 1;
    this.won = false;
    this.presentRadius = 60;
    this.presentX = this.width / 2;
    this.presentY = this.height / 2;

    this.powerUps = [
      { name: "Elf Helper", cost: 10, amount: 2, bought: 0 },
      { name: "Santa's Boost", cost: 40, amount: 6, bought: 0 }
    ];

    this.addEventListeners();
    this.isRunning = true;
    this.gameLoop();
  }

  gameLoop() {
    if (!this.isRunning) return;
    this.draw();
    requestAnimationFrame(() => this.gameLoop());
  }

  addEventListeners() {
    this.handleClick = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (this.won) {
        const buttonBox = this.getButtonBox();
        if (x >= buttonBox.x && x <= buttonBox.x + buttonBox.w &&
            y >= buttonBox.y && y <= buttonBox.y + buttonBox.h) {
          this.resetGame();
        }
        return;
      }

      // Click on present
      const dist = Math.hypot(x - this.presentX, y - this.presentY);
      if (dist <= this.presentRadius) {
        this.score += this.clickPower;
        this.presentRadius = 68;
        setTimeout(() => this.presentRadius = 60, 100);
        if (this.score >= this.goalScore) this.won = true;
        return;
      }

      // Click on power-up buttons
      this.powerUps.forEach((p, i) => {
        const box = this.getPowerUpBox(i);
        if (x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h) {
          if (this.score >= p.cost) {
            this.score -= p.cost;
            this.clickPower += p.amount;
            p.bought++;
            p.cost = Math.floor(p.cost * 1.6);
          }
        }
      });
    };
    this.canvas.addEventListener('click', this.handleClick);
  }

  getPowerUpBox(i) {
    return { x: 20, y: 100 + i * 70, w: 220, h: 55 };
  }

  getButtonBox() {
    return { x: this.width / 2 - 100, y: this.height / 2 + 60, w: 200, h: 50 };
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const gradient = ctx.createLinearGradient(0, 0, 0, this.height);
    gradient.addColorStop(0, '#fef3c7');
    gradient.addColorStop(1, '#fde68a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, this.width, this.height);

    ctx.fillStyle = '#92400e';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Gifting Clicker', this.width / 2, 50);

    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.score} / ${this.goalScore}`, this.width / 2, 85);

    // Draw present (a simple box with a bow)
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(this.presentX - this.presentRadius / 1.4, this.presentY - this.presentRadius / 1.4,
      this.presentRadius * 1.4, this.presentRadius * 1.4);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(this.presentX - 6, this.presentY - this.presentRadius / 1.4, 12, this.presentRadius * 1.4);
    ctx.fillRect(this.presentX - this.presentRadius / 1.4, this.presentY - 6, this.presentRadius * 1.4, 12);

    // Draw power-up buttons
    this.powerUps.forEach((p, i) => {
      const box = this.getPowerUpBox(i);
      ctx.fillStyle = this.score >= p.cost ? '#16a34a' : '#6b7280';
      ctx.fillRect(box.x, box.y, box.w, box.h);
      ctx.fillStyle = '#ffffff';
      ctx.font = '16px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(`${p.name} (+${p.amount}/click)`, box.x + 10, box.y + 22);
      ctx.fillText(`Cost: ${p.cost} | Owned: ${p.bought}`, box.x + 10, box.y + 42);
    });

    if (this.won) {
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 28px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('You wrapped all the presents in time for Christmas!', this.width / 2, this.height / 2);

      const btn = this.getButtonBox();
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(btn.x, btn.y, btn.w, btn.h);
      ctx.fillStyle = '#ffffff';
      ctx.font = '20px Arial';
      ctx.fillText('Play Again', this.width / 2, btn.y + btn.h / 2 + 7);
    }
  }

  resetGame() {
    this.score = 0;
    this.clickPower = 1;
    this.won = false;
    this.powerUps = [
      { name: "Elf Helper", cost: 10, amount: 2, bought: 0 },
      { name: "Santa's Boost", cost: 40, amount: 6, bought: 0 }
    ];
  }

  cleanup() {
    this.isRunning = false;
    if (this.canvas) this.canvas.removeEventListener('click', this.handleClick);
  }

  destroy() {
    this.cleanup();
  }
}

export default GameLevelClicker;