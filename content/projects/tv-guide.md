---
title: "TV Guide"
description: "A programme guide for the built-in tuner on rooted LG TVs."
weight: 38
params:
  kind: "TV app"
  color: "#5cc6ea"
  category: "tv"
  glyph: "▣"
  status: "Active"
  stack: "TypeScript, webOS"
  source: "https://github.com/tombell/tvguide"
---

![TV Guide logo: a winking cartoon television holding a remote, next to the words TV GUIDE and a row of programme blocks](/images/projects/tv-guide/logo.jpg)

TV Guide replaces the programme guide on my LG TV. It uses the same channels and listings as LG's own guide, and pressing OK switches Live TV to the channel you've picked.

![TV Guide showing an evening of programmes across nine channels, with Channel 4 News selected and a red line marking the current time](/images/projects/tv-guide/screenshot.jpg)

It's designed for the remote. The arrows move around the grid, the number keys jump to a channel, and the coloured buttons handle the rest:

- **Red** goes back to the current time
- **Green** switches between your favourite lists
- **Yellow** sets or cancels a reminder
- **Blue** opens the settings

It launches from [Hearth](https://github.com/rudra-avatar/Hearth), a home screen for rooted LG TVs. Hearth can also remap the remote's Guide button to open it. I made a [minimal icon theme](https://github.com/tombell/hearth-minimal-mono) for Hearth too.

## Why it needs root

LG's guide database only answers requests from LG's own guide. TV Guide gets around that by making the request as root, through the Homebrew Channel.

That means you'll need a rooted TV with the Homebrew Channel installed. I've only tested it on webOS 11, and older versions aren't supported. The [README](https://github.com/tombell/tvguide#build) covers building and installing it.
