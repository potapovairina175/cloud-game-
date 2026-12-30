
## 22. What the frame is made of (phone settings, crowd, fortress)
Walls 28 %, floor 12 %, the last look 12 %, near foes 12 %, drops 6 %, the lord 4 %; shadow map 1-2 %, far foes and old dead 1-2 %.
- `LITE` programs (`pFarM/pFarN`): far foes (LOD 2-3) and the dead before the last twelve: no shadow lookup, one stain for wounds, no highlights from moving lights.
- `g.old`: all but the last twelve dead; beyond sixteen they go when out of view.
- `mediump` only for colour and light sums; positions, uv, noise and the half vector stay `highp`.
- The shadow map must be redrawn every frame: one frame old it makes runners blink. It costs almost nothing.
- WebKit before Dec 2026 loses hidden surface removal under MSAA (PR 83828): keep drawing near things first.

## 23. Shadows, edges, the trial
- Every living foe has a true shadow up to 20 m from the eye; from 20 to 27 m it melts into a spot. The distance is from the eye, and the eye is 7 m behind the lord. The dead cast one only close by (`K` has `_` for those at rest, they are their own group).
- `AAM` 1 (phone): one sample, then `pEdge` along the edges. 0 (Mac): samples of the chip.
- `?proba` (44-proba.js): a minute of the same crowd without one part at a time, numbers in ms. Ask the player for the picture before cutting anything else.
- Do not thin out the sides of far stones: the towers become see-through.
