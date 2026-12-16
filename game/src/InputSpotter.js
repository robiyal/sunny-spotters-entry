// InputSpotter — pointer and keyboard routing.
// Mouse or touch moves the zoom loupe; a click tests a difference or
// presses a HUD button. Keys: H hint, Z zoom, M sound, R restart,
// arrows nudge the loupe, Enter clicks where the loupe rests.

export class InputSpotter {
  constructor(canvas, director) {
    this.canvas = canvas;
    this.director = director;
    canvas.addEventListener('pointermove', (e) => {
      const p = this.toView(e);
      director.kindness.loupe = p;
    });
    canvas.addEventListener('pointerdown', (e) => {
      const p = this.toView(e);
      director.kindness.loupe = p;
      director.audio.ensure();
      director.handleClick(p.x, p.y, performance.now());
    });
    window.addEventListener('keydown', (e) => {
      const loupe = director.kindness.loupe;
      const step = 26;
      if (e.key === 'ArrowLeft') loupe.x -= step;
      else if (e.key === 'ArrowRight') loupe.x += step;
      else if (e.key === 'ArrowUp') loupe.y -= step;
      else if (e.key === 'ArrowDown') loupe.y += step;
      else if (e.key === 'Enter') director.handleClick(loupe.x, loupe.y, performance.now());
      else if (e.key === 'h' || e.key === 'H') director.pressButton('hint', performance.now());
      else if (e.key === 'z' || e.key === 'Z') director.pressButton('zoom', performance.now());
      else if (e.key === 'm' || e.key === 'M') director.pressButton('sound', performance.now());
      else if (e.key === 'r' || e.key === 'R') director.pressButton('restart', performance.now());
    });
  }

  toView(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * this.canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * this.canvas.height,
    };
  }
}
