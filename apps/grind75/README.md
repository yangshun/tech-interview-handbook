# Grind 75

[Grind 75](https://www.techinterviewhandbook.org/grind75/) is a Next.js app that is exported as a static site.

It has its own Cloudflare Pages project. The website's [`functions/grind75`](../website/functions/grind75) proxies `/grind75` to it, so the app is built with `/grind75` as its base path.

### Local development

From the root of the repository, run `vp install`, then:

```sh
$ vp run dev:grind75
```

Open http://localhost:3000/grind75.

### Build

```sh
$ vp run --filter @tih/grind75 build
```

This exports the site into `out`. The `cloudflare` script does the same, then moves the files into `dist/grind75`, which is the layout Cloudflare Pages needs.

### Deployment

The Cloudflare Pages project needs these build settings:

| Setting                | Value                 |
| ---------------------- | --------------------- |
| Root directory         | `apps/grind75`        |
| Build command          | `pnpm run cloudflare` |
| Build output directory | `dist`                |
