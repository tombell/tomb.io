---
title: "Stark Window Manager"
description: "A command-line window manager for macOS, with optional automatic tiling."
weight: 20
params:
  tagline: "Tile windows on macOS from the command line."
  category: "macos"
  glyph: "▦"
  status: "Active"
  stack: "Swift"
  source: "https://github.com/starkwm/swm"
  docs: "https://stark.software/swm/"
---

Back in 2017 I made [Stark](https://github.com/starkwm/stark), a window manager for macOS that you configured with JavaScript. I eventually wanted something cleaner, more like [yabai](https://github.com/asmvik/yabai), so I started swm to replace it. Stark is archived now.

One `swm` process runs as a daemon and keeps track of your apps, displays, Spaces, and windows. Every other `swm` command you run talks to that daemon, so your config is a shell script full of commands. Tiling is optional, so you can leave windows floating if you prefer.

To drive it from the keyboard, bind its commands to shortcuts with [skbd](/projects/skbd/).

## Where AI clicked

swm is the project where AI clicked for me. GPT 5 helped me get the first version finished, and debugging it is what kept hitting the usage limits on the $20 Codex plan. There's more on that in [how I came to use AI in 2026](/notes/how-i-came-to-use-ai-in-2026/).

It needs macOS 26 or later:

```sh
brew tap starkwm/formulae
brew install starkwm/formulae/swm
brew services start swm
```

The [documentation](https://stark.software/swm/) covers configuration and every command.
