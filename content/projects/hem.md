---
title: "Hem"
description: "An iOS app and self-hosted server for keeping your own copy of your Apple Health data, and letting AI agents query it."
weight: 16
params:
  kind: "Health data"
  color: "#ff9fbd"
  category: "self-hosted"
  glyph: "♥"
  status: "Active"
  stack: "Swift, TypeScript, Effect, SQLite"
  source: "https://github.com/tombell/hem"
---

![Hem logo: a waving cartoon red blood cell next to the word HEM, with a heartbeat line running from a phone to a chart](/images/projects/hem/logo.jpg)

Hem copies my Apple Health data to a server I run, so I can query it outside the Health app.

It comes in two parts. The iOS app reads from HealthKit and sends daily metrics, individual samples, sleep, and workouts. The server stores them in a SQLite database and has an HTTP API for getting them back out.

You can export a range of dates, or everything since the last successful export. Exports can run from Apple Shortcuts too. If the server can't be reached, the app keeps the export and tries again later.

## Asking about the data

The server includes a read-only MCP server, so an AI agent can answer questions about sleep, workouts, or anything else you've exported. It has its own token, and agents can't import or change anything through it.

It also tells agents how to read the data. A missing day is a gap, not a zero, and iPhone and Apple Watch readings shouldn't be counted twice.

## Running it

The server runs on Node.js, or in a container with Docker or Apple's `container` tool. Keep it on a private network or behind a reverse proxy with HTTPS, because this is your health data.

The app isn't on the App Store, so you'll need to build it with Xcode. The READMEs cover the [server](https://github.com/tombell/hem/blob/main/web/README.md) and the [app](https://github.com/tombell/hem/blob/main/app/README.md).
