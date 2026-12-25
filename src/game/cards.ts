import type { GameSettings } from "../ui/settings";

const files = import.meta.glob<string>("../assets/images/cards/*/*.svg", {
  eager: true,
  import: "default",
});

const folders = {
  "code-vibes": "code_vibes",
  gaming: "games",
  "da-projects": "DA-projects",
  foods: "food",
};

export function getImage(theme: GameSettings["theme"], name: string): string {
  return files[`../assets/images/cards/${folders[theme]}/${name}.svg`];
}

export function createCards(theme: GameSettings["theme"], pairs: number) {
  const prefix = theme === "code-vibes" ? "code-vibes-card-" : "face";

  const single = Array.from({ length: pairs }, (_, pair) => ({
    pair,
    image: getImage(theme, prefix + (pair + 1)),
  }));
  const cards = [...single, ...single];

  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  return cards;
}