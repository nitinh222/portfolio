import GameControl from '/assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '/assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import PlayerDriver from '/assets/js/GameEnginev1.1/essentials/PlayerDriver.js';
import LapRace from '/assets/js/GameEnginev1.1/essentials/LapRace.js';
import Character from '/assets/js/GameEnginev1.1/essentials/Character.js';

class GameLevelRacing {
  static displayName = "Beat Santa's Time";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Winter Track", src: path + "/images/projects/racing-game/Winter_Track.png" }
      },
      {
        class: PlayerDriver,
        data: {
          id: "car-1",
          name: "Santa's Sleigh",
          src: path + "/images/projects/racing-game/santa-sleigh.png",
          SCALE_FACTOR: 10,
          STEP_FACTOR: 1100,
          heading: Math.PI / 2,
          rotateWithHeading: true,
          INIT_POSITION: { x: 0.44, y: 0.775 },
          pixels: { width: 1536, height: 1024 },
          orientation: { rows: 1, columns: 1 },
          up: { row: 0, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.55, heightPercentage: 0.55 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          driverPhysics: { maxSpeed: 6, acceleration: 0.1 }
        }
      },
      { class: Character, data: { id: "obstacle-1", src: path + "/hacks/cookie-clicker/assets:present.png", SCALE_FACTOR: 10, INIT_POSITION: { x: 0.3, y: 0.45 }, pixels: { width: 676, height: 369 }, orientation: { rows: 1, columns: 1 }, hitbox: { widthPercentage: 0.5, heightPercentage: 0.5 } } },
      { class: Character, data: { id: "obstacle-2", src: path + "/images/platformer/sprites:grinch.png", SCALE_FACTOR: 10, INIT_POSITION: { x: 0.6, y: 0.55 }, pixels: { width: 676, height: 369 }, orientation: { rows: 1, columns: 1 }, hitbox: { widthPercentage: 0.5, heightPercentage: 0.5 } } },
      { class: Character, data: { id: "obstacle-3", src: path + "/images/platformer/obstacles:candy-cane.png", SCALE_FACTOR: 10, INIT_POSITION: { x: 0.45, y: 0.65 }, pixels: { width: 676, height: 369 }, orientation: { rows: 1, columns: 1 }, hitbox: { widthPercentage: 0.5, heightPercentage: 0.5 } } },
      {
        class: LapRace,
        data: {
          totalLaps: 8,
          finishLine: { x: 0.5, top: 0.764, bottom: 0.864 },
          checkpoint: { x: 0.5, top: 0.21, bottom: 0.28 }
        }
      }
    ];
  }
}

export const gameLevelClasses = [GameLevelRacing];
export { GameControl };