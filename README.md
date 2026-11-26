# Mumbai Defence · City of Lights

A night-time police helicopter shooter over Mumbai, from Colaba to Juhu. It's a single HTML file that runs in the browser with no install.

Fly a Mumbai Police helicopter through a sodium-lit city. Take down armed gangs, rescue stranded people and chase getaway cars, while keeping an eye on your fuel, armour and missiles.

**Play:** open `index.html`, or turn on GitHub Pages for this repo (Settings → Pages → Deploy from branch → `main` / root).

## Controls

| Input | Action |
| --- | --- |
| W / S | Thrust / brake (the helicopter is heavy and drifts) |
| A / D | Turn |
| Mouse | Aim (snaps onto nearby targets) |
| Left click / Space | Machine gun |
| Right click / Shift / F | Homing missile |
| C | Camera (chase, close, top-down) |
| M | Sound on/off |
| Esc | Back to the poster |

On a phone, use the joystick plus the Gun / Missile / Camera buttons.

## How it plays

- **Dispatch** sends up to three tasks at a time, each with a time limit:
  - **Crime** (red): armed thugs and a gang van that shoot back.
  - **Rescue** (green): stranded people. Fly close and the helicopter slows down by itself and drops a rope ladder, so survivors climb aboard without any button press. Drop them at the hospital or the relief camp.
  - **Pursuit** (amber): a getaway car on the road network. Stop it before it escapes.
- **Fuel:** fly over a yellow fuel point (Marine Drive, Worli, Bandra, Juhu) or the base, or grab parachute supply drops in mid-air.
- **Altitude:** the helicopter cruises at 30 m and climbs automatically over tall buildings, the Taj dome and the Sea Link.
- **Gang territory:** a dense basti of tin-roofed shacks spreads across Worli and Bandra East, ruled from four gang chawls. Kala Qila Chawl is the walled fortress HQ, with corner towers and sweeping searchlights; Machhi, Sonar and Lal Batti chawls are the others. Half of all crime calls are raids on a chawl courtyard. Get caught in a searchlight and the guards shoot straighter.
- **Progression:** a score and ranks from Constable to ACP, plus a shift report at the end.

## Look

- Title screen: an Art Deco "City of Lights" poster with a 2D map of Mumbai in a 1990s sodium-vapour palette (`#101726`, `#212936`, `#3B342E`, `#7A6348`, `#E59838`, `#F5D68E`).
- Always night: sodium light pools under every streetlamp, floodlit landmarks, glowing main roads, light glints on the water, a vignette and film grain.
- HUD in a clean military-sim style.

## Project layout

```
index.html                 the game (built, self-contained)
src/base-pocket-city.html  the Pocket City Colaba map/engine it builds on
src/heli.js                helicopter flight, tasks, enemies, weapons
src/hud.js, src/clean.js   HUD, markers, minimap
src/poster.js              City of Lights title poster + road glow
src/light.js               night lighting, ground texture, water glints
src/slumgen.js             generates the basti and gang chawls into the map data
src/slum.js                shack/chawl rendering, flags, festoon lights, searchlights, gang raids
src/patch2.py, patch3.py   build steps
src/build.sh               rebuilds index.html
```

Edit a module, then run `src/build.sh`. You need Python 3.

## Credits

- Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. The northern part of the island (Worli to Juhu) is an illustrative, compressed Mumbai, not real geography.
- Built on the Pocket City Colaba engine. Game design inspired by 90s chopper shooters (Desert Strike, Jungle Strike, Cobra Strike).
- Made with Claude.
