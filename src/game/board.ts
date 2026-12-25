import type { GameSettings } from "../ui/settings";
import { createCards, getImage } from "./cards";

const sizes = {
  small: { columns: 4, pairs: 8 },
  medium: { columns: 6, pairs: 12 },
  large: { columns: 6, pairs: 18 },
};

export function renderGame({ theme, size }: GameSettings): string {
  const { columns, pairs } = sizes[size];
  const back = getImage(theme, "back");

  const cards = createCards(theme, pairs)
    .map(
      (card, index) => `
        <button type="button" class="card" data-pair="${card.pair}" aria-label="Card ${index + 1}">
          <span class="card-inner">
            <img src="${back}" alt="" />
            <img class="card-front" src="${card.image}" alt="" />
          </span>
        </button>`,
    )
    .join("");

  return `
    <section class="game ${theme}">
      <div class="board ${size}" style="--columns: ${columns}">${cards}</div>
    </section>
  `;
}