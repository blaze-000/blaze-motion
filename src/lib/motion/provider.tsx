"use client";

// The client boundary is THIS file plus elements.ts — a third file added without the
// directive typechecks and lints clean, then fails at runtime.

import { LazyMotion, MotionConfig } from "motion/react";
import { create } from "motion/react-m";
import {
  type ComponentType,
  createContext,
  type ReactNode,
  type Ref,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";

const ProviderMounted = createContext(false);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    // Lazy features loader — eager `domAnimation` puts the feature bundle in the critical chunk.
    <LazyMotion
      features={() => import("motion/react").then((mod) => mod.domAnimation)}
      strict
    >
      <MotionConfig reducedMotion="user">
        <ProviderMounted value={true}>{children}</ProviderMounted>
      </MotionConfig>
    </LazyMotion>
  );
}

type MotionOptions = NonNullable<Parameters<typeof create>[1]>;
type GuardProps = Record<string, unknown> & { ref?: Ref<Element> };

const NO_OPTIONS = {};
const cache = new WeakMap<object, WeakMap<object, unknown>>();
const optionsSeen = new WeakMap<object, number>();

export function createMotion<Props>(
  Component: ComponentType<Props>,
  options?: MotionOptions,
) {
  const build = () => {
    const Motion = create(Component, options);
    if (process.env.NODE_ENV === "production") return Motion;
    return devGuarded(Motion, label(Component)) as typeof Motion;
  };

  // Keyed on the options REFERENCE — a hoisted object hits, a literal rebuilt each render
  // cannot, and a deep compare is not worth paying on every call.
  const key = options ?? NO_OPTIONS;
  let byOptions = cache.get(Component);
  if (!byOptions) {
    byOptions = new WeakMap();
    cache.set(Component, byOptions);
  }

  const cached = byOptions.get(key);
  if (cached) return cached as ReturnType<typeof build>;

  const memoised = build();
  byOptions.set(key, memoised);
  if (process.env.NODE_ENV !== "production" && options)
    devWarnUnhoisted(Component);
  return memoised;
}

function devWarnUnhoisted(Component: { displayName?: string; name?: string }) {
  const seen = (optionsSeen.get(Component) ?? 0) + 1;
  optionsSeen.set(Component, seen);
  if (seen !== 2) return;
  console.error(
    `createMotion(${label(Component)}) was called with a second, different options object. The cache keys on the options reference, so an object built during render misses every time and React remounts the whole subtree on every render. Hoist the options to module scope, or call createMotion there.`,
  );
}

function label(Component: { displayName?: string; name?: string }) {
  return Component.displayName || Component.name || "anonymous";
}

// Both guards catch failures that render fine and silently never animate, so no gate sees them.
function devGuarded(Motion: unknown, name: string) {
  const Inner = Motion as ComponentType<GuardProps>;

  function Guarded({ ref, ...props }: GuardProps) {
    const mounted = useContext(ProviderMounted);
    const node = useRef<Element | null>(null);

    useEffect(() => {
      if (node.current instanceof Element) return;
      console.error(
        `createMotion(${name}): no DOM node reached motion. ${name} must forward its ref and spread the props it receives, or nothing will animate.`,
      );
    }, []);

    const attach = useCallback(
      (el: Element | null) => {
        node.current = el;
        if (typeof ref === "function") return ref(el);
        if (ref) ref.current = el;
      },
      [ref],
    );

    if (!mounted) {
      throw new Error(
        `createMotion(${name}) rendered outside MotionProvider. An m.* element without a provider does not throw on its own — it renders and silently never animates.`,
      );
    }

    return <Inner {...props} ref={attach} />;
  }

  Guarded.displayName = `createMotion(${name})`;
  return Guarded;
}
