import { spawnSync } from "node:child_process";
import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { registryItemSchema, registrySchema } from "shadcn/schema";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cli = createRequire(import.meta.url).resolve("shadcn");
const biome = path.join(root, "node_modules/@biomejs/biome/bin/biome");
const registryFile = "scripts/registry.json";
const outDir = path.join(root, "public", "r");
const engineDir = "src/lib/motion";

// `owner` is the whole update story: "theirs" files are written once and are structurally
// absent from the motion-engine item, so no --overwrite can ever reach them.
const engine = [
  {
    source: `${engineDir}/index.ts`,
    target: "@lib/motion/index.ts",
    type: "registry:lib",
    owner: "ours",
  },
  {
    source: `${engineDir}/config.ts`,
    target: "@lib/motion/config.ts",
    type: "registry:lib",
    owner: "theirs",
  },
  {
    source: `${engineDir}/presets.ts`,
    target: "@lib/motion/presets.ts",
    type: "registry:lib",
    owner: "ours",
  },
  {
    source: `${engineDir}/elements.ts`,
    target: "@lib/motion/elements.ts",
    type: "registry:lib",
    owner: "ours",
  },
  {
    source: `${engineDir}/provider.tsx`,
    target: "@lib/motion/provider.tsx",
    type: "registry:lib",
    owner: "ours",
  },
  {
    source: "src/components/ui/motion-ui.ts",
    target: "@ui/motion-ui.ts",
    type: "registry:ui",
    owner: "theirs",
  },
];

const failures = [];

function require_(condition, message) {
  if (!condition) failures.push(message);
}

// Emitted JSON goes through the repo formatter so a generated file is not a permanent
// biome failure, and so --check compares against a stable shape.
function formatted(name, value) {
  const raw = `${JSON.stringify(value, null, 2)}\n`;
  const run = spawnSync(
    process.execPath,
    [biome, "format", `--stdin-file-path=${name}`],
    {
      input: raw,
      encoding: "utf8",
    },
  );
  require_(run.status === 0, `biome could not format ${name}: ${run.stderr}`);
  return run.status === 0 ? run.stdout : raw;
}

function toFiles(entries) {
  return entries.map((entry) => ({
    path: entry.source,
    type: entry.type,
    target: entry.target,
  }));
}

// Same env var src/lib/seo.ts reads, so the homepage baked into public/r cannot disagree
// with the install command the docs render.
function siteOrigin() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) {
    console.error(
      "  x NEXT_PUBLIC_SITE_URL is not set. Run `cp .env.example .env.local` (or set the variable in your deploy environment) and run this again.",
    );
    process.exit(1);
  }
  return new URL(configured).origin;
}

async function motionDependency() {
  const pkg = JSON.parse(
    await readFile(path.join(root, "package.json"), "utf8"),
  );
  const range = pkg.dependencies?.motion;
  require_(
    typeof range === "string",
    "package.json declares no `motion` dependency to pin the item to.",
  );
  return `motion@${range}`;
}

async function assertEngineIsFullyClaimed() {
  const onDisk = await readdir(path.join(root, engineDir));
  const claimed = new Set(engine.map((entry) => entry.source));
  for (const name of onDisk) {
    require_(
      claimed.has(`${engineDir}/${name}`),
      `${engineDir}/${name} exists on disk but no registry item ships it — add it to \`engine\` with an owner.`,
    );
  }
  for (const entry of engine) {
    const exists = await readFile(path.join(root, entry.source), "utf8").then(
      () => true,
      () => false,
    );
    require_(
      exists,
      `${entry.source} is listed in \`engine\` but is not on disk.`,
    );
  }
}

// Named, not derived from `owner` — mislabelling a file as ours is exactly the mistake
// this has to catch, so it cannot read the label it is checking.
function assertUpdateItemProtectsConsumerFiles(update) {
  require_(
    Boolean(update),
    "The motion-engine item is missing — there is no update path.",
  );
  if (!update) return;

  for (const file of update.files ?? []) {
    const landing = path.basename(file.target ?? file.path);
    require_(
      landing !== "config.ts",
      "motion-engine ships config.ts — reinstalling it would overwrite every value the consumer tuned.",
    );
    require_(
      landing !== "motion-ui.ts",
      "motion-engine ships motion-ui.ts — reinstalling it would overwrite the consumer's createMotion wiring.",
    );
  }
  require_(
    (update.files ?? []).some(
      (file) => path.basename(file.path) === "presets.ts",
    ),
    "motion-engine does not ship presets.ts, so re-running it delivers no new presets.",
  );
}

async function assertContentMatchesDisk(item) {
  for (const file of item.files ?? []) {
    const disk = await readFile(path.join(root, file.path), "utf8");
    require_(
      file.content === disk,
      `${item.name}: inlined content for ${file.path} does not match the file on disk.`,
    );
  }
}

async function build() {
  const check = process.argv.includes("--check");
  const dependency = await motionDependency();
  await assertEngineIsFullyClaimed();

  const items = [
    {
      name: "motion",
      type: "registry:lib",
      title: "Motion engine",
      description:
        "A motion.dev provider, preset catalogue and the 97 HTML motion elements. Requires React 19. Every tunable number lives in one file you own.",
      dependencies: [dependency],
      files: toFiles(engine),
      docs: [
        "Requires React 19 — the provider uses React 19-only APIs (context-as-provider,",
        "ref as a plain prop) and breaks on React 18.",
        "",
        "Wrap your app once, in the root layout:",
        '  import { MotionProvider } from "@/lib/motion";',
        "  <MotionProvider>{children}</MotionProvider>",
        "",
        "Then spread a preset onto an element your markup already has:",
        '  import { Section, fadeUp } from "@/lib/motion";',
        "  <Section {...fadeUp}>...</Section>",
        "",
        "Every tunable number lives in lib/motion/config.ts and is yours. To pull new presets later,",
        "re-run the same command against /r/motion-engine.json with --overwrite: it ships every file",
        "except your config, so your values survive the update.",
      ].join("\n"),
    },
    {
      name: "motion-engine",
      type: "registry:lib",
      title: "Motion engine update",
      description:
        "Every engine file except the ones you own. Re-run with --overwrite to take new presets without losing your config.",
      dependencies: [dependency],
      files: toFiles(engine.filter((entry) => entry.owner === "ours")),
    },
  ];

  const registry = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "blaze-motion",
    homepage: siteOrigin(),
    items,
  };
  registrySchema.parse(registry);

  const manifest = formatted("registry.json", registry);

  // The CLI needs the manifest on disk. Under --check it goes to the temp dir instead of
  // scripts/registry.json, so a check never dirties the working tree it is judging.
  const work = await mkdtemp(path.join(tmpdir(), "blaze-motion-registry-"));
  const stage = path.join(work, "out");
  await mkdir(stage, { recursive: true });
  const manifestPath = check
    ? path.join(work, "registry.json")
    : path.join(root, registryFile);
  await writeFile(manifestPath, manifest, "utf8");

  const result = spawnSync(
    process.execPath,
    [cli, "build", manifestPath, "--output", stage, "--cwd", root],
    {
      cwd: root,
      stdio: "inherit",
    },
  );
  require_(result.status === 0, `shadcn build exited with ${result.status}.`);

  const built = new Map();
  for (const name of await readdir(stage)) {
    const parsed = JSON.parse(await readFile(path.join(stage, name), "utf8"));
    if (name !== "registry.json") {
      registryItemSchema.parse(parsed);
      await assertContentMatchesDisk(parsed);
      if (parsed.name === "motion-engine")
        assertUpdateItemProtectsConsumerFiles(parsed);
    }
    built.set(name, formatted(name, parsed));
  }
  await rm(work, { recursive: true, force: true });

  require_(built.has("motion.json"), "shadcn build produced no motion.json.");
  require_(
    built.has("motion-engine.json"),
    "shadcn build produced no motion-engine.json.",
  );

  if (failures.length) {
    for (const failure of failures) console.error(`  x ${failure}`);
    process.exit(1);
  }

  const artefacts = [...built].map(([name, content]) => [
    path.join(outDir, name),
    content,
    `public/r/${name}`,
  ]);

  if (check) {
    artefacts.push([path.join(root, registryFile), manifest, registryFile]);
    const drifted = [];
    for (const [file, content, label] of artefacts) {
      const current = await readFile(file, "utf8").catch(() => null);
      if (current !== content) drifted.push(label);
    }
    if (drifted.length) {
      console.error(
        `Registry artefacts are stale: ${drifted.join(", ")}. Run pnpm registry:build`,
      );
      process.exit(1);
    }
    console.log("public/r matches the engine source.");
    return;
  }

  for (const [file, content] of artefacts)
    await writeFile(file, content, "utf8");
  console.log(`Wrote ${[...built.keys()].join(", ")} to public/r`);
}

await build();
