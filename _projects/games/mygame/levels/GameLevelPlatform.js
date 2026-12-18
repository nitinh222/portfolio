class GameLevelPlatform {
  static displayName = "Winter Platformer";

  constructor(gameEnv) {
    this.gameEnv = gameEnv;
    this.classes = [];
    this.keys = {};
  }

  initialize() {
    this.width = this.gameEnv.innerWidth;
    this.height = this.gameEnv.innerHeight;
    this.canvas = this.gameEnv.canvas;
    this.ctx = this.canvas.getContext("2d");
    const sx = this.width / 800;
    const sy = this.height / 500;
    this.scaleX = sx;
    this.scaleY = sy;
    this.player = { x: 25 * sx, y: 0, w: 30 * sx, h: 30 * sy, vy: 0, onGround: false };
    this.gravity = 0.6 * sy;
    this.jumpPower = -12.5 * sy;
    this.speed = 4 * sx;
    this.platforms = [
      { x: 0, y: this.height - 25 * sy, w: this.width, h: 25 * sy },
      { x: 110 * sx, y: this.height * 0.72, w: 120 * sx, h: 16 * sy },
      { x: 300 * sx, y: this.height * 0.58, w: 120 * sx, h: 16 * sy },
      { x: 500 * sx, y: this.height * 0.43, w: 120 * sx, h: 16 * sy },
      { x: 660 * sx, y: this.height * 0.29, w: 120 * sx, h: 16 * sy },
      { x: 490 * sx, y: this.height * 0.16, w: 120 * sx, h: 16 * sy }
    ];
    this.candyCanes = this.platforms.slice(1).map((platform) => ({
      x: platform.x + platform.w / 2,
      y: platform.y - 20 * sy,
      collected: false
    }));
    this.grinches = [
      { x: 325 * sx, y: this.platforms[2].y - 30 * sy, w: 30 * sx, h: 30 * sy, min: 300 * sx, max: 410 * sx, dir: 1 },
      { x: 520 * sx, y: this.platforms[4].y - 30 * sy, w: 30 * sx, h: 30 * sy, min: 500 * sx, max: 620 * sx, dir: 1 }
    ];
    this.score = 0;
    this.gameOver = false;
    this.won = false;
    this.backgroundImage = this.loadImage("backgrounds:winter.png");
    this.candyImage = this.loadImage("obstacles:candy-cane.png");
    this.grinchImage = this.loadImage("sprites:santa-npc.png");
    this.playerImage = this.loadImage("robot.png");
    this.handleKeyDown = (event) => {
      if (this.gameEnv.gameControl?.isPaused) return;
      if (this.gameOver && event.key === "Enter") {
        this.resetGame();
        return;
      }
      if (event.code === "Space" && this.player.onGround && !this.gameOver) {
        this.player.vy = this.jumpPower;
        this.player.onGround = false;
        event.preventDefault();
      }
      if (event.code === "Space" || event.key.startsWith("Arrow")) event.preventDefault();
      this.keys[event.code] = true;
      this.keys[event.keyCode] = true;
    };
    this.handleKeyUp = (event) => {
      this.keys[event.code] = false;
      this.keys[event.keyCode] = false;
    };
    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("keyup", this.handleKeyUp);
    this.resetPlayer();
  }

  loadImage(name) {
    const image = new Image();
    image.src = `${this.gameEnv.path}/images/projects/mygame/${name}`;
    return image;
  }

  resetPlayer() {
    const floor = this.platforms[0];
    this.player.x = 25 * this.scaleX;
    this.player.y = floor.y - this.player.h;
    this.player.vy = 0;
    this.player.onGround = true;
  }

  resetGame() {
    this.candyCanes.forEach((candy) => {
      candy.collected = false;
    });
    this.score = 0;
    this.gameOver = false;
    this.won = false;
    this.grinches.forEach((grinch) => {
      grinch.dir = 1;
    });
    this.resetPlayer();
  }

  update() {
    if (!this.gameEnv.gameControl?.isPaused && !this.gameOver) {
      const previousBottom = this.player.y + this.player.h;
      if (this.keys[65] || this.keys.ArrowLeft) this.player.x -= this.speed;
      if (this.keys[68] || this.keys.ArrowRight) this.player.x += this.speed;
      if ((this.keys[87] || this.keys.ArrowUp) && this.player.onGround) {
        this.player.vy = this.jumpPower;
        this.player.onGround = false;
      }

      this.player.x = Math.max(0, Math.min(this.width - this.player.w, this.player.x));
      this.player.vy += this.gravity;
      this.player.y += this.player.vy;
      this.player.onGround = false;

      this.platforms.forEach((platform) => {
        const overlaps = this.player.x + this.player.w > platform.x && this.player.x < platform.x + platform.w;
        const landing = previousBottom <= platform.y + 8 * this.scaleY && this.player.y + this.player.h >= platform.y;
        if (overlaps && landing && this.player.vy >= 0) {
          this.player.y = platform.y - this.player.h;
          this.player.vy = 0;
          this.player.onGround = true;
        }
      });

      if (this.player.y > this.height) this.resetPlayer();

      this.candyCanes.forEach((candy) => {
        if (!candy.collected && Math.hypot(this.player.x + this.player.w / 2 - candy.x, this.player.y + this.player.h / 2 - candy.y) < 28 * this.scaleX) {
          candy.collected = true;
          this.score++;
        }
      });

      this.grinches.forEach((grinch) => {
        grinch.x += grinch.dir * 1.5 * this.scaleX;
        if (grinch.x < grinch.min || grinch.x > grinch.max) grinch.dir *= -1;
        const collision = this.player.x < grinch.x + grinch.w && this.player.x + this.player.w > grinch.x &&
          this.player.y < grinch.y + grinch.h && this.player.y + this.player.h > grinch.y;
        if (collision) this.gameOver = true;
      });

      if (this.candyCanes.every((candy) => candy.collected)) {
        this.won = true;
        this.gameOver = true;
      }
    }

    this.draw();
  }

  drawImage(image, x, y, width, height, fallbackColor) {
    if (image?.complete && image.naturalWidth > 0) {
      this.ctx.drawImage(image, x, y, width, height);
    } else {
      this.ctx.fillStyle = fallbackColor;
      this.ctx.fillRect(x, y, width, height);
    }
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    if (this.backgroundImage.complete && this.backgroundImage.naturalWidth > 0) {
      ctx.drawImage(this.backgroundImage, 0, 0, this.width, this.height);
    } else {
      ctx.fillStyle = "#bfdbfe";
      ctx.fillRect(0, 0, this.width, this.height);
    }

    ctx.fillStyle = "#92400e";
    this.platforms.forEach((platform) => ctx.fillRect(platform.x, platform.y, platform.w, platform.h));
    this.candyCanes.forEach((candy) => {
      if (!candy.collected) this.drawImage(this.candyImage, candy.x - 12 * this.scaleX, candy.y - 12 * this.scaleY, 24 * this.scaleX, 24 * this.scaleY, "#ef4444");
    });
    this.grinches.forEach((grinch) => this.drawImage(this.grinchImage, grinch.x, grinch.y, grinch.w, grinch.h, "#15803d"));
    this.drawImage(this.playerImage, this.player.x, this.player.y, this.player.w, this.player.h, "#2563eb");

    ctx.fillStyle = "#1e293b";
    ctx.font = "bold 20px Arial";
    ctx.textAlign = "left";
    ctx.fillText(`Candy canes: ${this.score} / ${this.candyCanes.length}  |  WASD/Arrows + Space to jump`, 10, 28);
    if (this.gameOver) {
      ctx.fillStyle = "rgba(0,0,0,0.65)";
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 26px Arial";
      ctx.textAlign = "center";
      ctx.fillText(this.won ? "You collected every candy cane!" : "Caught by the Grinch!", this.width / 2, this.height / 2);
      ctx.font = "18px Arial";
      ctx.fillText("Press Enter to play again", this.width / 2, this.height / 2 + 32);
    }
  }

  destroy() {
    window.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener("keyup", this.handleKeyUp);
  }
}

export const gameLevelClasses = [GameLevelPlatform];
export default GameLevelPlatform;