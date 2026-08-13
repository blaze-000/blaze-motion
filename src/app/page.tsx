import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 items-center">
      <div className="mx-auto w-full max-w-primary px-4">
        <h1 className="max-w-3xl text-h1">Motion, built right.</h1>
        <p className="mt-6 max-w-xl text-lg leading-7 text-muted-foreground">
          A design system and motion engine foundation — proving the tokens and
          type scale before anything else ships.
        </p>
        <div className="mt-8 flex gap-4">
          <Button>Get started</Button>
          <Button variant="secondary">Learn more</Button>
        </div>
      </div>
    </main>
  );
}
