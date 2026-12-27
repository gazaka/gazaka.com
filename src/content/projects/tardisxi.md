---
name: TardisXI
tagline: A private Final Fantasy XI server, run as a long-form lesson in how things actually work.
status: live
stack: [Lua, MariaDB, C++, Next.js, Linux, Docker]
order: 2
featured: true
accent: '#a7a0f5'
built: A Final Fantasy XI server with its own progression on top of the original game, and the website that goes with it.
solved: An auction house needs a crowd. On a small server the shelves are empty, so automated traders craft, gather, buy and sell, and prices follow supply.
learned: Most of the job is reading code somebody else wrote and working out what they meant.
links:
  - label: Visit TardisXI
    url: https://tardisxi.gazaka.com
  - label: How the custom systems work
    url: https://tardisxi.gazaka.com/custom
  - label: LandSandBoat, the server it is built on
    url: https://github.com/LandSandBoat/server
images:
  - src: ../../assets/projects/tardisxi-home.png
    alt: 'TardisXI home page. The headline reads "Reach 75. Then begin again." beside a large circular clock showing the in-game time, weekday and moon phase.'
    caption: The front page. The dial tells the time in Vana'diel, not here.
  - src: ../../assets/projects/tardisxi-custom.png
    alt: The custom systems page, open at Ascension, with a list of fourteen topics down the left-hand side.
    caption: Every custom system gets a plain explanation.
  - src: ../../assets/projects/tardisxi-settings.png
    alt: Tables of server settings covering world, rates, combat and movement.
    caption: The server's settings, published on the site so nobody has to ask.
---

A fan-made FFXI server that I host and maintain. I run it to learn: Lua
scripting, a genuinely large database, old C++ game code, and a Linux box that
has to be up whenever somebody fancies logging in. It is a small server, and I
still treat it like production. It breaks, I fix it, it breaks differently. It has taught me more about databases,
backups and debugging other people's code than any course would have.

## Standing on LandSandBoat

The core of the server is [LandSandBoat](https://github.com/LandSandBoat/server),
an open-source project that recreates the game's server side. That work is
theirs. Mine is what sits on top, and keeping it all running.

## Making level 75 the middle

The level cap is 75, which is normally where a job stops growing. Here you can
take it back to level 1 and earn a permanent rank on one of four paths. Do it
enough and you start borrowing traits and abilities from other jobs.

Around that sit two token economies, item augments you choose yourself,
crafting that levels your character, and a tracker for the game's notorious
monsters. All of it is explained on the site.
