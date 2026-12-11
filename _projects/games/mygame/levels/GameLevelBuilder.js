import GameControl from '/assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '/assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import Player from '/assets/js/GameEnginev1.1/essentials/Player.js';
import Npc from '/assets/js/GameEnginev1.1/essentials/Npc.js';

class GameLevelBuilder {
  static displayName = "Find All the Presents";

  constructor(gameEnv) {
    const path = gameEnv.path;

    const backgroundData = {
      name: "North Pole Village",
      src: path + "/images/projects/gamebuilder/bg:north-pole-village.png"
    };

    const playerData = {
      id: "player",
      src: path + "/images/projects/gamebuilder/sprites:miku.png",
      SCALE_FACTOR: 5,
      STEP_FACTOR: 1000,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.5, y: 0.8 },
      orientation: { rows: 1, columns: 1 },
      down: { row: 0, start: 0, columns: 1 },
      right: { row: 0, start: 0, columns: 1 },
      left: { row: 0, start: 0, columns: 1 },
      up: { row: 0, start: 0, columns: 1 },
      hitbox: { widthPercentage: 0.45, heightPercentage: 0.2 }
    };

    const santaNpc = {
      id: "santa-npc",
      greeting: "Ho ho ho! Find all 5 presents hidden around the village!",
      src: path + "/images/projects/gamebuilder/sprites:grinch.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.1, y: 0.2 },
      orientation: { rows: 1, columns: 1 },
      down: { row: 0, start: 0, columns: 1 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };

    const presentPositions = [
      { x: 0.15, y: 0.65 },
      { x: 0.85, y: 0.3 },
      { x: 0.7, y: 0.7 },
      { x: 0.3, y: 0.4 },
      { x: 0.5, y: 0.15 }
    ];

    const presentNpcs = presentPositions.map((pos, i) => ({
      id: `present-npc-${i + 1}`,
      greeting: "You found a present! 🎁",
      src: path + "/hacks/cookie-clicker/assets:present.png",
      SCALE_FACTOR: 4,
      ANIMATION_FPS: 8,
      INIT_POSITION: pos,
      orientation: { rows: 1, columns: 1 },
      down: { row: 0, start: 0, columns: 1 },
      hitbox: { widthPercentage: 0.08, heightPercentage: 0.08 }
    }));

    this.classes = [
      { class: GameEnvBackground, data: backgroundData },
      { class: Player, data: playerData },
      { class: Npc, data: santaNpc },
      ...presentNpcs.map(data => ({ class: Npc, data }))
    ];
  }
}

export const gameLevelClasses = [GameLevelBuilder];
export { GameControl };