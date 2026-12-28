# blaze-motion

Animation values as objects you spread onto your own markup, with every number in one file you own. A provider, a preset catalogue and the 97 HTML
motion elements, distributed by shadcn-registry copy-paste — there is no npm package. Every
tunable number lives in `src/lib/motion/config.ts` and belongs to whoever installs it.

**Requires React 19.** The provider uses two React 19-only constructs — context-as-provider
and `ref` as a plain prop — and breaks on React 18.

```bash
npx shadcn@latest add https://motion.asmitsah.com.np/r/motion.json
```

## Setup

`NEXT_PUBLIC_SITE_URL` is **required** — it is the single source for the site origin. Canonical
URLs, `og:url`, the sitemap, the install command rendered on every docs page and the `homepage`
baked into `public/r/*.json` all derive from it. Nothing falls back to a placeholder domain, so a
build without it fails loudly rather than publishing another origin's URLs.

```bash
pnpm install
cp .env.example .env.local   # carries the real value: https://motion.asmitsah.com.np
pnpm dev
```

For a deploy, set `NEXT_PUBLIC_SITE_URL` in the platform's environment instead of committing a
file. `.env.local` overrides `.env`; a real environment variable overrides both.

## Scripts

| Script                | What it does                                                                     |
| --------------------- | -------------------------------------------------------------------------------- |
| `pnpm dev`            | Next dev server.                                                                 |
| `pnpm build`          | `registry:check`, then `next build`. The build fails if `public/r` is stale.     |
| `pnpm start`          | Serve the production build.                                                      |
| `pnpm lint`           | Biome check.                                                                     |
| `pnpm format`         | Biome format, writing in place.                                                  |
| `pnpm registry:build` | Regenerate `scripts/registry.json` and `public/r/*.json` from the engine source. |
| `pnpm registry:check` | Read-only: fails if either artefact disagrees with the engine source.            |

Run `pnpm registry:build` and commit the result after any edit under `src/lib/motion/` or to
`src/components/ui/motion-ui.ts`. Skipping it cannot ship: `pnpm build` runs the check first, so a
stale registry — the code we hand people not matching the code we document — fails the build.
