import {
  RiAddLine,
  RiQuestionnaireLine,
  RiSubtractLine,
} from "@remixicon/react";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export const FAQS = [
  {
    question:
      "Why spread presets instead of using wrapper components like <Animate>?",
    answer:
      "Wrapper components add unnecessary <div> elements into your DOM tree. This breaks CSS Grid direct-child relationships (subgrid, auto-fit), breaks CSS flexbox alignment, and bloats your bundle. By spreading props directly onto <H2 {...fadeUp}>, your markup remains 100% semantic, single-layered, and clean.",
    tag: "DOM Architecture",
  },
  {
    question:
      "How does blaze-motion prevent Largest Contentful Paint (LCP) delays?",
    answer:
      "Traditional animation libraries render hero headings at opacity: 0 on the server. Chrome's LCP metric ignores zero-opacity elements until JavaScript hydrates. blaze-motion categorizes presets by prefix: slideUp and zoomIn use transform-only physics with 100% opacity on SSR, guaranteeing instant LCP capture while still animating smoothly.",
    tag: "Core Web Vitals",
  },
  {
    question:
      "What happens when a user has 'Reduce Motion' enabled in their OS?",
    answer:
      "MotionProvider automatically listens to the visitor's prefers-reduced-motion media query. Under reduced motion, all positional keys (x, y, scale) jump immediately to their resting state with zero displacement. Visitors never experience dizzying animations, while non-positional attributes transition gracefully.",
    tag: "Accessibility (WCAG)",
  },
  {
    question: "How do updates work if I customize timing values in config.ts?",
    answer:
      "The shadcn distribution is designed with a consumer-ownership contract: config.ts belongs exclusively to you. When you pull updated presets or newly released primitives, your custom duration, easing curves, and travel tokens are never overwritten.",
    tag: "Distribution",
  },
  {
    question:
      "Is blaze-motion compatible with Tailwind CSS v4 and React 19 Server Components?",
    answer:
      "Yes! It is fully tested on Next.js 16 App Router, React 19, and Tailwind v4. The engine exports flat PascalCase element aliases (Div, Section, H1, etc.) that cross the RSC client-reference boundary seamlessly without crashing prerender or causing hydration mismatches.",
    tag: "Ecosystem",
  },
];

export function FaqAccordion() {
  return (
    <section className="container gutter-x section-y">
      <div className="flex flex-col items-start gap-3">
        <Badge tone="blaze" className="gap-1.5 font-mono text-xs">
          <RiQuestionnaireLine className="size-3.5 text-blaze-2" />
          FREQUENTLY ASKED QUESTIONS
        </Badge>
        <h2 className="max-w-3xl text-h2 text-balance">
          Frequently asked technical details.
        </h2>
        <p className="max-w-2xl text-lead text-pretty text-ink-soft">
          Everything you need to know about the preset-spread engine, SSR
          guarantees, and accessibility.
        </p>
      </div>

      <Accordion defaultValue={[0]} className="mt-10 grid gap-4">
        {FAQS.map((faq, index) => (
          <AccordionItem key={faq.question} value={index}>
            <Card className="overflow-hidden shadow-card transition-all group-data-[open]/accordion-item:border-blaze-2/60 group-data-[open]/accordion-item:ring-1 group-data-[open]/accordion-item:ring-blaze-2/30">
              <AccordionHeader>
                <AccordionTrigger className="p-5 sm:p-6">
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
                    <span className="font-display text-base font-bold text-ink sm:text-lg">
                      {faq.question}
                    </span>
                    <span className="w-fit rounded bg-paper-2 px-2 py-0.5 font-mono text-xs font-semibold text-ink-soft">
                      {faq.tag}
                    </span>
                  </div>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-paper-2 text-ink transition-transform group-data-[open]/accordion-item:rotate-180 group-data-[open]/accordion-item:bg-blaze group-data-[open]/accordion-item:text-blaze-ink group-data-[open]/accordion-item:shadow-blaze-sm">
                    <RiAddLine className="size-4 group-data-[open]/accordion-item:hidden" />
                    <RiSubtractLine className="hidden size-4 group-data-[open]/accordion-item:block" />
                  </span>
                </AccordionTrigger>
              </AccordionHeader>

              <AccordionPanel>
                <div className="border-t border-line/60 bg-paper-2/40 px-5 pt-3 pb-5 text-sm leading-relaxed text-ink-soft sm:px-6 sm:pb-6">
                  {faq.answer}
                </div>
              </AccordionPanel>
            </Card>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
