# Sunny Spotters

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/robiyal/sunny-spotters-entry/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/robiyal/sunny-spotters-entry/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A bright, busy spot-the-difference game in four sunny places: a kitchen
at breakfast, a morning market, a noon harbor, and a picnic garden.
Every scene crowds small people at work and play — cooks, shoppers,
fishers, picnickers — and hides 8 to 11 little differences between the
two pictures: a cloud gone, a jar recoloured, a cat turned white, a
sign that grew a letter.

Kindness mechanics throughout: three hearts forgive misses, the hint
button pulses the next hiding place, and the zoom loupe magnifies the
busy scenes wherever your pointer rests.

## Play

Serve `game/` with any static server and open `index.html` in a desktop
browser. No network, no build step, no assets — every scene is drawn in
code and every sound is synthesized.

- Click (or tap) a difference in either picture.
- The zoom loupe follows your pointer; arrow keys move it, Enter clicks.
- `H` hint, `Z` zoom, `M` sound, `R` restart.

## Layout

- `game/src/SceneCatalog.js` — four levels, their scenes and differences
- `game/src/LevelDirector.js` — frame, HUD hearts/counters, rings, loupe
- `game/src/DifferenceEngine.js` — find/miss rules and remaining count
- `game/src/HeartHintZoomSystem.js` — hearts, hint pulse, zoom state
- `game/src/CharacterCrowd.js` — small busy people, cats, dogs, birds
- `game/src/PropWorkshop.js` — stalls, boats, trees, crates, lamps
- `game/src/SketchKit.js` — Path2D ink and two-tone cel-wash helpers
- `game/src/InputSpotter.js` — pointer and keyboard routing
- `game/src/AudioChimeSynth.js` — synthesized chimes, no audio files
- `game/src/GameLoop.js` — boot and frame pump
