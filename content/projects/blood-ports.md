---
title: "Blood Ports"
description: "Experimental ports of my command-line tools, Mac apps, and libraries to Blood, a pre-alpha programming language."
weight: 37
params:
  kind: "Experiments"
  color: "#e8274b"
  category: "command-line"
  glyph: "🩸"
  status: "Experimental"
  stack: "Blood"
---

[Blood](https://blood-lang.org) is a memory-safe language with typed effects and no garbage collector. I've been porting some of my own projects to it.

These are experiments, and I don't publish releases of them. If you want something to use every day, get the normal versions of [Dragoon](/projects/dragoon/), [skbd](/projects/skbd/), [stags](https://github.com/starkwm/stags), [sbar](https://stark.software/sbar), and [Poppet](/projects/poppet/).

## Dragoon

[Dragoon](/projects/dragoon/) is my directory jumper, written in Go. The [Blood port](https://github.com/tombell/dragoon/tree/main/blood) has the same commands and picker, and sits in the same repository as Rust and Zig ports.

With 10,000 directories in its history, the Blood port finds the first match in 3.53 ms, against 6.82 ms for Go. Filtering the open picker is about twice as fast too. Recording a visit is a mixed result, because syncing to disk takes most of the time. The [benchmarks](https://github.com/tombell/dragoon/blob/main/docs/benchmarks.md#blood-results) have the full numbers, measured on an Apple M5.

## skbd-blood

![skbd-blood banner in red and cream pixel art](/images/projects/blood-ports/skbd-blood-banner.png)

[skbd-blood](https://github.com/starkwm/skbd-blood) is a port of [skbd](/projects/skbd/), my keyboard shortcut daemon written in Swift. It reads the same config file, so I can swap one for the other, but only one can run at a time.

It has no C sources. The hotkeys, key names, and run loop come from stark-blood.

## stags-blood

![stags-blood banner: a winking red pixel-art tag next to the words STAGS BLOOD](/images/projects/blood-ports/stags-blood-banner.png)

[stags-blood](https://github.com/starkwm/stags-blood) is a port of [stags](https://github.com/starkwm/stags), which tags the windows in a macOS Space so I can choose which ones to show. The rest are parked at the edge of the display.

Like skbd-blood, it has no C sources of its own. It saves where the parked windows came from, so they can be put back after a crash.

## sbar-blood

![sbar-blood banner: a winking red pixel-art bar next to the words SBAR BLOOD](/images/projects/blood-ports/sbar-blood-banner.png)

[sbar-blood](https://github.com/starkwm/sbar-blood) is a smaller version of [sbar](https://stark.software/sbar), my status bar for macOS. It reads the same configuration format, and reports an error for any setting it doesn't support yet.

Text, the date and time, the front app, groups, and popups work, along with themes and click actions. The AppKit code is still Objective-C.

## stark-blood

![stark-blood banner: a winking red pixel-art blob next to the words STARK BLOOD](/images/projects/blood-ports/stark-blood-banner.png)

[stark-blood](https://github.com/starkwm/stark-blood) isn't a port. It's the set of macOS libraries underneath skbd-blood, stags-blood, and sbar-blood, and other Blood programs can use it too.

It started with global hotkeys, key names, app changes, and timers. It now also covers windows, displays, Spaces, config files, and control sockets. It includes a fake Mac so tests don't need a real desktop.

## poppet-blood

[poppet-blood](https://github.com/poppet-bot/poppet-blood) is a minimal terminal agent modelled on [Poppet](/projects/poppet/). It works with OpenAI-compatible APIs, saves sessions in SQLite, and remembers facts between chats. It can run shell commands, but asks me before each one.

Blood's TLS code hasn't been audited, so be careful which API keys you give it.

## 4ad-blood

![4ad-blood banner: a laughing goblin wizard casting a trail of dice](/images/projects/blood-ports/4ad-blood-banner.jpg)

[4ad-blood](https://github.com/tombell/4ad-blood) is a port of [4ad.js](https://github.com/tombell/4ad.js), my library for parsing and rolling dice. It handles rolls like `2d20+2` and `2d6 + 1d8 - d4 + 3`, and can use a seeded generator for repeatable results.

## Trying them

You'll need Blood 0.0.20, or 0.0.19 for the Dragoon port. The language changes without backward compatibility, so other versions may not work. skbd-blood, stags-blood, sbar-blood, and stark-blood also need a Mac with Apple silicon.

To build skbd-blood:

```sh
git clone https://github.com/starkwm/skbd-blood.git
cd skbd-blood
make build
./skbd --config ~/.config/skbd/skbdrc
```

Stop the Swift version first if it's running, and give the new executable Accessibility permission.
