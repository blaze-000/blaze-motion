import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { type BundledLanguage, codeToHast } from "shiki";
import { CopyButton } from "@/components/docs/copy-button";
import { cn } from "@/lib/utils";

type CodeBlockProps = {
  code: string;
  label: string;
  lang?: BundledLanguage;
  className?: string;
};

export async function CodeBlock({
  code,
  label,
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
      <CopyButton
        value={code}
        label={`Copy the ${label}`}
        className="absolute top-2 right-2 z-10"
      />
      <div className="overflow-x-auto p-4 pr-14 font-mono text-sm leading-6 md:pr-12 [&_span]:text-[var(--shiki-light)] dark:[&_span]:text-[var(--shiki-dark)]">
        {toJsxRuntime(tree, { Fragment, jsx, jsxs })}
      </div>
    </div>
  );
}
