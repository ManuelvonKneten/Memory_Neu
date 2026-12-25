import controllerIcon from "../assets/icons/stadia_controller.svg";
import controllerIconSmall from "../assets/icons/stadia_controller_sm.svg";
import arrowIcon from "../assets/icons/arrow-right.svg";

export function renderHome(): string {
  return `
    <section class="home">
      <img class="home-decoration" src="${controllerIcon}" alt="" />
      <div>
        <p class="home-subtitle">It's play time.</p>
        <h1 class="home-title">Ready to play?</h1>
      </div>
      <button class="play-button" id="start-game" type="button">
        <img src="${controllerIconSmall}" alt="" />
        Play
        <img src="${arrowIcon}" alt="" />
      </button>
    </section>
  `;
}