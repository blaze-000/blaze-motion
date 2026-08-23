import { readFile } from "node:fs/promises";
import path from "node:path";
import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { type BundledLanguage, codeToHast } from "shiki";
import { CopyButton } from "@/components/docs/copy-button";
import { cn } from "@/lib/utils";

type CodeBlockProps = {
  code: string;
  lang?: BundledLanguage;
  className?: string;
};

export async function CodeBlock({
  code,
  lang = "tsx",
  className,
}: CodeBlockProps) {
  const tree = await codeToHast(code, {
    lang,
    themes: { light: "vitesse-light", dark: "vitesse-dark" },
    defaultColor: false,
    rootStyle: false,
  });

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-line bg-paper-2",
        className,
      )}
    >
      <CopyButton value={code} className="absolute top-2 right-2 z-10" />
      <div className="overflow-x-auto p-4 pr-14 font-mono text-sm leading-6 md:pr-12 [&_span]:text-[var(--shiki-light)] dark:[&_span]:text-[var(--shiki-dark)]">
        {toJsxRuntime(tree, { Fragment, jsx, jsxs })}
      </div>
    </div>
  );
}

const DEMO_DIR = "src/components/demos";

export async function DemoSource({
  file,
  className,
}: {
  file: string;
  className?: string;
}) {
  // Read off disk at build time so the Code tab cannot drift from the component the Preview renders.
  const source = await readFile(
    path.join(process.cwd(), DEMO_DIR, file),
    "utf8",
  );
  return <CodeBlock code={source.trim()} className={className} />;
}
