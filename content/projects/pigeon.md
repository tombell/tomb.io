---
title: "Pigeon"
description: "Self-hostable dead-man's-switch monitoring for backups and cron jobs, on Cloudflare."
weight: 17
params:
  tagline: "Get alerts when backups or cron jobs stop running."
  category: "self-hosted"
  glyph: "✉"
  status: "Active"
  stack: "TypeScript, Effect, Cloudflare"
  source: "https://github.com/tombell/pigeon"
---

![Pigeon logo: a cartoon pigeon carrying an envelope next to the word PIGEON on split-flap tiles](/images/projects/pigeon/logo.png)

Pigeon keeps an eye on my backups and cron jobs. Each job pings Pigeon when it runs, and if a job stops checking in, Pigeon sends me an alert.

You create a check with the schedule you expect, either a period like "every day" or a cron expression, plus a grace period. Your script hits the check's ping URL when it succeeds or fails. Alerts go out by email or webhook, so they can land in Discord, Slack, or ntfy.

It all runs on Cloudflare's free tier, using a Worker, D1, Cron Triggers, and email. Alchemy sets up the Cloudflare side from TypeScript.

The dashboard sits behind Cloudflare Access or a shared password. The ping URLs don't need a login. They're secured by unlisted keys instead, so scripts can call them with a plain `curl`.
