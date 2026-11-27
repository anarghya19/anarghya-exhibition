import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyPage } from "@/components/case-study/case-study-page";
import { getCaseStudy } from "@/data/case-studies";

const study = getCaseStudy("alchemic");

export const Route = createFileRoute("/work/alchemic")({
  head: () => ({ links: [{ rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Caveat:wght@600;700&display=swap" }], meta: [
    { title: study.slug === "onecare" ? "OneCare" : study.title },
    { name: "description", content: study.tagline },
    { property: "og:title", content: `${study.title} — Anarghya` },
    { property: "og:description", content: study.tagline },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: () => <CaseStudyPage study={study} />,
});
