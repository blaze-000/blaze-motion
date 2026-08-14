import type { ReactNode } from "react";
import type { ConfigRow, TargetRow } from "@/lib/registry";

function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-xl border">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-secondary/40">
            {head.map((cell) => (
              <th
                key={cell}
                scope="col"
                className="px-4 py-3 font-medium whitespace-nowrap"
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function TargetTable({ rows }: { rows: TargetRow[] }) {
  return (
    <Table
      head={[
        "Property",
        "Initial",
        "In view",
        "Reduced motion",
        "Reads from config.ts",
      ]}
    >
      {rows.map((row) => (
        <tr key={row.key} className="border-t">
          <td className="px-4 py-3 font-mono whitespace-nowrap">{row.key}</td>
          <td className="px-4 py-3 font-mono whitespace-nowrap">
            {row.initial}
          </td>
          <td className="px-4 py-3 font-mono whitespace-nowrap">
            {row.inView}
          </td>
          <td className="px-4 py-3 whitespace-nowrap">{row.reducedMotion}</td>
          <td className="px-4 py-3 font-mono whitespace-nowrap text-muted-foreground">
            {row.source}
          </td>
        </tr>
      ))}
    </Table>
  );
}

export function ConfigTable({ rows }: { rows: ConfigRow[] }) {
  return (
    <Table head={["Option", "Value", "Reads from config.ts"]}>
      {rows.map((row) => (
        <tr key={row.key} className="border-t">
          <td className="px-4 py-3 font-mono whitespace-nowrap">{row.key}</td>
          <td className="px-4 py-3 font-mono whitespace-nowrap">{row.value}</td>
          <td className="px-4 py-3 font-mono whitespace-nowrap text-muted-foreground">
            {row.source}
          </td>
        </tr>
      ))}
    </Table>
  );
}
