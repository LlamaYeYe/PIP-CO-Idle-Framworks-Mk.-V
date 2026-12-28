# PIP-CO Idle Frameworks for the Pip-Boy 3000 Mk V

**Version 1.1.0** | Idle screensavers | Wand Company Pip-Boy 3000 Mk V

**PIP-CO Idle Frameworks** gives the Pip-Boy a screensaver. After **2 minutes without any input** it starts the screensaver you picked, and it stops the moment a wheel or the torch button is used. Open the app from INV > APPS, pick a screensaver, watch it in a live **Preview**, switch it on, and switch everything off again with **Disable Screensaver**.

It is the Mk V version of the PIP-CO Idle Frameworks holotape for the Pip-Boy 3000a, with the same menu and the same screensavers, drawn full screen. 

**MAKE SURE TO SET "DISPLAY TIMEOUT" TO "NEVER"** -> through **DATA** -> **MAINTENANCE**.

## Screensavers

- **PIP-BOY 3000**: the built-in screensaver, the Pip-Boy logo and bombs falling across the screen, with its own sound.
- **3D PIP-PIPES**: the classic 3D pipes screensaver in the Pip-Boy's green. Pipes grow across the screen, turn at rounded bends, and the picture is wiped to start again.
- **3D PIP-BALL PIPES**: the same pipes, but some joints are shiny balls.
- **Mesmetron**: every screensaver of the separately installed Mesmetron app that has its file on the card shows up in the list. Mesmetron is **not bundled**; the list is read from `USER/MESMETRON/title.min.js`.
- **Pipquarium**: a small aquarium screensaver, when the separate Pipquarium app (`USER/pipquarium.js`) is installed. Pipquarium is **not bundled**.

Only one screensaver is on at a time. The one that is on is named on the left of the menu.

## Features

- New menu look, the same as PIP-CO Startup Systems and the 3000a version: the logo on the left with **Screensaver Enabled:** (which one is on, or NONE; a long name takes up to three lines), **Wait Time** and where you are in the list ("3 of 17"); the list on the right with a scroll bar. All text is the Pip-Boy's own Monofonto font.
- Everything is drawn inside the visible screen; the bezel does not hide any part of it.
- Every screensaver has its own screen: **Idle: ENABLED / DISABLED**, **Preview Screensaver** and **< Back**.
- **Disable Screensaver**, right above **< Back**: one press switches every screensaver off. When you then leave the app, the small program that waits for the 2 minutes is removed from memory.
- New PIP-CO Idle Frameworks logo, in the menu and as the app icon.

## Install

Copy the `APPINFO` and `USER` folders to the root of the Pip-Boy's SD card (merge them with the folders that are already there, and say yes to replace). The app info names the app **PIP-CO Idle Frameworks**, says version 1.1.0 and lists every file of the app, so uninstalling removes them all.

If the Pip-Boy has not been restarted since an older Idle Frameworks was installed, the new app swaps the old resident runtime for the new one by itself.

Older test builds left files that the app does not use any more. They do no harm, but you can delete them from `USER/IDLE_FRAMEWORKS`: `MAZERUN.min.js`, `FLOWERRUN.min.js` and `MYSTRUN.min.js`.

## Controls

| Control | Action |
| --- | --- |
| Left wheel, turn | Move through the list |
| Left wheel, press | Open a screensaver, choose a row, Preview or Back |
| Left wheel, hold 2 seconds | Leave the app |
| Right wheel, turn | Move through the list |
| Torch button | Brightness |
| Any wheel or torch input while a Preview or screensaver plays | Stop it |

## Memory

On a PC copy of the Espruino (not a Pip-Boy) the app takes about 2300 memory blocks while it runs, and leaving the app gives them back. It is started by the Pip-Boy as one piece, so it cannot be split into a starter and a main file the way the 3000a app is. Press **Disable Screensaver** before you leave if you want no screensaver and no watcher left in memory.

## Source

`src/` holds the readable sources of the scripts, in TypeScript. They are written against the Pip-Boy type definitions of the community repositories, so they are not built from this repository on its own. The installed files in `USER/` are these with the types removed, the white space stripped and the names inside shortened. `assets/IDLEFRAMEWORKS.png` is the 120x120 app icon.

## Credits

- PIP-CO Idle Frameworks, the menu and the 3D pipes screensavers: @LlamaYeYe
- New logo: refined with ChatGPT
- Mesmetron and Pipquarium are separate apps by their own authors and are not included
