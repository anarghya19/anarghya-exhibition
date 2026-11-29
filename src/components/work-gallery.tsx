import { Link } from "@tanstack/react-router";
import { useRef, useState, type KeyboardEvent } from "react";
import "./work-gallery.css";
import "./artwork-frame.css";

type Project = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  href: "/work/giggles" | "/work/alchemic" | "/work/onecare" | "/work/fnp-circle";
  comingSoon?: boolean;
};
type Collection = "Design" | "Research";
const collections: Collection[] = ["Design"];
const design = [
  {
    href: "/work/alchemic",
    title: "Alchemic (Summer Internship)",
    tags: ["AI Insights Platform", "Enterprise UX", "B2B SaaS"],
    description: "Making customer research insights easier for brand teams to navigate.",
  },
  {
    href: "/work/fnp-circle",
    title: "FNP Circle",
    tags: ["E-commerce", "Feature Design"],
    description: "Making it easier for friends to contribute towards a shared gift.",
  },
  {
    href: "/work/ethical-ai",
    title: "Ethical AI",
    tags: ["Human-AI Interaction", "Responsible Design"],
    description: "Designing boundaries for conversational AI, informed by 98 survey responses and 8 interviews.",
  },
  {
    href: "/work/onecare",
    title: "OneCare",
    tags: ["System Design", "Healthcare UX"],
    description: "Building a medical tourism experience from the ground up.",
  },
  {
    href: "/work/giggles",
    title: "Giggles",
    tags: ["Accessibility Design", "Game Design"],
    description: "Designing a tangible game for therapist-led learning.",
  },
];
const research = [
  { title: "AJIO Usability Study", description: "Comparing novice and expert interactions across shopping tasks." },
  { title: "Sign Language Recognition", description: "Research into sign language recognition." },
];

export function WorkGallery({ projects }: { projects: readonly Project[] }) {
  const [selected, setSelected] = useState<Collection>("Design");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % collections.length
        : event.key === "ArrowLeft"
          ? (index + collections.length - 1) % collections.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? collections.length - 1
              : -1;
    if (next < 0) return;
    event.preventDefault();
    setSelected(collections[next]!);
    tabs.current[next]?.focus();
  }
  return (
    <section id="work" className="work-collection" aria-labelledby="selected-work-title">
      <div className="work-collection-wrap">
        <h2 id="selected-work-title">Selected Work</h2>
        {collections.length > 1 && <div className="collection-tabs" role="tablist" aria-label="Work categories">
          {collections.map((collection, index) => (
            <button
              key={collection}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              id={`work-tab-${collection}`}
              role="tab"
              aria-controls="work-projects"
              aria-selected={selected === collection}
              tabIndex={selected === collection ? 0 : -1}
              onClick={() => setSelected(collection)}
              onKeyDown={(event) => navigate(event, index)}
            >
              {collection}
            </button>
          ))}
        </div>}
        <div
          key={selected}
          id="work-projects"
          className="collection-grid"
          role="region"
          aria-labelledby="selected-work-title"
        >
          {selected === "Design"
            ? design.map((item) => {
                if (item.href === "/work/ethical-ai") return (
                  <article key={item.href} className="collection-project collection-project--progress">
                    <div className="collection-frame portfolio-artwork-frame">
                      <span className="collection-shipped collection-progress"><span aria-hidden="true" />Under progress</span>
                      <div className="collection-art collection-ethical-preview">
                        <img src="/assets/ethical-ai-preview.webp" alt="Blurred tablet showing a ChatGPT conversation" loading="lazy" />
                        <span className="collection-completion">Coming soon</span>
                      </div>
                    </div>
                    <div className="collection-project-heading">
                      <h3>{item.title}</h3>
                      <div className="collection-tags" aria-label="Project categories">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                    </div>
                    <p>Designing boundaries for conversational AI, informed by <strong>98 survey responses and 8 interviews.</strong></p>
                  </article>
                );
                const project = projects.find((project) => project.href === item.href);
                if (!project) return null;
                return (
                  <Link key={item.href} className="collection-project" to={project.href}>
                    <div className="collection-frame portfolio-artwork-frame">
                      {item.href === "/work/alchemic" && (
                        <span className="collection-shipped"><span aria-hidden="true" />Shipped live</span>
                      )}
                      <div className="collection-art">
                        <img
                          src={project.image}
                          alt={`${item.title} project cover`}
                          loading="lazy"
                        />
                      </div>
                      {item.href === "/work/fnp-circle" && (
                        <svg className="collection-award" viewBox="119 0 1152 1187" role="img" aria-label="Top Fellow"><image href="/assets/top-fellow-transparent.png" width="1325" height="1187" /></svg>
                      )}
                    </div>
                    <div className="collection-project-heading">
                      <h3>{item.title}</h3>
                      <div className="collection-tags" aria-label="Project categories">
                        {item.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                    <p>{item.description}</p>
                  </Link>
                );
              })
            : research.map((item) => (
                <article key={item.title} className="collection-project">
                  <div className="collection-frame portfolio-artwork-frame">
                    <div className="collection-art">
                      <span className="collection-placeholder">{item.title}</span>
                    </div>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
        </div>
      </div>
    </section>
  );
}
