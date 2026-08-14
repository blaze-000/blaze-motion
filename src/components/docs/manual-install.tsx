import { readdir } from "node:fs/promises";
import path from "node:path";
import { CodeBlock } from "@/components/docs/code-block";
import {
  providerSnippet,
  runtimeInstallSnippet,
} from "@/components/docs/snippets";
import { Step, Steps } from "@/components/docs/steps";

const ENGINE_DIR = "src/lib/motion";
const TEMPLATE_FILE = "src/components/ui/motion-ui.ts";

export async function ManualInstall() {
  // Listed from disk so the file list cannot fall behind the engine it describes.
  const engineDir = path.join(process.cwd(), ENGINE_DIR);
  const entries = await readdir(engineDir, {
    recursive: true,
    withFileTypes: true,
  });
  const files = [
    ...entries
      .filter((entry) => entry.isFile())
      .map((entry) =>
        path
          .join(
            ENGINE_DIR,
            path.relative(engineDir, path.join(entry.parentPath, entry.name)),
          )
          .split(path.sep)
          .join("/"),
      ),
    TEMPLATE_FILE,
  ];

  return (
    <Steps>
      <Step title="Install the animation runtime">
        <CodeBlock code={runtimeInstallSnippet} lang="bash" />
      </Step>
      <Step title="Copy these files into your repo, keeping the folder shape">
        <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
          {files.map((file) => (
            <li key={file} className="font-mono">
              {file.replace("src/", "")}
            </li>
          ))}
        </ul>
        <p className="text-sm leading-6 text-muted-foreground">
          Everything the engine owns lives under{" "}
          <span className="font-mono">lib/motion/</span>.{" "}
          <span className="font-mono">motion-ui.ts</span> is yours and lives
          with your UI. Drop the <span className="font-mono">src/</span> prefix
          if your project does not use one.
        </p>
      </Step>
      <Step title="Wrap your root layout">
        <CodeBlock code={providerSnippet} />
      </Step>
    </Steps>
  );
}
