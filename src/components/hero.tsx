import { ArrowRight, Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="top" className="grain relative overflow-hidden border-b border-border">
      <div className="mx-auto w-full max-w-5xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
        <p className="rise text-[0.7rem] font-semibold tracking-[0.24em] text-ember-deep uppercase">
          B.Sc. in Computer Science &amp; Engineering
        </p>

        <h1
          className="rise mt-5 font-display text-[2.9rem] leading-[0.95] font-semibold tracking-tight text-foreground sm:text-7xl"
          style={{ animationDelay: "90ms" }}
        >
          Indronil
          <br />
          Bhattacherjee
        </h1>

        <div
          className="draw-line mt-9 h-px w-full bg-border"
          style={{ animationDelay: "240ms" }}
          aria-hidden="true"
        />

        <div className="mt-9 grid gap-10 sm:grid-cols-[1.45fr_1fr] sm:items-start sm:gap-14">
          <p
            className="rise text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "320ms" }}
          >
            I'm a CSE undergraduate at Gopalganj Science and Technology University who learns by
            building. Lately that means working hands-on with AI tools, finding stories inside
            data, and writing prompts that get sharp answers instead of vague ones.
          </p>

          <aside
            className="rise rounded-2xl border border-ember/25 bg-ember-soft/60 p-5"
            style={{ animationDelay: "400ms" }}
          >
            <div className="flex items-center gap-2 text-ember-deep">
              <Trophy className="size-4" aria-hidden="true" />
              <span className="text-[0.68rem] font-semibold tracking-[0.18em] uppercase">
                Achievement
              </span>
            </div>
            <p className="mt-3 font-display text-2xl leading-tight font-semibold text-foreground">
              Finalist
            </p>
            <p className="mt-1 text-sm leading-snug text-muted-foreground">
              Zero to Launch — AI Build Fest 2026
            </p>
          </aside>
        </div>

        <div
          className="rise mt-11 flex flex-wrap items-center gap-3"
          style={{ animationDelay: "480ms" }}
        >
          <Button asChild size="lg" className="rounded-full px-7">
            <a href="#learning">
              What I'm learning
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full px-7">
            <a href="#contact">Get in touch</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
