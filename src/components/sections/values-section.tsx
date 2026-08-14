import { Div, H2, P } from "@/lib/motion";
import { slideUp } from "@/lib/motion/presets/slide-up";

const rows = [
  {
    dimension: "Where values live",
    measured: "restated at each call site vs one object, imported",
  },
  {
    dimension: "Changing them",
    measured: "find every element vs edit one file",
  },
  {
    dimension: "Consistency",
    measured: "drifts as the file grows vs identical by construction",
  },
  {
    dimension: "The markup",
    measured: "the same either way, no node is added by either",
  },
  {
    dimension: "Overrides",
    measured: "rewrite the values vs anything you write after the spread wins",
  },
];

export function ValuesSection() {
  return (
    <section className="border-t py-20 md:py-24">
      <div className="mx-auto w-full max-w-primary px-4">
        <H2 {...slideUp} className="text-2xl font-semibold tracking-tight">
          What inline animation costs.
        </H2>
        <P
          {...slideUp}
          className="mt-6 max-w-2xl text-sm leading-6 text-muted-foreground"
        >
          Written inline, an animation's values belong to the element that uses
          them. Every other element that wants the same entrance restates them.
        </P>
        <Div {...slideUp} className="mt-8 overflow-x-auto rounded-xl border">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-secondary/40">
                <th scope="col" className="px-4 py-3 font-medium">
                  What it touches
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Inline vs preset
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.dimension} className="border-t">
                  <td className="px-4 py-3">{row.dimension}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {row.measured}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Div>
        <P
          {...slideUp}
          className="mt-6 max-w-2xl text-sm leading-6 text-muted-foreground"
        >
          The fourth row is the one worth noticing. Neither approach adds a DOM
          node, so this is not an argument about markup weight. It is an
          argument about where a number lives and how many places have to agree.
        </P>
      </div>
    </section>
  );
}
