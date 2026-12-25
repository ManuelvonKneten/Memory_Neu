import type { GameSettings } from "../ui/settings";

type Player = GameSettings["player"];
type Scores = Record<Player, number>;

export function startGame(
  board: HTMLElement,
  player: Player,
  onChange: (player: Player, scores: Scores) => void,
  onEnd: (scores: Scores) => void,
): void {
  const scores: Scores = { blue: 0, orange: 0 };
  let open: HTMLElement[] = [];

  board.addEventListener("click", (event) => {
    const card = (event.target as HTMLElement).closest<HTMLElement>(".card");
    if (!card || open.length === 2 || card.classList.contains("is-flipped")) return;

    card.classList.add("is-flipped");
    open.push(card);
    if (open.length < 2) return;

    const [first, second] = open;

    if (first.dataset.pair === second.dataset.pair) {
      // Paar: Punkt, derselbe Spieler bleibt dran
      scores[player]++;
      open = [];
      onChange(player, scores);

      if (!board.querySelector(".card:not(.is-flipped)")) {
        setTimeout(() => board.isConnected && onEnd(scores), 500);
      }
    } else {
      // kein Paar: nach 1 Sekunde zudecken, Spielerwechsel
      setTimeout(() => {
        first.classList.remove("is-flipped");
        second.classList.remove("is-flipped");
        open = [];
        player = player === "blue" ? "orange" : "blue";
        onChange(player, scores);
      }, 1000);
    }
  });
}