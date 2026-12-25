import { renderHome } from "./ui/home-render";
import "./styles/main.scss";

const app = document.querySelector<HTMLElement>("#app")!;

function showHome(): void {
  app.innerHTML = renderHome();

  app
    .querySelector<HTMLButtonElement>("#start-game")!
    .addEventListener("click", () => console.log("Play geklickt"));
}

showHome();