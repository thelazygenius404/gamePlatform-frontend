// src/assets/images/index.js
// Import centralisé de toutes les images
// → Vite gère le bundling et l'optimisation automatiquement

import snakeImg   from "./snake.svg";
import tetrisImg  from "./tetris.svg";
import pongImg    from "./pong.svg";
import cyberRunnerImg from "./cyber-runner.svg";
import clickAsFastImg from"./click-as-fast.svg";
import tictactoeImg from"./tic-tac-toe.svg";

/**
 * Map slug → image importée.
 * Ajoute ici chaque nouveau jeu.
 */
// src/assets/images/index.js
export const GAME_THUMBNAILS = {
  "snake-retro":   snakeImg,   
  "pong-arena":    pongImg,
  "tetris-master": tetrisImg,
  "cyber-runner-elite": cyberRunnerImg,
  "click-as-fast": clickAsFastImg,
  "tic-tac-toe":tictactoeImg
 
};

/**
 * Retourne l'image d'un jeu par son slug.
 * Si aucune image trouvée → retourne null (le GameCard affiche 🎮)
 */
export function getGameThumbnail(slug) {
  return GAME_THUMBNAILS[slug] ?? null;
}

export { snakeImg, tetrisImg, pongImg };