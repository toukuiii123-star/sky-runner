// Sky Runner - a browser flight game built with Muse AI
// Entry point for the make.fun "Make the best flight game" competition.
// The game itself is a self-contained single file: index.html
// Open index.html in a browser to play; no build step is required.

export const GAME_TITLE = "Sky Runner";
export const GAME_ENTRY = "index.html";

/**
 * Start Sky Runner by loading the single-file game.
 * If the current page is not already the game, navigate to index.html.
 */
export function startGame(): void {
  if (typeof window === "undefined") return;
  const path = window.location.pathname;
  if (!path.endsWith("/index.html") && !path.endsWith("/")) {
    window.location.href = new URL(GAME_ENTRY, window.location.href).toString();
  }
}

export default startGame;
