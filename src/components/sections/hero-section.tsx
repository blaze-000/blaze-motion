import Link from "next/link";
import { HeroStage } from "@/components/sections/hero-stage";
import { InstallCommand } from "@/components/sections/install-command";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { presets } from "@/lib/registry";

export function HeroSection() {
  return (
    <section className="container gutter-x section-y-tight">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)] lg:gap-14">
        <div className="min-w-0">
          <Badge>
            {presets.length} presets · shadcn registry · source in your repo
          </Badge>
          <h1 className="mt-5 max-w-2xl text-h1 text-balance">
            Your markup doesn&apos;t change{" "}
            <span className="text-blaze-deep">shape</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lead text-pretty text-ink-soft">
            The numbers live in one config file you own, and you spread them
            onto the elements you already wrote.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/components" className={buttonVariants({ size: "lg" })}>
              Get started
            </Link>
            <Link
              href="/components/fade-up"
              className={buttonVariants({ variant: "clip", size: "lg" })}
            >
              See fadeUp
            </Link>
          </div>
          <InstallCommand className="mt-8 max-w-xl" />
        </div>
        <HeroStage />
      </div>
    </section>
  );
}
