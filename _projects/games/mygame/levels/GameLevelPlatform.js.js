import GameControl from '/assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '/assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import Barrier from '/assets/js/GameEnginev1.1/essentials/Barrier.js';
import PlayerPlatformer from '/assets/js/GameEnginev1.1/essentials/PlayerPlatformer.js';
import PlatformChallenge from '/assets/js/GameEnginev1.1/essentials/PlatformChallenge.js';

class GameLevelPlatform {
  static displayName = "Winter Platformer";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Winter", src: path + "/images/platformer/backgrounds/winter.png" }
      },
      { class: Barrier, data: { id: "floor", x: 0, y: 0.92, width: 1, height: 0.08, visible: false } },
      { class: Barrier, data: { id: "platform-1", x: 0.15, y: 0.8, width: 0.15, height: 0.05, color: "rgba(120, 72, 32, 0.9)", visible: true } },
      { class: Barrier, data: { id: "platform-2", x: 0.35, y: 0.68, width: 0.15, height: 0.05, color: "rgba(120, 72, 32, 0.9)", visible: true } },
      { class: Barrier, data: { id: "platform-3", x: 0.55, y: 0.56, width: 0.15, height: 0.05, color: "rgba(120, 72, 32, 0.9)", visible: true } },
      { class: Barrier, data: { id: "platform-4", x: 0.75, y: 0.44, width: 0.15, height: 0.05, color: "rgba(120, 72, 32, 0.9)", visible: true } },
      { class: Barrier, data: { id: "platform-5", x: 0.55, y: 0.3, width: 0.15, height: 0.05, color: "rgba(120, 72, 32, 0.9)", visible: true } },
      {
        class: PlayerPlatformer,
        data: {
          id: "player",
          name: "miku",
          src: path + "/images/projects/gamebuilder/sprites:miku.png",
          SCALE_FACTOR: 8,
          STEP_FACTOR: 1200,
          ANIMATION_RATE: 20,
          INIT_POSITION: { x: 0.01, y: 0.5 },
          pixels: { width: 513, height: 770 },
          orientation: { rows: 1, columns: 1 },
          down: { row: 0, start: 0, columns: 1 },
          left: { row: 0, start: 0, columns: 1 },
          right: { row: 0, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.2, heightPercentage: 0.2 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          gravityAcceleration: 1,
          jumpVelocity: 10
        }
      },
      {
        class: PlatformChallenge,
        data: {
          coins: [
            { src: path + "/images/platformer/obstacles:candy-cane.png", x: 0.15, y: 0.72, pixels: { width: 225, height: 225 }, size: 0.06 },
            { src: path + "/images/platformer/obstacles:candy-cane.png", x: 0.35, y: 0.6, pixels: { width: 225, height: 225 }, size: 0.06 },
            { src: path + "/images/platformer/obstacles:candy-cane.png", x: 0.55, y: 0.48, pixels: { width: 225, height: 225 }, size: 0.06 },
            { src: path + "/images/platformer/obstacles:candy-cane.png", x: 0.75, y: 0.36, pixels: { width: 225, height: 225 }, size: 0.06 },
            { src: path + "/images/platformer/obstacles:candy-cane.png", x: 0.55, y: 0.22, pixels: { width: 225, height: 225 }, size: 0.06 }
          ],
          enemies: [
            { src: path + "/images/platformer/sprites:grinch.png", x: 0.35, y: 0.62, pixels: { width: 444, height: 640 }, name: "Grinch", size: 0.12, patrol: 0.08 },
            { src: path + "/images/platformer/sprites:grinch.png", x: 0.65, y: 0.42, pixels: { width: 444, height: 640 }, name: "Grinch", size: 0.12, patrol: 0.1 }
          ]
        }
      }
    ];
  }
}

export const gameLevelClasses = [GameLevelPlatform];
export { GameControl };