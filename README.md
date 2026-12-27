# gazaka.com

The front door for Gareth Southern: projects, a workshop for smaller things, a
living CV and a public notebook.

Built with [Astro](https://astro.build) into static HTML and CSS, served by
unprivileged nginx in a read-only container.

Everything you add is a markdown file. Commit it, push to `main`, and it is
live in about two minutes. **This repo and the site are public**, so keep host
names, ports, paths and credentials out of both.

## The quick way

```bash
npm run new workshop "My Thing"          # a workshop item
npm run new workshop "My Game" -- --toy  # one you can play on the page
npm run new project "My Project"
npm run new post "My post title"
```

Each makes a starter file, hidden or in draft, and tells you where it is. Fill
it in, remove the `hidden` or `draft` line, commit and push. Even hidden files
are readable in this public repo, so don't start one for a secret.

The details of each are below.

## Add a notebook post

`src/content/blog/my-post.md` becomes `/blog/my-post`.

```markdown
---
title: My post title
date: 2026-08-01
summary: One line shown in the post list. Optional.
tags: [homelab, books]   # optional
updated: 2026-08-09      # optional
draft: true              # optional, keeps it unpublished
---

Write whatever is rattling around your head.
```

## Add a project

`src/content/projects/my-project.md` becomes `/projects/my-project` and appears
in the gallery. Put screenshots in `src/assets/projects/`, PNG, up to 1600px
wide. The build makes the smaller and modern-format versions.

```markdown
---
name: My Project
tagline: One line under the title.
status: in progress      # live | in progress | paused | archived
stack: [Lua, MySQL]
order: 6                 # position in the gallery, lowest first
featured: false          # true also shows it on the homepage
hidden: false            # true keeps it off the site
accent: '#8cc49a'        # its own colour, light enough to read on near-black
built: One sentence on what it is.
solved: One sentence on what was hard.
learned: One sentence on what stuck.
links:
  - label: Visit it      # the first link becomes the button
    url: https://example.com
images:                  # the first image is the cover
  - src: ../../assets/projects/my-project.png
    alt: What the picture shows, for someone who can't see it.
    caption: Optional line under the picture.
---

The longer story. Use `## headings` if it grows into a case study.
```

Only `name`, `tagline`, `status` and `stack` are required. With no images the
name is set large instead. `diagram: media-flow` or `diagram: playbook` uses a
drawing from `src/components/ProjectVisual.astro`.

## Add something to the workshop

`src/content/workshop/my-thing.md` becomes `/workshop/my-thing`.

```markdown
---
name: My Thing
tagline: One line for the tag.
kind: experiment         # toy | prototype | experiment | tool
status: tinkering        # playable | tinkering | shelved
date: 2026-08-01
stack: [JavaScript]      # optional
links: []                # optional, same shape as projects
toy: MyToy               # optional, see below
hidden: false
---

What it is and why it exists.
```

### Add a game that is one HTML file

Put it in `public/play/my-game.html` and a screenshot in `src/assets/workshop/`,
then add this to its markdown:

```yaml
play:
  src: /play/my-game.html
  poster: ../../assets/workshop/my-game.png
  alt: What the screenshot shows.
pinned: true               # optional, keeps it at the front
```

It has to be self-contained: files in `/play/` cannot load anything else.
Anything there can be downloaded by anyone, and stays in this repo's history.

### Make a small toy

1. Create `src/components/toys/MyToy.astro` with the markup and styles.
2. Put the script beside it in `my-toy.js` and load it as a separate file:

   ```astro
   ---
   import script from './my-toy.js?url&no-inline';
   ---
   <div data-my-toy>...</div>
   <script is:inline type="module" src={script}></script>
   ```

3. Set `toy: MyToy` in the markdown.

`BreakerBox.astro` is a working example. No inline handlers, make it work from
the keyboard, respect reduced motion, and wrap any `localStorage` in `try`. The
file is served as written, so use plain JavaScript.

## Edit everything else

- Homepage: `src/pages/index.astro` and `src/components/home/`
- CV: `src/data/cv.ts`, and `docs/cv.html`, which prints to
  `public/Gareth-Southern-CV.pdf`
- Name, email, social links: `src/data/site.ts`
- Colours, type and spacing: `src/styles/global.css`

## Local development

```bash
npm install
npm run dev        # prints the local address
npm run build      # output in dist/
npm run preview    # serve the build
```

## How deployment works

```
git push → GitHub Actions builds the container → GitHub's container registry
         → the server notices within about 2 minutes → pulls and restarts
```

First-time setup: copy `deploy/docker-compose.yml` to the server and run
`docker compose up -d`. The image is public, so there is no registry login.
Then point the tunnel at the container. Tunnel config never goes in this repo.

To roll back, `git revert` the bad commit and push.

## Security posture

- Static files only: no runtime, no database, no login.
- nginx runs unprivileged in a read-only container with every capability
  dropped and `no-new-privileges` set.
- The container is not reachable directly from the network. TLS terminates in
  front of it.
- Security headers on every page. Fingerprinted assets are cached for good,
  HTML is always revalidated.
- No third-party requests. Fonts are self-hosted and there are no analytics.
