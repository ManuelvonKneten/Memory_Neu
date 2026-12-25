import "./styles/main.scss";
import { renderHome } from "./ui/home-render";
import { initSettings, type GameSettings } from "./ui/settings";
import { renderSettings } from "./ui/settings-render";
import { renderGame } from "./game/board";
import { startGame } from "./game/play";


const app = document.querySelector<HTMLElement>("#app")!;

function showGame(settings: GameSettings): void {
  app.innerHTML = renderGame(settings);

  startGame(
    app.querySelector<HTMLElement>(".board")!,
    settings.player,
    (player, scores) => console.log("Am Zug:", player, scores),
    (scores) => console.log("Spiel vorbei:", scores),
  );
}

function showSettings(): void {
  app.innerHTML = renderSettings();
  initSettings(showGame);
}

function showHome(): void {
  app.innerHTML = renderHome();

  app
    .querySelector<HTMLButtonElement>("#start-game")!
    .addEventListener("click", showSettings);
}

showHome();