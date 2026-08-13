import type { ReactNode } from "react";

export function Steps({ children }: { children: ReactNode }) {
  return (
    <ol className="ms-4 flex list-decimal flex-col gap-8 marker:text-sm marker:text-muted-foreground">
      {children}
    </ol>
  );
}

export function Step({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <li className="ps-2">
      <p className="font-medium">{title}</p>
      <div className="mt-3 flex flex-col gap-3">{children}</div>
    </li>
  );
}
