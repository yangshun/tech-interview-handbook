# Website

This website is built using Docusaurus 2, a modern static website generator. It is part of the repository's Vite+ monorepo setup.

### Installation

Vite+ manages installs through the repository's declared package manager. At the root of the repository, run `vp install` to install the monorepo dependencies.

```sh
$ vp install
```

### Local Development

Also at the root of the repository, run:

```sh
$ vp run dev
```

This command starts a local development server and opens up a browser window. Most changes made to JavaScript and Markdown files will be reflected instantly without having to restart the server.

### Build

From the repository root, run:

```sh
$ vp run --filter @tih/website build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Social previews

Give each guide and blog post its own `image` path in the Markdown front matter, such as `image: /social/resume.png`. The homepage card is the site-wide fallback.

To refresh the checked-in 1200 × 630 PNGs, build the website, then run the generator with Google Chrome installed.

```sh
vp run --filter @tih/website build
vp run --filter @tih/website social
```

The generator reads headings and image paths from the built pages. Edit the [Highlighter template](scripts/social-card.html) for changes across all cards. Open it directly in a browser to preview the Array example. Original illustrations live in [static/img](static/img).

Each run writes two sets of files.

- `static/social/` contains the PNGs to commit. The next website build includes them.
- `.social-assets/` contains an editable HTML and SVG for each card. Both include the font, text, and vector paths and work offline. This folder is ignored by Git. Copy a card elsewhere before experimenting because the generator overwrites these files.

### Deployment

```
$ cd apps/website
$ GIT_USER=<Your GitHub username> USE_SSH=1 vp run deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
