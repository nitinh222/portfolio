import GameControl from '/assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '/assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import ClickerGame from '/assets/js/GameEnginev1.1/essentials/ClickerGame.js';

class GameLevelClicker {
  static displayName = "Gifting Clicker";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Background", color: "#fef3c7" }
      },
      {
        class: ClickerGame,
        data: {
          target: { name: "Present", src: path + "/hacks/cookie-clicker/assets:present.png" },
          targetCount: 5,
          targetSpeed: 4,
          goalScore: 150,
          winMessage: "You wrapped all the presents in time for Christmas!",
          powerUps: [
            {
              name: "Elf Helper",
              src: path + "/hacks/cookie-clicker/assets:elf-helper.png",
              cost: 10,
              effect: "per-click",
              amount: 2
            },
            {
              name: "Santa's Boost",
              src: path + "/hacks/cookie-clicker/assets:santa-boost.png",
              cost: 40,
              effect: "per-click",
              amount: 6
            }
          ]
        }
      }
    ];
  }
}

export const gameLevelClasses = [GameLevelClicker];
export { GameControl };