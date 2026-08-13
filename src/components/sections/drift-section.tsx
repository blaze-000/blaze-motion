import { Div, fadeUp, H2, P } from "@/lib/motion";

const rows = [
  { dimension: "Motion elements exported", measured: "4, 15, 11" },
  { dimension: "Travel distance", measured: "16–28px vs 20–36px" },
  { dimension: "Stagger step", measured: "0.08s vs 0.15s" },
  {
    dimension: "At-fold-safe preset",
    measured: "present in two, missing in the third",
  },
  {
    dimension: "Feature bundle",
    measured: "lazy in two, eager into the critical chunk in the third",
  },
];

export function DriftSection() {
  return (
    <section className="border-t py-20 md:py-24">
      <div className="mx-auto w-full max-w-primary px-4">
        <H2 {...fadeUp} className="text-2xl font-semibold tracking-tight">
          The same two files, hand-rolled three times.
        </H2>
        <P
          {...fadeUp}
          className="mt-6 max-w-2xl text-sm leading-6 text-muted-foreground"
        >
          Measured across three of my own production repos before any of this
          existed. The provider and the preset config were written from scratch
          in each one, and every line below is a decision that came out
          different.
        </P>
        <Div {...fadeUp} className="mt-8 overflow-x-auto rounded-xl border">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-secondary/40">
                <th scope="col" className="px-4 py-3 font-medium">
                  What drifted
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Across three repos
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
          {...fadeUp}
          className="mt-6 max-w-2xl text-sm leading-6 text-muted-foreground"
        >
          None of that was chosen. It is what happens when the same file is
          rewritten from memory, and it is why the correctness of the config is
          the product here rather than the animations.
        </P>
      </div>
    </section>
  );
}
