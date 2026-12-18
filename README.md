# rs-crosshair

Custom crosshair for FiveM with a big settings panel.
Standalone: works on **QBCore, Qbox, ESX** or any server.

![Crosshair panel](docs/panel.png)

## Features
- 70 ready styles in 4 groups (Dots, Crosses, Circles, Other)
- 18 shapes: dot, square, cross, cross + dot, X, T, circle, circle + dot, scope, arrow, diamond, corners, heart, star, triangle, box, 4 dots, line
- Any color: 12 quick colors, color slider, color code (`#FF0000`) or animated RGB
- Size, thickness, gap, opacity, outline (+ outline color), glow, rotation
- Live preview with 5 backgrounds and x3 zoom
- Show the crosshair always, only with a weapon in hand, or only when aiming
- Hide in vehicle, hide the GTA crosshair
- Every player keeps his own crosshair (saved on his PC)
- No framework needed, no database, no SQL

![Styles](docs/styles.png)

## Install
1. Put the `rs-crosshair` folder in your `resources` folder.
2. Add this line to `server.cfg`:
   ```
   ensure rs-crosshair
   ```
3. Restart the server.

## Commands
| Command | What it does |
|---|---|
| `/crosshair` | Open the panel |
| `/crosshairtoggle` | Turn the crosshair on / off |

Players can add keys in **GTA Settings > Key Bindings > FiveM**.

## Config (`config.lua`)
| Option | What it does |
|---|---|
| `Config.Command` | Command to open the panel |
| `Config.ToggleCommand` | Command to turn it on / off |
| `Config.OpenKey` / `Config.ToggleKey` | Default keys (`''` = no key) |
| `Config.Default` | The crosshair every new player gets |

## Made by
RELLAX
