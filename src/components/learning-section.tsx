import { Database, PenLine, Sparkles, type LucideIcon } from "lucide-react";

type LearningItem = {
  index: string;
  title: string;
  body: string;
  tags: string[];
  icon: LucideIcon;
};

const items: LearningItem[] = [
  {
    index: "01",
    title: "AI Tools",
    body: "Getting comfortable with the tools that do the heavy lifting — drafting, researching, and automating the boring parts of a project so the interesting parts get more time.",
    tags: ["LLM apps", "Automation", "Workflow"],
    icon: Sparkles,
  },
  {
    index: "02",
    title: "Data Science",
    body: "Cleaning, exploring, and visualising data until the numbers start telling a story. Python and pandas are the daily companions, charts are the payoff.",
    tags: ["Python", "Pandas", "Visualisation"],
    icon: Database,
  },
  {
    index: "03",
    title: "Prompt Writing",
    body: "Turning a vague idea into precise instructions. A better prompt means a better answer, so I treat it like a skill worth practising rather than a trick.",
    tags: ["Clarity", "Structure", "Iteration"],
    icon: PenLine,
  },
];

export function LearningSection() {
  return (
    <section id="learning" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto w-full max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-ember-deep uppercase">
          01 / Focus
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          What I am learning
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Three things I keep coming back to, both in coursework and in the projects I build on the
          side.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.index}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ember/40 hover:shadow-[0_18px_40px_-24px_color-mix(in_oklab,var(--ember)_60%,transparent)]"
              >
                <div className="flex items-start justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-ember-soft text-ember-deep">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-medium text-muted-foreground/60">
                    {item.index}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border bg-secondary px-2.5 py-1 text-[0.7rem] font-medium text-secondary-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
