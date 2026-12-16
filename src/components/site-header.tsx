import { Button } from "@/components/ui/button";

const sections = [
  { href: "#learning", label: "What I'm learning" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-foreground"
        >
          Indronil<span className="text-ember">.</span>
        </a>

        <nav className="hidden items-center gap-8 sm:flex" aria-label="Page sections">
          {sections.map((section) => (
            <a
              key={section.href}
              href={section.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <Button asChild size="sm" className="rounded-full px-5">
          <a href="#contact">Say hello</a>
        </Button>
      </div>
    </header>
  );
}
