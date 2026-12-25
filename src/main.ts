import "./styles/main.scss";
import { renderHome } from "./ui/home-render";
import { initSettings, type GameSettings } from "./ui/settings";
import { renderSettings } from "./ui/settings-render";

const app = document.querySelector<HTMLElement>("#app")!;

function showGame(settings: GameSettings): void {
  app.innerHTML = `<h1>Spiel startet</h1>`;
  console.log(settings);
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