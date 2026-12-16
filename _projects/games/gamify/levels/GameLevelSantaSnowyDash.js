import EmbeddedHtmlGameLevel from "./EmbeddedHtmlGameLevel.js";

class GameLevelSantaSnowyDash extends EmbeddedHtmlGameLevel {
  static displayName = "Santa’s Snowy Dash";

  constructor(gameEnv) {
    super(gameEnv, {
      title: "Santa’s Snowy Dash",
      route: "/gamify/santas-snowy-dash",
      pauseMessageType: "santa-snowy-dash-pause"
    });
  }
}

export default GameLevelSantaSnowyDash;
