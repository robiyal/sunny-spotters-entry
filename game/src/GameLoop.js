// GameLoop — boot and frame pump for Sunny Spotters.
// Four bright levels of spot-the-difference: kitchen, market, harbor,
// garden. Hearts forgive misses, hints pulse the next hiding place,
// and the zoom loupe magnifies the busy little scenes.

import { LevelDirector } from './LevelDirector.js';
import { InputSpotter } from './InputSpotter.js';

const canvas = document.getElementById('game');
const director = new LevelDirector(canvas);
new InputSpotter(canvas, director);
window.__sunnySpotters = director;

function frame(now) {
  director.render(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
