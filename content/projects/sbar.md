---
title: "Stark Status Bar"
description: "A customisable status bar for macOS, with built-in system information, shell commands, and plugins."
weight: 32
params:
  kind: "Status bar"
  color: "#aedb52"
  category: "macos"
  glyph: "▬"
  status: "Active"
  stack: "Swift"
  source: "https://github.com/starkwm/sbar"
  docs: "https://stark.software/sbar/"
---

![sbar banner: a winking green pixel-art bar next to the word SBAR, above a status bar with a terminal, audio levels, Wi-Fi, and battery](/images/projects/sbar/banner.png)

sbar puts a status bar on any edge of the screen. It works on its own, or alongside [swm](/projects/swm/) and [skbd](/projects/skbd/), my other Stark tools for macOS.

There are built-in items for the things I'd expect in a bar, like Spaces, the current app, battery, volume, network, and calendar events. For anything else, sbar can show the output of a shell command or run a plugin that streams updates to it.

Everything lives in one config file, `~/.config/sbar/config.json`. This one shows the current app on the left, with the battery and a clock on the right:

```json
{
  "schemaVersion": 1,
  "bar": {},
  "items": {
    "left": [
      { "id": "app", "type": "frontApplication" }
    ],
    "right": [
      { "id": "battery", "type": "battery" },
      { "id": "clock", "type": "datetime", "format": "HH:mm" }
    ]
  }
}
```

sbar reloads the file when you change it. If you make a mistake, it keeps using the last version that worked.

It needs macOS 26 or later, and the Homebrew version needs Apple silicon:

```sh
brew tap starkwm/formulae
brew install starkwm/formulae/sbar
brew services start sbar
```

The [documentation](https://stark.software/sbar/) covers every item, styling, and the command line. There are also [example bars](https://github.com/starkwm/sbar/tree/main/examples) to start from.
