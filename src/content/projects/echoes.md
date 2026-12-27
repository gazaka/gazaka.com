---
name: Timekeeper Echoes
tagline: An incremental game about filling a blank bestiary. Started in a browser, now on Google Play.
status: live
stack: [Kotlin, Jetpack Compose, JavaScript, HTML/CSS]
order: 1
featured: true
accent: '#e8825f'
built: A story-driven incremental game across five regions. First as a web page, then again as a native Android app.
solved: Everything has to be affordable by the time you can reach it. Every new cost can quietly break that, so a script checks the whole game for dead ends.
learned: The design is harder than the code. Numbers going up is easy. Making someone care which number is not.
links:
  - label: Get it on Google Play
    url: https://play.google.com/store/apps/details?id=com.timekeeperechoes
  - label: Play the browser original
    url: https://echoes.gazaka.com
images:
  - src: ../../assets/projects/echoes-tome.png
    alt: The bestiary page in Echoes. Five restored sea creatures, including an iridescent crab and a glowing blue glider, sit in cards beside a long list of gathered resources.
    caption: The bestiary in the browser original, late in a save. Every one of these pages starts blank.
  - src: ../../assets/projects/echoes-start.png
    alt: 'The opening of the game, titled "Kemitrepee Echoes". One patch of ground can be searched, and the other three are locked.'
    caption: The first minute of the browser original. The title is not a typo. It sorts itself out as you play.
  - src: ../../assets/projects/echoes-tideclaw.png
    alt: The finished bestiary entry for the Tideclaw Crab, a portrait of a crab with a rainbow shell above three lines of field notes.
    caption: A finished entry. Tracks and shell first, then the animal.
---

I've lost a lot of hours to incremental games, so I built my own.
Numbers go up, systems unfold, and the design turns out to be much harder
than it looks. It's also where I've been learning game loops, balance, and the
discipline of shipping something playable instead of polishing forever.

## From a web page to the Play Store

Echoes began as a browser game, and that original is still up and playable.
The version to get now is the Android one, rebuilt as a native app and
published on Google Play under my developer name, gazakastudios. It plays
offline, with no ads, no in-app purchases and no account.

## The original, plain on purpose

There is no framework and no build step. It is JavaScript modules, HTML and
CSS, served as files. Your save stays in your own browser, and you can export
it if you want to keep it safe.

## The clock and the screen

An incremental game never stops ticking. Redraw the buttons on every tick and
sooner or later one gets replaced while somebody is pressing it. So the clock
may change a number on the page, but it is never allowed to rebuild the
controls. That rule exists because I broke it first.
