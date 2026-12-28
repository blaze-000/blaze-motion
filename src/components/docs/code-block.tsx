import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { createHighlighterCore, type HighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import shellscript from "shiki/langs/shellscript.mjs";
import tsx from "shiki/langs/tsx.mjs";
import typescript from "shiki/langs/typescript.mjs";
import vitesseDark from "shiki/themes/vitesse-dark.mjs";
import vitesseLight from "shiki/themes/vitesse-light.mjs";
import { CopyButton } from "@/components/docs/copy-button";
import { cn } from "@/lib/utils";

type ShikiLang = "tsx" | "typescript" | "shellscript";
export type CodeBlockLang = ShikiLang | "ts" | "bash" | "sh";

const LANG_MAP: Record<CodeBlockLang, ShikiLang> = {
  tsx: "tsx",
  ts: "typescript",
  typescript: "typescript",
  bash: "shellscript",
  sh: "shellscript",
  shellscript: "shellscript",
};

type HastRoot = ReturnType<HighlighterCore["codeToHast"]>;

const HAST_CACHE_MAX = 200;
const hastCache = new Map<string, HastRoot>();
let highlighterPromise: Promise<HighlighterCore> | null = null;

function getHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighterCore({
      themes: [vitesseLight, vitesseDark],
      langs: [tsx, typescript, shellscript],
      engine: createJavaScriptRegexEngine(),
    }).catch((error) => {
      highlighterPromise = null;
      throw error;
    });
  }
  return highlighterPromise;
}

async function highlightCode(
  code: string,
  lang: CodeBlockLang,
): Promise<HastRoot> {
  const resolvedLang = LANG_MAP[lang] ?? "tsx";
  const cacheKey = `${resolvedLang}\0${code}`;
  const cached = hastCache.get(cacheKey);
  if (cached) return cached;

  const highlighter = await getHighlighter();
  const tree = highlighter.codeToHast(code, {
    lang: resolvedLang,
    themes: { light: "vitesse-light", dark: "vitesse-dark" },
    defaultColor: false,
    rootStyle: false,
  });

  if (hastCache.size >= HAST_CACHE_MAX) {
    const oldestKey = hastCache.keys().next().value;
    if (oldestKey !== undefined) {
      hastCache.delete(oldestKey);
    }
  }
  hastCache.set(cacheKey, tree);
  return tree;
}

type CodeBlockProps = {
  code: string;
  label: string;
  lang?: CodeBlockLang;
  className?: string;
};

export async function CodeBlock({
  code,
  label,
  lang = "tsx",
  className,
}: CodeBlockProps) {
  const tree = await highlightCode(code, lang);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-line bg-paper-2",
        className,
      )}
    >
      <CopyButton
        value={code}
        label={`Copy the ${label}`}
        className="absolute top-2 right-2 z-10 border border-line bg-paper-2/90 backdrop-blur-xs"
      />
      <section
        aria-label={label}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable overflow-x-auto region must be keyboard-focusable (WCAG 2.1.1)
        tabIndex={0}
        className="overflow-x-auto p-4 pr-14 font-mono text-sm leading-6 md:pr-12 [&_span]:text-[var(--shiki-light)] dark:[&_span]:text-[var(--shiki-dark)]"
      >
        {toJsxRuntime(tree, { Fragment, jsx, jsxs })}
      </section>
    </div>
  );
}
