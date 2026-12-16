import EmbeddedHtmlGameLevel from "./EmbeddedHtmlGameLevel.js";

class GameLevelSantaClicker extends EmbeddedHtmlGameLevel {
  static displayName = "Santa Clicker";

  constructor(gameEnv) {
    super(gameEnv, {
      title: "Santa Clicker",
      route: "/gamify/santa-clicker",
      pauseMessageType: "santa-clicker-pause"
    });
  }
}

export default GameLevelSantaClicker;
