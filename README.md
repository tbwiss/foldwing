# Foldwing

A paper plane race for your phone, made with plain HTML, CSS and JavaScript. Tilt the phone to steer, fly through hoops, ride warm air, and race six rivals and the ghost of your best run. Twelve courses in three themes: **First flights** (The house, Winter fair, Lost island, Big city) and **Time travel** (Dino valley, Ancient Egypt, Knights' castle, Space station). **Museum night** (Dinosaur hall, Armoury, Planetarium, The vault). Every theme is harder than the last, and in Time travel and Museum night each course is longer and harder than the one before. In the museum, night guards shine torches across the way: a plane caught in the light loses a quarter of its speed.

**Play:** https://tbwiss.github.io/foldwing/

## How to play

| | Steer | Climb and dive |
|---|---|---|
| Tilt | Lean the phone left or right | Tip the top edge towards you to climb, away to dive |
| Drag | Drag sideways | Drag up or down |
| Keyboard | Left and right arrows, or A and D | Up and down arrows, or W and S |

- Diving gains speed, climbing costs speed.
- Hoops give a boost that grows with each one you hit in a row.
- Flying close behind another plane puts you in its slipstream, which pulls you along. It starts working a few seconds into the race.
- Fly into a **?** box to pick up an item. Use it by tapping anywhere (tilt), tapping the round button (drag) or pressing space.
  - **Paper ball:** flies at the next plane ahead and sends it spinning.
  - **Gust:** blows nearby planes aside and slows them.
  - **Paper clip:** protects you from the next hit or bump.
- Green rings are shortcuts: much faster, but narrow. Hitting the rim costs time.
- Rising paper flecks mark warm air, which lifts you.
- With tilt, your grip at the end of the countdown counts as level. You can flip the climb direction in the pause menu.
- The settings page (top right on the front page) holds tilt or drag, how strongly the plane reacts, climb direction and wind sound.
- The wind sound follows your speed and turns. Each course has its own, and you can change it in the pause menu.
- On an iPhone, the game plays sound even in silent mode, and pauses other music while its own sound is on. Use the speaker button to mute it.
- Lock screen rotation on your phone, because rotating the screen pauses the race.

After a race, **Challenge a friend** makes a link with your best flight on that course packed inside it. Whoever opens it races against your plane. No server is involved. The link is about 250 characters long. Links in the first, longer format (`#c1`) still open.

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
img/                        course pictures for the front page
js/lang.js                  all texts in German, and the language switch
js/wind.js                  the six wind sounds, generated live
js/game.js                  flight rules, steering, drawing, race logic
preview.jpg                 picture shown when the link is shared
js/courses/house.js         course 1: The house
js/courses/winter-fair.js   course 2: Winter fair
js/courses/island.js        course 3: Lost island
js/courses/city.js          course 4: Big city
js/courses/dino.js          Time travel 1: Dino valley
js/courses/egypt.js         Time travel 2: Ancient Egypt
js/courses/castle.js        Time travel 3: Knights' castle
js/courses/space.js         Time travel 4: Space station
js/courses/museum-parts.js  pieces shared by the four museum courses
js/courses/bones.js         Museum night 1: Dinosaur hall
js/courses/armour.js        Museum night 2: Armoury
js/courses/planets.js       Museum night 3: Planetarium
js/courses/vault.js         Museum night 4: The vault
vendor/three.min.js         three.js r160
```

The scripts are classic scripts that share one global scope, so the order in `index.html` matters: three.js, `lang.js`, `wind.js`, `game.js`, the courses, then `start()`.

## Add a course

Each course needs a picture for the front page at `img/<id>.jpg`, about 520 × 330 pixels.

1. Copy a file in `js/courses` and give the course a new `id`, `n` (name) and `save` (storage key for the best run). Set `theme` to one of the `THEMES` in `js/game.js`.
2. Add a `<script>` tag for it in `index.html`, before `start()`. The order of the tags is the order of the courses, also for the **Next** button after a race, so keep the courses of a theme together.

To add a theme, add a line with its `id` and `n` (name) to `THEMES` in `js/game.js` and its name to `js/lang.js`. It gets its own tab on the front page. Four courses per theme fit best. Challenge links hold the course `id`, so they keep working when courses move to another theme.

Everything is placed by `s` (distance along the course), `x` (across, -13 to 13) and `y` (up, 0 to 20).

| Field | Meaning |
|---|---|
| `theme` | The theme it belongs to |
| `len` | Length of the course |
| `pace` | How fast the rivals are here, 1 if left out. 1.05 means 5% faster |
| `view` | Where along the course the front page shows the plane, 30 if left out |
| `wind` | Default wind sound: `glide`, `flutter`, `whoosh`, `breeze`, `sky`, `howl` or `off` |
| `bends` | `[from, to, degrees]`, positive turns right |
| `rooms` | Sections with their name, range and colours. `open` removes the short indoor view distance, `snow` adds snowfall, `far` sets the view distance, `lux` dims the light, `deep` sets the ground height for shadows |
| `hoops` | `[s, x, y]` in flying order. Item boxes are placed between them automatically |
| `tubes` | Shortcuts as `[from, to, x, y]`. Keep them clear of obstacles, because planes inside ignore collisions |
| `tubeColor` | Colour of the shortcut's cage |
| `mid` | Optional: `mid(s)` returns `[x, y]` for the item boxes. Left out, they float halfway between two hoops |
| `build` | Function that builds the scenery |

Helpers for the build function:

- `box(s0, s1, x0, x1, y0, y1, color, hard)` draws a box that bends with the course. `hard` makes it solid.
- `put(geometry, color, s, x, y, rotation, scale)` places any three.js geometry.
- `solid(s0, s1, x0, x1, y0, y1, move)` adds an invisible obstacle. `move(t)` returns `[dx, dy]` for moving ones.
- `mover(object, s, x, y, fn)` adds something animated, `swing(...)` something on a rope.
- `roam(make, s, hs, hx, hy, path, each)` adds a solid thing that follows `path(t)`, and `rotor(...)` turning arms such as sails or spokes.
- `slideGate(...)` makes doors that open and close, `holeWall(...)` a wall with an opening anywhere.
- `limb(points, r0, r1, color)` draws a bent, tapering tube.
- `torch(s, x, y, aim, length, spread, color)` is a beam of light that slows planes down. `aim(t)` is its angle: 0 points right, 1.57 up.
- `museum.scout()` in `museum-parts.js` flies six planes through the empty course first. `museum.each`, `beside`, `over`, `mid` and `hole` then place things just outside the path they took.
- `lineAt(s)` gives the straight line between two hoops, so you can place obstacles beside it. About 4 away is tight but fair.
- `groundStrip`, `hall` and `wallGate` make open ground, a room and a wall with an opening.
- `AIR.push([s, x, y, radius])` adds warm air.
- `glowing(() => { ... })` draws the pieces inside it as light sources.

The rivals find their own way by aiming at the hoops, so nothing needs recording. Fly every plane through a new course to check that no obstacle sits on the line between two hoops. Changing a layout makes old ghosts wrong, so change `save` when you do, and `id` too if old challenge links should stop working.

## Languages

The game starts in the phone's language (German or English), and players can switch at the top of the start screen. The English text in the code is the key, and `js/lang.js` holds the translations. A missing translation shows in English.

When you add a course, add its name and room names to `js/lang.js` too. To add a language, extend `LANGS` and `WORDS`.

## Tune the rivals

The six rivals are the `RIVALS` list in `js/game.js`, shared by all courses.

| Field | Meaning |
|---|---|
| `fold` | Which plane they fly |
| `cruise` | Speed, the main thing to change |
| `skill` | How sharply they steer, 0 to 1 |
| `dare` | How many shortcuts they take in a race |
| `off`, `wob` | How far beside the hoops they aim, and how unsteady they are |
| `s`, `x` | Start position. Slower planes start further ahead |

## Credits

[three.js](https://threejs.org) (MIT licence, see `vendor/three.LICENSE`) and the [Patrick Hand](https://fonts.google.com/specimen/Patrick+Hand) font, loaded from Google Fonts.
