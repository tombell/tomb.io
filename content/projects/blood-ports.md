---
title: "Blood Ports"
description: "Experimental ports of Dragoon and skbd to Blood, a pre-alpha programming language."
weight: 37
params:
  kind: "Experiments"
  color: "#e8274b"
  category: "command-line"
  glyph: "🩸"
  status: "Experimental"
  stack: "Blood"
---

[Blood](https://blood-lang.org) is a memory-safe language with typed effects and no garbage collector. I've been porting some of my own tools to it.

These are experiments, and I don't publish releases of them. If you want to use the tools, get the normal versions of [Dragoon](/projects/dragoon/) and [skbd](/projects/skbd/).

## Dragoon

[Dragoon](/projects/dragoon/) is my directory jumper, written in Go. The [Blood port](https://github.com/tombell/dragoon/tree/main/blood) has the same commands and picker, and sits in the same repository as Rust and Zig ports.

With 10,000 directories in its history, the Blood port finds the first match in 3.53 ms, against 6.82 ms for Go. Filtering the open picker is about twice as fast too. Recording a visit is a mixed result, because syncing to disk takes most of the time. The [benchmarks](https://github.com/tombell/dragoon/blob/main/docs/benchmarks.md#blood-results) have the full numbers, measured on an Apple M5.

## skbd-blood

![skbd-blood banner in red and cream pixel art](/images/projects/blood-ports/skbd-blood-banner.png)

[skbd-blood](https://github.com/starkwm/skbd-blood) is a port of [skbd](/projects/skbd/), my keyboard shortcut daemon written in Swift. It reads the same config file, so I can swap one for the other, but only one can run at a time.

It has no C sources. The hotkeys, key names, and run loop come from stark-blood.

## stark-blood

![stark-blood banner: a winking red pixel-art blob next to the words STARK BLOOD](/images/projects/blood-ports/stark-blood-banner.png)

[stark-blood](https://github.com/starkwm/stark-blood) isn't a port. It's the macOS library underneath skbd-blood, and other Blood programs can use it too. It covers global hotkeys, key names, app changes, and timers, and includes a fake Mac so tests don't need a real desktop.

## Trying them

You'll need Blood 0.0.19. The language changes without backward compatibility, so other versions may not work. skbd-blood and stark-blood also need a Mac with Apple silicon.

To build skbd-blood:

```sh
git clone https://github.com/starkwm/skbd-blood.git
cd skbd-blood
make build
./skbd --config ~/.config/skbd/skbdrc
```

Stop the Swift version first if it's running, and give the new executable Accessibility permission.
