"use client";

import { LazyMotion, MotionConfig } from "motion/react";
// motion/react-m (never raw `motion`): LazyMotion below runs `strict`, so a
// raw `motion.*` element throws at runtime while tsc stays green.
import * as m from "motion/react-m";
import type { ReactNode } from "react";

function MotionProvider({ children }: { children: ReactNode }) {
  return (
    // Lazy `features` loader keeps the feature bundle out of the critical chunk.
    <LazyMotion
      features={() => import("motion/react").then((mod) => mod.domAnimation)}
      strict
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

const Div = m.div;
const Section = m.section;
const Article = m.article;
const Figure = m.figure;
const Ul = m.ul;
const Li = m.li;
const H1 = m.h1;
const H2 = m.h2;
const H3 = m.h3;
const P = m.p;
const Span = m.span;

// Exports stay flat — a sub-component bolted on as a property (`Card.Item`)
// doesn't survive the RSC client-reference boundary and crashes prerender.
export {
  Article,
  Div,
  Figure,
  H1,
  H2,
  H3,
  Li,
  MotionProvider,
  P,
  Section,
  Span,
  Ul,
};
