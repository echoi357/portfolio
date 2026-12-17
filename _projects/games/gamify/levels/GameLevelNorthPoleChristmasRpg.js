import EmbeddedHtmlGameLevel from "./EmbeddedHtmlGameLevel.js";

class GameLevelNorthPoleChristmasRpg extends EmbeddedHtmlGameLevel {
  static displayName = "North Pole Christmas RPG";

  constructor(gameEnv) {
    super(gameEnv, {
      title: "North Pole Christmas RPG",
      route: "/gamify/north-pole-christmas-rpg",
      pauseMessageType: "north-pole-christmas-rpg-pause"
    });
  }
}

export default GameLevelNorthPoleChristmasRpg;
