import { ArrowUp } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-lg font-semibold text-foreground">
            Indronil Bhattacherjee
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            CSE undergraduate · Gopalganj Science and Technology University
          </p>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-2 self-start text-sm font-medium text-ember-deep transition-colors hover:text-foreground sm:self-auto"
        >
          Back to top
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
