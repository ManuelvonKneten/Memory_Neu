import activeLine from "../assets/icons/line4.svg";
import codeVibes from "../assets/images/previews/code_vibes.svg";
import gaming from "../assets/images/previews/games.svg";
import daProjects from "../assets/images/previews/da_projects.svg";
import foods from "../assets/images/previews/foods.svg";

const previews = {
  "code-vibes": codeVibes,
  gaming,
  "da-projects": daProjects,
  foods,
};

export interface GameSettings {
  theme: keyof typeof previews;
  player: "blue" | "orange";
  size: "small" | "medium" | "large";
}

const names = ["theme", "player", "size"];

/** Zeigt die aktuelle Auswahl an */
function update(form: HTMLFormElement): void {
  const arrows = form.querySelectorAll<HTMLImageElement>(".summary > img");

  names.forEach((name, index) => {
    const input = form.querySelector<HTMLInputElement>(`[name="${name}"]:checked`);
    if (!input) return;

    form.querySelector(`#${name}-summary`)!.textContent = input.parentElement!.textContent;
    if (arrows[index]) arrows[index].src = activeLine;

    if (name === "theme") {
      const theme = input.value as GameSettings["theme"];
      form.querySelector<HTMLImageElement>("#preview")!.src = previews[theme];
    }
  });

  const data = new FormData(form);
  form.querySelector<HTMLButtonElement>("#start-button")!.disabled =
    !names.every((name) => data.has(name));
}

export function initSettings(onStart: (settings: GameSettings) => void): void {
  const form = document.querySelector<HTMLFormElement>("#settings-form")!;

  form.addEventListener("change", () => update(form));

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Seite nicht neu laden
    const data = Object.fromEntries(new FormData(form));
    onStart(data as unknown as GameSettings);
  });
}