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
import {
  canHaveModifiers,
  getLeadingCommentRanges,
  isArrayLiteralExpression,
  isAsExpression,
  isExportDeclaration,
  isIdentifier,
  isImportDeclaration,
  isNamedExports,
  isNamedImports,
  isNoSubstitutionTemplateLiteral,
  isObjectLiteralExpression,
  isPropertyAccessExpression,
  isStringLiteral,
  isTemplateExpression,
  isVariableDeclaration,
  isVariableStatement,
  SyntaxKind,
} from "typescript/ast";
import { API, ScriptKind } from "typescript/sync";

let tsApi = null;

function withSourceFile(fileName, source, scriptKind, fn) {
  if (!tsApi) tsApi = new API();
  const retained = tsApi.createSourceFile(fileName, source, { scriptKind });
  try {
    return fn(retained.sourceFile);
  } finally {
    retained.dispose();
  }
}

function closeTsApi() {
  if (!tsApi) return;
  tsApi.close();
  tsApi = null;
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cli = createRequire(import.meta.url).resolve("shadcn");
const biome = path.join(root, "node_modules/@biomejs/biome/bin/biome");
const registryFile = "scripts/registry.json";
const outDir = path.join(root, "public", "r");
const engineDir = "src/lib/motion";
const presetDir = `${engineDir}/presets`;
const docsFile = "src/lib/registry.ts";
const configFile = `${engineDir}/config.ts`;
const studioFile = "src/components/tools/config-studio.tsx";
const emitOrderName = "CONFIG_EMIT_ORDER";
const releasedFile = "scripts/released-config.json";
const migrationFile = "config-migration.json";

// `owner` is the whole update story: "theirs" files are written once and are structurally
// absent from the motion-engine item, so no --overwrite can ever reach them.
const base = [
  {
    source: `${engineDir}/index.ts`,
    target: "@lib/motion/index.ts",
    type: "registry:lib",
    owner: "ours",
  },
  {
    source: configFile,
    target: "@lib/motion/config.ts",
    type: "registry:lib",
    owner: "theirs",
  },
  {
    source: `${engineDir}/preset-core.ts`,
    target: "@lib/motion/preset-core.ts",
    type: "registry:lib",
    owner: "ours",
  },
  {
    source: `${engineDir}/element-names.ts`,
    target: "@lib/motion/element-names.ts",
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

function presetFile(module) {
  return {
    source: `${presetDir}/${module}.ts`,
    target: `@lib/motion/presets/${module}.ts`,
    type: "registry:lib",
    owner: "ours",
  };
}

// One item per docs page, one file per export: stagger reads as a single preset but ships the
// parent and the child, because installing either alone animates nothing.
// `horizontal: true` marks a preset that translates its element on the X axis. Those can widen
// the document before they animate in, so their registry docs carry the one-line root-clip guard.
const catalog = [
  { name: "fade-up", title: "fadeUp", modules: ["fade-up"] },
  { name: "fade-down", title: "fadeDown", modules: ["fade-down"] },
  {
    name: "fade-left",
    title: "fadeLeft",
    modules: ["fade-left"],
    horizontal: true,
  },
  {
    name: "fade-right",
    title: "fadeRight",
    modules: ["fade-right"],
    horizontal: true,
  },
  { name: "slide-up", title: "slideUp", modules: ["slide-up"] },
  { name: "slide-down", title: "slideDown", modules: ["slide-down"] },
  {
    name: "slide-left",
    title: "slideLeft",
    modules: ["slide-left"],
    horizontal: true,
  },
  {
    name: "slide-right",
    title: "slideRight",
    modules: ["slide-right"],
    horizontal: true,
  },
  { name: "zoom-in", title: "zoomIn", modules: ["zoom-in"] },
  { name: "zoom-out", title: "zoomOut", modules: ["zoom-out"] },
  {
    name: "stagger",
    title: "stagger",
    modules: ["stagger-parent", "stagger-child"],
  },
  { name: "blur-in", title: "blurIn", modules: ["blur-in"] },
  { name: "pulse-glow", title: "pulseGlow", modules: ["pulse-glow"] },
  { name: "tilt-hover", title: "tiltHover", modules: ["tilt-hover"] },
];

const presetItems = new Set(catalog.map((item) => item.name));
const presets = catalog.flatMap((item) => item.modules).map(presetFile);
const engine = [...base, ...presets];

const camel = (module) => module.replace(/-(.)/g, (_, ch) => ch.toUpperCase());

// A horizontal reveal translates the element on X before whileInView settles it at x:0. Even
// below the fold that painted offset widens the document and adds a horizontal scrollbar on
// narrow viewports. There is no SSR-safe way to make a static preset's `initial.x` breakpoint-
// aware, so the correct, app-owned guard is one line in the consuming app's global stylesheet.
// `clip`, never `hidden` — `hidden` creates a scroll container and breaks `position: sticky`.
const HORIZONTAL_GUARD = [
  "Horizontal reveal: this preset translates the element on the X axis before it animates in, which",
  "can widen the document and add a horizontal scrollbar on narrow viewports. Add this once to your",
  "global stylesheet so the page never scrolls sideways:",
  "",
  "  html { overflow-x: clip; }",
  "",
  "Use clip, never hidden — hidden creates a scroll container and breaks position: sticky.",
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
    [
      biome,
      "format",
      "--vcs-enabled=false",
      "--vcs-use-ignore-file=false",
      `--stdin-file-path=${name}`,
    ],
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
  // Recursive since the presets moved into a subfolder — a flat readdir would report the
  // folder itself as one unclaimed name and never look at the files inside it.
  const onDisk = await readdir(path.join(root, engineDir), {
    recursive: true,
    withFileTypes: true,
  });
  const claimed = new Set(engine.map((entry) => entry.source));
  for (const entry of onDisk) {
    if (!entry.isFile()) continue;
    const source = path
      .relative(root, path.join(entry.parentPath, entry.name))
      .split(path.sep)
      .join("/");
    require_(
      claimed.has(source),
      `${source} exists on disk but no registry item ships it — add it to \`base\` or \`catalog\`.`,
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

// Statement text carries its own attached comment, so a pasted migration line arrives with the
// reason it exists. A blank line detaches the comment — that is the file header, not a token's.
function configStatements(source) {
  return withSourceFile(configFile, source, ScriptKind.TS, (file) =>
    file.statements.map((node) => {
      let start = node.getStart(file);
      const comments =
        getLeadingCommentRanges(source, node.getFullStart()) ?? [];
      for (let index = comments.length - 1; index >= 0; index--) {
        const range = comments[index];
        if (source.slice(range.end, start).split("\n").length > 2) break;
        start = range.pos;
      }
      const exported =
        canHaveModifiers(node) &&
        (node.getModifiers() ?? []).some(
          (modifier) => modifier.kind === SyntaxKind.ExportKeyword,
        );
      const names =
        exported && isVariableStatement(node)
          ? node.declarationList.declarations.map((declaration) =>
              declaration.name.getText(file),
            )
          : [];
      return { names, text: source.slice(start, node.getEnd()) };
    }),
  );
}

// A name-level diff cannot see `press` arrive inside the already-released `duration` object, so
// every object token is compared property by property as well.
function objectMembers(text, name) {
  return withSourceFile(configFile, text, ScriptKind.TS, (file) => {
    for (const node of file.statements) {
      if (!isVariableStatement(node)) continue;
      for (const declaration of node.declarationList.declarations) {
        if (declaration.name.getText(file) !== name) continue;
        let initialiser = declaration.initializer;
        while (initialiser && isAsExpression(initialiser))
          initialiser = initialiser.expression;
        if (!initialiser || !isObjectLiteralExpression(initialiser))
          return null;
        return initialiser.properties
          .filter((property) => Boolean(property.name))
          .map((property) => ({
            key:
              isIdentifier(property.name) || isStringLiteral(property.name)
                ? property.name.text
                : property.name.getText(file),
            text: text.slice(property.getStart(file), property.getEnd()),
          }));
      }
    }
    return null;
  });
}

// The imported NAME is only half the dependency: `duration.press` is what a preset actually
// reads, and the name is already released while the member is not.
function configUsage(source, fileName) {
  const scriptKind = fileName.endsWith(".tsx") ? ScriptKind.TSX : ScriptKind.TS;
  return withSourceFile(fileName, source, scriptKind, (file) => {
    const imported = new Map();
    for (const node of file.statements) {
      const isImport = isImportDeclaration(node);
      if (!isImport && !isExportDeclaration(node)) continue;
      const specifier = node.moduleSpecifier;
      if (!specifier || !isStringLiteral(specifier)) continue;
      if (specifier.text !== "./config" && specifier.text !== "../config")
        continue;
      const clause = isImport
        ? node.importClause?.namedBindings
        : node.exportClause;
      if (!clause || (!isNamedImports(clause) && !isNamedExports(clause)))
        continue;
      for (const element of clause.elements)
        imported.set(
          element.name.text,
          (element.propertyName ?? element.name).text,
        );
    }

    const members = new Map();
    const visit = (node) => {
      if (
        isPropertyAccessExpression(node) &&
        isIdentifier(node.expression) &&
        imported.has(node.expression.text)
      ) {
        const token = imported.get(node.expression.text);
        if (!members.has(token)) members.set(token, new Set());
        members.get(token).add(node.name.text);
      }
      node.forEachChild(visit);
    };
    file.forEachChild(visit);

    return { names: new Set(imported.values()), members };
  });
}

// config.ts is the one file an update never ships, so a token added here cannot ride the update
// in — it has to reach an existing install as a diff the consumer pastes.
async function collectConfigAdditions() {
  const source = await readFile(path.join(root, configFile), "utf8");
  const statements = configStatements(source);
  const current = new Map();
  for (const statement of statements)
    for (const name of statement.names) current.set(name, statement.text);

  const released = JSON.parse(
    await readFile(path.join(root, releasedFile), "utf8").catch(() => "null"),
  );
  const usable =
    Boolean(released) &&
    Boolean(released.tokens) &&
    Array.isArray(released.preamble);
  require_(
    usable,
    `${releasedFile} is missing or malformed — run \`pnpm registry:release\` to record the config as shipped.`,
  );
  if (!usable) return [];

  for (const name of Object.keys(released.tokens))
    require_(
      current.has(name),
      `${releasedFile} records \`${name}\` but ${configFile} no longer exports it — every existing install imports it from the one file an update cannot replace.`,
    );

  const additions = [];
  const migratedTokens = new Set();
  const migratedMembers = new Set();

  for (const statement of statements) {
    if (!statement.names.length) {
      if (!released.preamble.includes(statement.text))
        additions.push({
          kind: "preamble",
          token: null,
          members: null,
          instruction: "Add this above the exports, at the top of the file:",
          source: statement.text,
        });
      continue;
    }

    if (statement.names.some((name) => !(name in released.tokens))) {
      for (const name of statement.names) migratedTokens.add(name);
      additions.push({
        kind: "token",
        token: statement.names.join(", "),
        members: null,
        instruction: "Add this export:",
        source: statement.text,
      });
      continue;
    }

    for (const name of statement.names) {
      const now = objectMembers(statement.text, name);
      const before = objectMembers(released.tokens[name], name);
      if (!now || !before) continue;
      const known = new Set(before.map((property) => property.key));
      const added = now.filter((property) => !known.has(property.key));
      if (!added.length) continue;
      for (const property of added)
        migratedMembers.add(`${name}.${property.key}`);
      additions.push({
        kind: "member",
        token: name,
        members: added.map((property) => property.key),
        instruction: `Add these properties inside the existing \`${name}\` object, keeping the values you already tuned:`,
        source: added.map((property) => `  ${property.text},`).join("\n"),
      });
    }
  }

  const releasedMembers = new Map();
  for (const [name, text] of Object.entries(released.tokens)) {
    const parsed = objectMembers(text, name);
    if (parsed) releasedMembers.set(name, new Set(parsed.map((p) => p.key)));
  }

  for (const entry of engine) {
    if (entry.source === configFile) continue;
    const { names, members } = configUsage(
      await readFile(path.join(root, entry.source), "utf8"),
      entry.source,
    );
    for (const name of names)
      require_(
        current.has(name) || name in released.tokens,
        `${entry.source} imports \`${name}\` from config, but neither ${configFile} nor ${releasedFile} declares it.`,
      );
    for (const [name, keys] of members) {
      if (migratedTokens.has(name)) continue;
      const known = releasedMembers.get(name);
      if (!known) continue;
      for (const key of keys)
        require_(
          known.has(key) || migratedMembers.has(`${name}.${key}`),
          `${entry.source} reads \`${name}.${key}\`, which ${releasedFile} does not record and ${migrationFile} does not list — an existing install taking this update would land a preset reading a key its own ${configFile} has never had.`,
        );
    }
  }

  return additions;
}

async function writeReleasedConfig() {
  const source = await readFile(path.join(root, configFile), "utf8");
  const tokens = {};
  const preamble = [];
  for (const statement of configStatements(source)) {
    if (!statement.names.length) preamble.push(statement.text);
    for (const name of statement.names) tokens[name] = statement.text;
  }
  await writeFile(
    path.join(root, releasedFile),
    formatted("released-config.json", { preamble, tokens }),
    "utf8",
  );
}

function migrationDocs(additions) {
  return [
    "This update needs new values in lib/motion/config.ts. That file is yours and this command",
    "never ships it, so paste these into your own copy or the new presets will not compile:",
    ...additions.flatMap((addition) => [
      "",
      addition.instruction,
      addition.source,
    ]),
  ].join("\n");
}

// Named, not derived from `owner` — mislabelling a file as ours is exactly the mistake
// this has to catch, so it cannot read the label it is checking.
function assertShipsNoConsumerFiles(item, chain = [item.name]) {
  const trail = chain.join(" -> ");
  for (const file of item.files ?? []) {
    const landing = path.basename(file.target ?? file.path);
    require_(
      landing !== "config.ts",
      `${trail} ships config.ts — reinstalling it would overwrite every value the consumer tuned.`,
    );
    require_(
      landing !== "motion-ui.ts",
      `${trail} ships motion-ui.ts — reinstalling it would overwrite the consumer's createMotion wiring.`,
    );
  }
}

// The CLI installs the whole resolved tree, so reading item.files alone proves nothing about
// what an install lands — the file this guard exists to catch sits one dependency down.
function assertTreeShipsNoConsumerFiles(
  item,
  byName,
  origin,
  chain = [item.name],
  seen = new Set(),
) {
  assertShipsNoConsumerFiles(item, chain);
  for (const url of item.registryDependencies ?? []) {
    const trail = chain.join(" -> ");
    const name = url.startsWith(`${origin}/r/`)
      ? path.basename(url, ".json")
      : null;
    require_(
      name !== null,
      `${trail} depends on ${url}, which this registry does not publish, so the files it lands cannot be proven.`,
    );
    if (name === null || seen.has(name)) continue;
    seen.add(name);
    const dependency = byName.get(name);
    require_(
      Boolean(dependency),
      `${trail} depends on ${name}, which this build did not produce.`,
    );
    if (dependency)
      assertTreeShipsNoConsumerFiles(
        dependency,
        byName,
        origin,
        [...chain, name],
        seen,
      );
  }
}

function assertUpdateItemProtectsConsumerFiles(update, byName, origin) {
  require_(
    Boolean(update),
    "The motion-engine item is missing — there is no update path.",
  );
  if (!update) return;

  assertTreeShipsNoConsumerFiles(update, byName, origin);

  const shipped = new Set((update.files ?? []).map((file) => file.path));
  const missing = presets
    .map((entry) => entry.source)
    .filter((source) => !shipped.has(source));
  require_(
    missing.length === 0,
    `motion-engine does not ship ${missing.join(", ")}, so re-running it delivers no new presets.`,
  );
}

// A preset item pulls motion-base in behind it, and motion-base is where config.ts lives. A
// preset that shipped its own copy would put a consumer file back on the routine install path.
function assertPresetItemProtectsConsumerFiles(item) {
  assertShipsNoConsumerFiles(item);
  require_(
    (item.registryDependencies ?? []).some((dependency) =>
      dependency.endsWith("/r/motion-base.json"),
    ),
    `${item.name} does not depend on motion-base, so installing it alone lands presets with no engine under them.`,
  );
}

// The docs render `/r/<slug>.json` as each preset page's install command. A slug with no item
// behind it is a 404 on a public page, and an item no page names is an install nobody is told about.
async function assertDocsAndItemsAgree() {
  const source = await readFile(path.join(root, docsFile), "utf8");
  const slugs = [...source.matchAll(/^ {4}slug: "([a-z-]+)",$/gm)].map(
    (match) => match[1],
  );
  require_(
    slugs.length > 0,
    `${docsFile} exposed no preset slugs — the check below would pass on an empty list.`,
  );

  const names = new Set(catalog.map((item) => item.name));
  for (const slug of slugs)
    require_(
      names.has(slug),
      `${docsFile} documents "${slug}" but no registry item is named that, so its install command 404s.`,
    );
  for (const name of names)
    require_(
      slugs.includes(name),
      `The ${name} item ships presets that ${docsFile} documents on no page.`,
    );
}

// The studio hands a visitor a config.ts as a STRING, so a token it forgets to emit is invisible
// to tsc, biome and next build — it only fails in the repo of whoever pasted the output.
async function assertStudioEmitsEveryConfigToken() {
  const source = await readFile(path.join(root, studioFile), "utf8");
  const { emitted, listed } = withSourceFile(
    studioFile,
    source,
    ScriptKind.TSX,
    (file) => {
      const emittedTokens = new Set();
      let foundEmitOrder = false;
      const visit = (node) => {
        if (
          isVariableDeclaration(node) &&
          node.name.getText(file) === emitOrderName &&
          node.initializer
        ) {
          let initialiser = node.initializer;
          while (isAsExpression(initialiser))
            initialiser = initialiser.expression;
          if (isArrayLiteralExpression(initialiser)) {
            foundEmitOrder = true;
            for (const element of initialiser.elements)
              if (isStringLiteral(element)) emittedTokens.add(element.text);
          }
        }
        // A hand-written template is the shape this defect keeps coming back in, so its literal
        // `export const <name>` text is read as an emission too rather than silently passing.
        const chunks = isNoSubstitutionTemplateLiteral(node)
          ? [node.text]
          : isTemplateExpression(node)
            ? [
                node.head.text,
                ...node.templateSpans.map((span) => span.literal.text),
              ]
            : [];
        for (const chunk of chunks)
          for (const match of chunk.matchAll(
            /export\s+const\s+([A-Za-z_$][\w$]*)/g,
          ))
            emittedTokens.add(match[1]);
        node.forEachChild(visit);
      };
      file.forEachChild(visit);
      return { emitted: emittedTokens, listed: foundEmitOrder };
    },
  );

  require_(
    listed,
    `${studioFile} declares no \`${emitOrderName}\` array, so there is nothing proving which tokens its generated config.ts contains.`,
  );
  if (!listed) return;

  const declared = new Set();
  const configSource = await readFile(path.join(root, configFile), "utf8");
  for (const statement of configStatements(configSource))
    for (const name of statement.names) declared.add(name);

  for (const name of declared)
    require_(
      emitted.has(name),
      `${configFile} exports \`${name}\` but ${studioFile} never emits it — the config.ts the generator hands a visitor would not compile against the presets they install. Add "${name}" to \`${emitOrderName}\`.`,
    );
  for (const name of emitted)
    require_(
      declared.has(name),
      `${studioFile} emits \`${name}\`, which ${configFile} does not export — the generated config.ts would declare a token no preset reads.`,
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
  const release = process.argv.includes("--release");
  require_(
    !(check && release),
    "--check cannot be combined with --release; a check never writes.",
  );
  const dependency = await motionDependency();
  await assertEngineIsFullyClaimed();
  await assertDocsAndItemsAgree();
  await assertStudioEmitsEveryConfigToken();
  if (release && !check) await writeReleasedConfig();
  const additions = await collectConfigAdditions();

  // A bare registryDependencies name resolves against shadcn's own registry, never ours, so
  // an item in this file has to be addressed by its full published URL.
  const origin = siteOrigin();

  const items = [
    {
      name: "motion",
      type: "registry:lib",
      title: "Motion engine",
      description:
        "A motion.dev provider, the whole preset catalogue and the 97 HTML motion elements. Requires React 19. Every tunable number lives in one file you own.",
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
        "Then spread a preset onto an element your markup already has. Presets are not",
        "re-exported from the barrel, so each one is imported from its own file:",
        '  import { Section } from "@/lib/motion";',
        '  import { fadeUp } from "@/lib/motion/presets/fade-up";',
        "  <Section {...fadeUp}>...</Section>",
        "",
        "This command installs every preset. /r/fade-up.json and its siblings install one preset",
        "each and pull the engine in behind them.",
        "",
        "Every tunable number lives in lib/motion/config.ts and is yours. To pull new presets later,",
        "re-run the same command against /r/motion-engine.json with --overwrite: it ships every file",
        "except your config, so your values survive the update.",
        "",
        ...HORIZONTAL_GUARD,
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
      ...(additions.length ? { docs: migrationDocs(additions) } : {}),
    },
    {
      name: "motion-base",
      type: "registry:lib",
      title: "Motion engine, no presets",
      description:
        "The provider, the 97 HTML motion elements and the shared preset types. Every preset item pulls this in behind it, so you rarely install it directly.",
      dependencies: [dependency],
      files: toFiles(base),
    },
    ...catalog.map((item) => ({
      name: item.name,
      type: "registry:lib",
      title: `${item.title} preset`,
      description: `The ${item.title} entrance preset, plus the engine it spreads onto. Every tunable number lives in one file you own.`,
      registryDependencies: [`${origin}/r/motion-base.json`],
      files: toFiles(item.modules.map(presetFile)),
      docs: [
        "Import the preset from its own file — the barrel does not re-export presets:",
        ...item.modules.map(
          (module) =>
            `  import { ${camel(module)} } from "@/lib/motion/presets/${module}";`,
        ),
        "",
        "Elements and the provider come from @/lib/motion. Every tunable number lives in",
        "lib/motion/config.ts and is yours.",
        "",
        "Do not pass --overwrite to this command — it would rewrite that file. To take new engine",
        "files later, run /r/motion-engine.json with --overwrite: it never ships your config.",
        ...(item.horizontal ? ["", ...HORIZONTAL_GUARD] : []),
      ].join("\n"),
    })),
  ];

  const registry = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "blaze-motion",
    homepage: origin,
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
  const byName = new Map();
  for (const name of await readdir(stage)) {
    const parsed = JSON.parse(await readFile(path.join(stage, name), "utf8"));
    if (name !== "registry.json") {
      registryItemSchema.parse(parsed);
      await assertContentMatchesDisk(parsed);
      byName.set(parsed.name, parsed);
    }
    built.set(name, formatted(name, parsed));
  }
  await rm(work, { recursive: true, force: true });

  assertUpdateItemProtectsConsumerFiles(
    byName.get("motion-engine"),
    byName,
    origin,
  );
  for (const name of presetItems)
    if (byName.has(name))
      assertPresetItemProtectsConsumerFiles(byName.get(name));

  for (const name of ["motion", "motion-engine", "motion-base", ...presetItems])
    require_(
      built.has(`${name}.json`),
      `shadcn build produced no ${name}.json.`,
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
  artefacts.push([
    path.join(outDir, migrationFile),
    formatted(migrationFile, { target: configFile, additions }),
    `public/r/${migrationFile}`,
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
  console.log(
    `Wrote ${artefacts.map(([, , label]) => path.basename(label)).join(", ")} to public/r`,
  );
}

try {
  await build();
} finally {
  closeTsApi();
}
