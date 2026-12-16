import EmbeddedHtmlGameLevel from "./EmbeddedHtmlGameLevel.js";

class GameLevelSantaSnowCircuit extends EmbeddedHtmlGameLevel {
  static displayName = "Santa’s Snow Circuit";

  constructor(gameEnv) {
    super(gameEnv, {
      title: "Santa’s Snow Circuit",
      route: "/gamify/santas-snow-circuit",
      pauseMessageType: "santa-snow-circuit-pause"
    });
  }
}

export default GameLevelSantaSnowCircuit;
