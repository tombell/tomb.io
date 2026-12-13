---
title: "Conjuror"
description: "A low-memory macOS launcher for opening apps, running Apple Shortcuts, and doing quick calculations."
weight: 10
params:
  tagline: "Launch apps, run Shortcuts and do quick calculations."
  category: "macos"
  glyph: "✦"
  status: "Active"
  stack: "Swift"
  website: "https://conjuror.app"
  source: "https://github.com/conjuror-app/conjuror"
---

I was getting slightly irrationally annoyed at how much memory Spotlight was using, and I wasn't a big fan of Raycast for the same reasons. So I built my own launcher.

Conjuror lives in the menu bar. Press `⌥ Space`, type a few letters, and hit Return. It opens apps, files, and links, switches between running apps, runs Apple Shortcuts and system commands, copies emoji, and does sums and unit conversions.

A character at the start of the search switches what you're searching:

- `@` for running apps
- `>` for Apple Shortcuts
- `:` for emoji
- `/` for files and folders
- `!` for system commands

You can also give an app an alias, so typing `vs` puts Visual Studio Code at the top.

## Built with prompts

Conjuror was an experiment in building an app with prompts and barely looking at the code. I started it with GPT-5.6 Sol, and used AI to debug problems and tweak the UI too. I wrote more about that in [how I came to use AI in 2026](/notes/how-i-came-to-use-ai-in-2026/).

It's still alpha, so expect rough edges. It needs macOS 26 or later, and you can install it with Homebrew:

```sh
brew install --cask conjuror-app/tap/conjuror@alpha
```
