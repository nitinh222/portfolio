class GameLevelClicker {
  static displayName = "Gifting Clicker";

  constructor(gameEnv) {
    this.gameEnv = gameEnv;
    this.classes = [];
  }

  initialize() {
    this.width = this.gameEnv.innerWidth;
    this.height = this.gameEnv.innerHeight;
    this.canvas = this.gameEnv.canvas;
    this.ctx = this.canvas.getContext("2d");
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
    this.presentImage = this.loadImage("present.png");
    this.powerUpImages = [
      this.loadImage("elf-helper.png"),
      this.loadImage("santa-boost.png")
    ];
    this.handleClick = this.onClick.bind(this);
    this.canvas.addEventListener("click", this.handleClick);
  }

  loadImage(name) {
    const image = new Image();
    image.src = `${this.gameEnv.path}/images/projects/mygame/${name}`;
    return image;
  }

  getPowerUpBox(index) {
    return { x: 20, y: 100 + index * 70, w: 240, h: 55 };
  }

  getButtonBox() {
    return { x: this.width / 2 - 100, y: this.height / 2 + 75, w: 200, h: 50 };
  }

  onClick(event) {
    if (this.gameEnv.gameControl?.isPaused) return;
    const rect = this.canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * (this.width / rect.width);
    const y = (event.clientY - rect.top) * (this.height / rect.height);

    if (this.won) {
      const box = this.getButtonBox();
      if (x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h) this.resetGame();
      return;
    }

    if (Math.hypot(x - this.presentX, y - this.presentY) <= this.presentRadius) {
      this.score += this.clickPower;
      this.presentRadius = 68;
      clearTimeout(this.presentResetTimer);
      this.presentResetTimer = setTimeout(() => {
        this.presentRadius = 60;
      }, 100);
      this.won = this.score >= this.goalScore;
      return;
    }

    this.powerUps.forEach((powerUp, index) => {
      const box = this.getPowerUpBox(index);
      if (x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h && this.score >= powerUp.cost) {
        this.score -= powerUp.cost;
        this.clickPower += powerUp.amount;
        powerUp.bought++;
        powerUp.cost = Math.floor(powerUp.cost * 1.6);
      }
    });
  }

  update() {
    this.draw();
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    const gradient = ctx.createLinearGradient(0, 0, 0, this.height);
    gradient.addColorStop(0, "#fef3c7");
    gradient.addColorStop(1, "#fde68a");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, this.width, this.height);

    ctx.fillStyle = "#92400e";
    ctx.font = "bold 32px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Gifting Clicker", this.width / 2, 50);
    ctx.font = "20px Arial";
    ctx.fillText(`Score: ${this.score} / ${this.goalScore}`, this.width / 2, 85);

    if (this.presentImage.complete && this.presentImage.naturalWidth > 0) {
      const size = this.presentRadius * 1.7;
      ctx.drawImage(this.presentImage, this.presentX - size / 2, this.presentY - size / 2, size, size);
    } else {
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(this.presentX - this.presentRadius / 1.4, this.presentY - this.presentRadius / 1.4, this.presentRadius * 1.4, this.presentRadius * 1.4);
      ctx.fillStyle = "#facc15";
      ctx.fillRect(this.presentX - 6, this.presentY - this.presentRadius / 1.4, 12, this.presentRadius * 1.4);
      ctx.fillRect(this.presentX - this.presentRadius / 1.4, this.presentY - 6, this.presentRadius * 1.4, 12);
    }

    this.powerUps.forEach((powerUp, index) => {
      const box = this.getPowerUpBox(index);
      ctx.fillStyle = this.score >= powerUp.cost ? "#16a34a" : "#6b7280";
      ctx.fillRect(box.x, box.y, box.w, box.h);
      const icon = this.powerUpImages[index];
      if (icon.complete && icon.naturalWidth > 0) ctx.drawImage(icon, box.x + 5, box.y + 5, 45, 45);
      ctx.fillStyle = "#ffffff";
      ctx.font = "15px Arial";
      ctx.textAlign = "left";
      ctx.fillText(`${powerUp.name} (+${powerUp.amount}/click)`, box.x + 55, box.y + 22);
      ctx.fillText(`Cost: ${powerUp.cost} | Owned: ${powerUp.bought}`, box.x + 55, box.y + 42);
    });

    if (this.won) {
      ctx.fillStyle = "rgba(0,0,0,0.6)";
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 25px Arial";
      ctx.textAlign = "center";
      ctx.fillText("You wrapped all the presents!", this.width / 2, this.height / 2);
      const button = this.getButtonBox();
      ctx.fillStyle = "#16a34a";
      ctx.fillRect(button.x, button.y, button.w, button.h);
      ctx.fillStyle = "#ffffff";
      ctx.font = "20px Arial";
      ctx.fillText("Play Again", this.width / 2, button.y + button.h / 2 + 7);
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

  destroy() {
    this.canvas.removeEventListener("click", this.handleClick);
    clearTimeout(this.presentResetTimer);
  }
}

export const gameLevelClasses = [GameLevelClicker];
export default GameLevelClicker;
