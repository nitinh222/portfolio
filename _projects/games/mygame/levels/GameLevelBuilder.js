class GameLevelBuilder {
  static displayName = "Find All the Presents";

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
    this.player = { x: this.width / 2, y: this.height - 60, w: 36, h: 48 };
    this.speed = 4;
    this.presents = [
      { x: this.width * 0.15, y: this.height * 0.65, found: false },
      { x: this.width * 0.85, y: this.height * 0.3, found: false },
      { x: this.width * 0.7, y: this.height * 0.7, found: false },
      { x: this.width * 0.3, y: this.height * 0.4, found: false },
      { x: this.width * 0.5, y: this.height * 0.15, found: false }
    ];
    this.santa = { x: this.width * 0.1, y: this.height * 0.2 };
    this.found = 0;
    this.won = false;
    this.message = "Ho ho ho! Find all 5 presents!";
    this.messageTimer = 150;
    this.backgroundImage = this.loadImage("bg:north-pole-village.png");
    this.playerImage = this.loadImage("elf-helper.png");
    this.santaImage = this.loadImage("sprites:santa-npc.png");
    this.presentImage = this.loadImage("present.png");
    this.handleKeyDown = (event) => {
      if (!this.gameEnv.gameControl?.isPaused) this.keys[event.keyCode] = true;
    };
    this.handleKeyUp = (event) => {
      this.keys[event.keyCode] = false;
    };
    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("keyup", this.handleKeyUp);
  }

  loadImage(name) {
    const image = new Image();
    image.src = `${this.gameEnv.path}/images/projects/mygame/${name}`;
    return image;
  }

  update() {
    if (!this.gameEnv.gameControl?.isPaused && !this.won) {
      if (this.keys[87]) this.player.y -= this.speed;
      if (this.keys[83]) this.player.y += this.speed;
      if (this.keys[65]) this.player.x -= this.speed;
      if (this.keys[68]) this.player.x += this.speed;

      this.player.x = Math.max(0, Math.min(this.width - this.player.w, this.player.x));
      this.player.y = Math.max(0, Math.min(this.height - this.player.h, this.player.y));

      this.presents.forEach((present) => {
        if (!present.found && Math.hypot(this.player.x + this.player.w / 2 - present.x, this.player.y + this.player.h / 2 - present.y) < 32) {
          present.found = true;
          this.found++;
          this.message = "You found a present!";
          this.messageTimer = 90;
          this.won = this.found === this.presents.length;
        }
      });

      if (this.messageTimer > 0) this.messageTimer--;
      else this.message = null;
    }

    this.draw();
  }

  drawSprite(image, x, y, width, height, fallbackColor) {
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
      ctx.fillStyle = "#e0f2fe";
      ctx.fillRect(0, 0, this.width, this.height);
    }

    this.drawSprite(this.santaImage, this.santa.x - 18, this.santa.y - 24, 36, 48, "#b91c1c");
    this.presents.forEach((present) => {
      if (!present.found) this.drawSprite(this.presentImage, present.x - 14, present.y - 14, 28, 28, "#16a34a");
    });
    this.drawSprite(this.playerImage, this.player.x, this.player.y, this.player.w, this.player.h, "#2563eb");

    ctx.fillStyle = "#1e293b";
    ctx.font = "bold 20px Arial";
    ctx.textAlign = "left";
    ctx.fillText(`Presents found: ${this.found} / ${this.presents.length}`, 10, 30);

    if (this.message) {
      ctx.fillStyle = "rgba(0,0,0,0.75)";
      ctx.fillRect(this.width / 2 - 250, this.height - 70, 500, 50);
      ctx.fillStyle = "#ffffff";
      ctx.font = "16px Arial";
      ctx.textAlign = "center";
      ctx.fillText(this.message, this.width / 2, this.height - 40);
    }

    if (this.won) {
      ctx.fillStyle = "rgba(0,0,0,0.6)";
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 28px Arial";
      ctx.textAlign = "center";
      ctx.fillText("You found all the presents!", this.width / 2, this.height / 2);
    }
  }

  destroy() {
    window.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener("keyup", this.handleKeyUp);
  }
}

export const gameLevelClasses = [GameLevelBuilder];
export default GameLevelBuilder;
