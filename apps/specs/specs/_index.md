---
title: Spec hub
description: Single source of truth for the Acme product spec — business rules that the API, web and mobile apps are built against.
order: 0
---

# Acme — spec hub

Acme is a swipe-style dating app: members build a profile, swipe through
suitable people nearby, and only people who both swiped right can message each
other.

➡️ **[Acme spec](/specs/go-fullstack/_index)** — start here. Product in one
paragraph, glossary, the seven business-logic principles expanded into numbered
rules, spec conventions, shared constants and the API module map.

The [spec map](/specs/go-fullstack/_index#spec-map) there lists every spec file with
its rule prefix and what it covers.

How to use it: a feature has a spec here **before** it is built. If the spec is
wrong, fix the spec in the same commit as the code. Product scope and decisions
live in `SUMMARY.md` at the repo root; tasks live in the repo, under
[Tasks](/specs/tasks/_index), with a board at [/tasks](/tasks).
