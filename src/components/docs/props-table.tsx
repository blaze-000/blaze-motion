import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ConfigRow, TargetRow } from "@/lib/registry";

function DocTable({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <Card className="gap-0 py-0">
      <Table className="[&_tbody_tr:hover]:bg-transparent">
        <TableHeader>
          <TableRow className="bg-paper-2 hover:bg-paper-2">
            {head.map((cell) => (
              <TableHead key={cell} scope="col" className="h-auto px-4 py-3">
                {cell}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>{children}</TableBody>
      </Table>
    </Card>
  );
}

export function TargetTable({ rows }: { rows: TargetRow[] }) {
  return (
    <DocTable
      head={[
        "Property",
        "Initial",
        "In view",
        "Reduced motion",
        "Reads from config.ts",
      ]}
    >
      {rows.map((row) => (
        <TableRow key={row.key}>
          <TableCell className="px-4 py-3 font-mono">{row.key}</TableCell>
          <TableCell className="px-4 py-3 font-mono">{row.initial}</TableCell>
          <TableCell className="px-4 py-3 font-mono">{row.inView}</TableCell>
          <TableCell className="px-4 py-3">{row.reducedMotion}</TableCell>
          <TableCell className="px-4 py-3 font-mono text-ink-soft">
            {row.source}
          </TableCell>
        </TableRow>
      ))}
    </DocTable>
  );
}

export function ConfigTable({ rows }: { rows: ConfigRow[] }) {
  return (
    <DocTable head={["Option", "Value", "Reads from config.ts"]}>
      {rows.map((row) => (
        <TableRow key={row.key}>
          <TableCell className="px-4 py-3 font-mono">{row.key}</TableCell>
          <TableCell className="px-4 py-3 font-mono">{row.value}</TableCell>
          <TableCell className="px-4 py-3 font-mono text-ink-soft">
            {row.source}
          </TableCell>
        </TableRow>
      ))}
    </DocTable>
  );
}
