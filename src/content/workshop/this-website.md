---
name: This website
tagline: The front door, and a standing excuse to tinker.
kind: experiment
status: tinkering
date: 2026-07-16
stack: [Astro, Markdown, nginx, Docker]
links:
  - label: Read the source
    url: https://github.com/gazaka/gazaka.com
---

For years this domain served a 404. Now it serves plain HTML and CSS, built
with Astro from a folder of markdown files.

Publishing is a git push. A container gets built, the server notices, and the
new version is live in a couple of minutes. I don't log in to anything.

There is no database, no login, no analytics and no newsletter. Fonts are
hosted here and nothing loads from anywhere else. The page that
runs the breaker box is the only one that needs JavaScript.
