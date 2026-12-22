---
title: "Dragoon"
description: "A directory jumper for Fish, Bash, and Zsh, with a built-in interactive picker."
weight: 35
params:
  kind: "Directories"
  color: "#7f8cf2"
  category: "command-line"
  glyph: "↷"
  status: "Active"
  stack: "Go"
  source: "https://github.com/tombell/dragoon"
---

![Dragoon logo: a cartoon knight in a blue dragon helmet leaping with a lance, next to the word DRAGOON and an arrow jumping between two folders](/images/projects/dragoon/logo.jpg)

Dragoon jumps to directories I've already visited. It learns from `cd`, then ranks matches by how often and how recently I've been there.

Type `d` and part of a path to go to the best match:

```sh
d api        # best match for "api"
d work api   # "work", then "api"
di           # open the picker
d -          # go back
```

The picker is built in, so it's a single Go binary that doesn't need fzf or zoxide. You can also open it from a search by pressing Space and then Tab.

If you're coming from zoxide, Dragoon can import your history. It sets up `z` and `zi` as well as `d` and `di`, unless something else is already using them.

The name comes from the Dragoon job in Final Fantasy and its Jump ability.

It runs on macOS and Linux, and you can install it with Homebrew:

```sh
brew install tombell/formulae/dragoon
```

Then add it to your shell. For Fish, put this in `config.fish`:

```fish
dragoon init fish | source
```

The [README](https://github.com/tombell/dragoon#set-up-your-shell) covers Bash, Zsh, and the rest of the commands.
