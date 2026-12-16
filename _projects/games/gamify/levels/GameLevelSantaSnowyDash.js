class GameLevelSantaSnowyDash {
  static displayName = "Santa’s Snowy Dash";

  constructor(gameEnv) {
    this.gameEnv = gameEnv;
    this.classes = [];
    this.frame = null;
    this.paused = false;
    this.containerPositionChanged = false;
    this.previousContainerPosition = "";
  }

  initialize() {
    const container = this.gameEnv.container;
    if (getComputedStyle(container).position === "static") {
      this.previousContainerPosition = container.style.position;
      container.style.position = "relative";
      this.containerPositionChanged = true;
    }

    const basePath = this.gameEnv.path.replace(/\/$/, "");
    this.frame = document.createElement("iframe");
    this.frame.title = "Santa’s Snowy Dash";
    this.frame.src = `${basePath}/gamify/santas-snowy-dash`;
    Object.assign(this.frame.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      border: "0",
      zIndex: "2"
    });
    this.frame.addEventListener("load", () => this.setPaused(this.paused));
    container.appendChild(this.frame);
  }

  onPause() {
    this.setPaused(true);
  }

  onResume() {
    this.setPaused(false);
  }

  setPaused(paused) {
    this.paused = paused;
    this.frame?.contentWindow?.postMessage(
      { type: "santa-snowy-dash-pause", paused },
      window.location.origin
    );
  }

  destroy() {
    this.frame?.remove();
    this.frame = null;
    if (this.containerPositionChanged) {
      this.gameEnv.container.style.position = this.previousContainerPosition;
    }
  }
}

export default GameLevelSantaSnowyDash;
