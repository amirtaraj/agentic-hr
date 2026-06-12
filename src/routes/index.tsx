import { createFileRoute } from "@tanstack/react-router";
import { AgentPipeline } from "@/components/AgentPipeline";
import { ChatPreview } from "@/components/ChatPreview";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Hero } from "@/components/Hero";
import { StackStrip } from "@/components/StackStrip";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Agentic HR — Multi-Agent Leave & OD Orchestration" },
      {
        name: "description",
        content:
          "An agentic AI HR platform where specialized agents collaborate to validate, route and approve leave and on-duty requests in natural language.",
      },
      { property: "og:title", content: "Agentic HR — Multi-Agent Leave & OD Orchestration" },
      {
        property: "og:description",
        content:
          "Six specialized agents coordinated by LangGraph turn an HR conversation into an end-to-end approved workflow.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <SiteNav />
      <main>
        <Hero />
        <AgentPipeline />
        <ChatPreview />
        <FeatureGrid />
        <StackStrip />
      </main>
      <SiteFooter />
    </div>
  );
}
