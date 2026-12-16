import { createFileRoute } from "@tanstack/react-router";

import { ContactSection } from "@/components/contact-section";
import { Hero } from "@/components/hero";
import { LearningSection } from "@/components/learning-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Indronil Bhattacherjee — CSE Undergraduate & AI Builder" },
      {
        name: "description",
        content:
          "Indronil Bhattacherjee is a Computer Science & Engineering undergraduate at Gopalganj Science and Technology University, and a finalist of Zero to Launch — AI Build Fest 2026. Learning AI tools, data science, and prompt writing.",
      },
      { property: "og:title", content: "Indronil Bhattacherjee — CSE Undergraduate & AI Builder" },
      {
        property: "og:description",
        content:
          "Finalist of Zero to Launch — AI Build Fest 2026. Currently learning AI tools, data science, and prompt writing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <LearningSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
