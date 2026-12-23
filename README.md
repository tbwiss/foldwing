# Foldwing

A paper plane race for your phone, made with plain HTML, CSS and JavaScript. Tilt the phone to steer, fly through hoops, ride warm air, and race six rivals and the ghost of your best run.

**Play:** https://tbwiss.github.io/foldwing/

## How to play

| | Steer | Climb and dive |
|---|---|---|
| Tilt | Lean the phone left or right | Tip the top edge towards you to climb, away to dive |
| Drag | Drag sideways | Drag up or down |
| Keyboard | Left and right arrows, or A and D | Up and down arrows, or W and S |

- Diving gains speed, climbing costs speed.
- Hoops give a boost that grows with each one you hit in a row.
- Rising paper flecks mark warm air, which lifts you.
- With tilt, your grip at the end of the countdown counts as level. You can flip the climb direction in the pause menu.
- The wind sound follows your speed and turns. Each course has its own, and you can change it in the pause menu.
- On an iPhone, the game plays sound even in silent mode, and pauses other music while its own sound is on. Use the speaker button to mute it.
- Lock screen rotation on your phone, because rotating the screen pauses the race.

Best times and ghosts are stored in the browser (`localStorage`), so they stay on that device.

## Run it locally

There is no build step. From the repo folder:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. Tilt needs HTTPS on a phone, so test tilt on the GitHub Pages site. Dragging works over plain HTTP.

## Publish with GitHub Pages

1. Push to `main`.
2. In the repo on GitHub, open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.

Later pushes to `main` update the site by themselves.

Browsers may keep the site's files for about 10 minutes. Before each push that changes a script or `style.css`, raise the number in every `?v=` in `index.html`. Otherwise a phone can mix old and new files, and the game may not start.

## Files

```
index.html                  page markup and script order
style.css                   menus and in-race display
js/wind.js                  the six wind sounds, generated live
js/game.js                  flight rules, steering, drawing, race logic
js/courses/house.js         course 1: The house
js/courses/winter-fair.js   course 2: Winter fair
vendor/three.min.js         three.js r160
```

The scripts are classic scripts that share one global scope, so the order in `index.html` matters: three.js, `wind.js`, `game.js`, the courses, then `start()`.

## Add a course

1. Copy a file in `js/courses` and give the course a new `id`, `n` (name) and `save` (storage key for the best run).
2. Add a `<script>` tag for it in `index.html`, before `start()`.

Everything is placed by `s` (distance along the course), `x` (across, -13 to 13) and `y` (up, 0 to 20).

| Field | Meaning |
|---|---|
| `len` | Length of the course |
| `wind` | Default wind sound: `glide`, `flutter`, `whoosh`, `breeze`, `sky`, `howl` or `off` |
| `bends` | `[from, to, degrees]`, positive turns right |
| `rooms` | Sections with their name, range and colours. `open` removes the short indoor view distance, `snow` adds snowfall, `lux` dims the light, `deep` sets the ground height for shadows |
| `hoops` | `[s, x, y]` in flying order |
| `build` | Function that builds the scenery |

Helpers for the build function:

- `box(s0, s1, x0, x1, y0, y1, color, hard)` draws a box that bends with the course. `hard` makes it solid.
- `put(geometry, color, s, x, y, rotation, scale)` places any three.js geometry.
- `solid(s0, s1, x0, x1, y0, y1, move)` adds an invisible obstacle. `move(t)` returns `[dx, dy]` for moving ones.
- `mover(object, s, x, y, fn)` adds something animated.
- `AIR.push([s, x, y, radius])` adds warm air.
- `glowing(() => { ... })` draws the pieces inside it as light sources.

The rivals' flights are worked out from the hoops when the course loads, so nothing needs recording. Changing a layout makes old ghosts wrong, so change `save` when you do.

## Tune the rivals

The six rivals are the `RIVALS` list in `js/game.js`, shared by all courses.

| Field | Meaning |
|---|---|
| `fold` | Which plane they fly |
| `cruise` | Speed, the main thing to change |
| `skill` | How sharply they steer, 0 to 1 |
| `off`, `wob` | How far beside the hoops they aim, and how unsteady they are |
| `s`, `x` | Start position. Slower planes start further ahead |

## Credits

[three.js](https://threejs.org) (MIT licence, see `vendor/three.LICENSE`) and the [Patrick Hand](https://fonts.google.com/specimen/Patrick+Hand) font, loaded from Google Fonts.
