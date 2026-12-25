import titleLine from "../assets/icons/line1.svg";
import line from "../assets/icons/line2.svg";
import paletteIcon from "../assets/icons/palette.svg";
import pawnIcon from "../assets/icons/chess_pawn.svg";
import sizeIcon from "../assets/icons/style.svg";
import startIcon from "../assets/icons/start.svg";
import preview from "../assets/images/previews/code_vibes.svg";

const groups = [
  {
    name: "theme",
    title: "Game themes",
    icon: paletteIcon,
    options: {
      "code-vibes": "Code Vibes",
      gaming: "Gaming",
      "da-projects": "DA Projects",
      foods: "Foods",
    },
  },
  {
    name: "player",
    title: "Choose starting player",
    icon: pawnIcon,
    options: { blue: "Blue", orange: "Orange" },
  },
  {
    name: "size",
    title: "Board size",
    icon: sizeIcon,
    options: { small: "Small", medium: "Medium", large: "Large" },
  },
];

function renderGroup(group: (typeof groups)[number]): string {
  const options = Object.entries(group.options)
    .map(
      ([value, text]) =>
        `<label><input type="radio" name="${group.name}" value="${value}" />${text}</label>`,
    )
    .join("");

  return `
    <fieldset>
      <legend><img src="${group.icon}" alt="" /> ${group.title}</legend>
      ${options}
    </fieldset>
  `;
}

export function renderSettings(): string {
  return `
    <section class="settings">
      <header class="settings-header">
        <h1>Settings</h1>
        <img src="${titleLine}" alt="" />
      </header>

      <form id="settings-form">
        <div class="settings-options">
          ${groups.map(renderGroup).join("")}
        </div>

        <div class="settings-side">
          <img id="preview" src="${preview}" alt="" />
          <div class="summary">
            <span id="theme-summary">Game theme</span>
            <img src="${line}" alt="" />
            <span id="player-summary">Starting player</span>
            <img src="${line}" alt="" />
            <span id="size-summary">Board size</span>
            <button id="start-button" disabled>
              <img src="${startIcon}" alt="" /> Start
            </button>
          </div>
        </div>
      </form>
    </section>
  `;
}