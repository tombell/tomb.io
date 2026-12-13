---
title: "Stark Key Bind Daemon"
description: "A macOS daemon for binding keyboard shortcuts to shell commands."
weight: 30
params:
  tagline: "Run shell commands with keyboard shortcuts."
  category: "macos"
  glyph: "⌥"
  status: "Active"
  stack: "Swift"
  source: "https://github.com/starkwm/skbd"
  docs: "https://stark.software/skbd/"
---

skbd binds keyboard shortcuts to shell commands. It's the other half of [swm](/projects/swm/), since swm has no shortcuts of its own.

Everything lives in one config file, `~/.config/skbd/skbdrc`, with a binding per line:

```text
cmd + shift - k: open -a Terminal
```

skbd reloads the file when you change it. You can pass a key press through to the app underneath, and turn shortcuts off for apps where they get in the way.

Under the hood it uses a macOS event tap to listen for key presses, then runs the matching command through your shell.

It needs macOS 26 or later:

```sh
brew tap starkwm/formulae
brew install starkwm/formulae/skbd@2
brew services start skbd@2
```

The [documentation](https://stark.software/skbd/) covers the config syntax, modifiers, and keys.
