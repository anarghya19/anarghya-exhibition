import { useEffect, useState } from "react";
import type { CaseStudySection } from "@/data/case-studies";

export function CaseStudyTracker({
  slug,
  sections,
}: {
  slug: string;
  sections: CaseStudySection[];
}) {
  const chapters = sections.filter((section) => section.includeInNav !== false);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const update = () => {
      const content = document.getElementById("case-study-content");
      const next = document.getElementById("next-project");
      if (!content || !next) return;
      setVisible(
        content.getBoundingClientRect().top < 200 &&
          (content.querySelector("[data-tracker-end]")?.getBoundingClientRect().top ?? Infinity) > innerHeight &&
          next.getBoundingClientRect().top > innerHeight * 0.62,
      );
      let current = 0;
      chapters.forEach((chapter, index) => {
        if (
          (document.getElementById(`case-${slug}-${chapter.id}`)?.getBoundingClientRect().top ??
            Infinity) <=
          innerHeight * 0.45
        )
          current = index;
      });
      setActive(current);
      setDark(
        document
          .getElementById(`case-${slug}-${chapters[current]?.id}`)
          ?.matches(".dark,.olive,.deep") ?? false,
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [slug, sections]);
  if (!visible) return null;
  return (
    <aside className={`case-study-tracker${dark ? " is-dark" : ""}${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="case-study-tracker-toggle"
        aria-expanded={open}
        aria-controls="case-study-chapters"
        onClick={() => setOpen((value) => !value)}
      >
        {chapters[active]?.navTitle ?? chapters[active]?.title ?? "Chapters"} {open ? "−" : "+"}
      </button>
      <nav id="case-study-chapters" aria-label="Case study sections">
        {chapters.map((chapter, index) => (
          <a
            key={chapter.id}
            href={`#case-${slug}-${chapter.id}`}
            aria-current={active === index ? "location" : undefined}
            onClick={(event) => {
              event.preventDefault();
              setOpen(false);
              const target = document.getElementById(`case-${slug}-${chapter.id}`);
              if (!target) return;
              const header =
                document.querySelector(".case-study-header")?.getBoundingClientRect().height ?? 64;
              const chapterBar = matchMedia("(max-width: 1219px)").matches
                ? document.querySelector(".case-study-tracker")?.getBoundingClientRect().height ?? 0
                : 0;
              window.scrollTo({
                top: target.getBoundingClientRect().top + scrollY - header - chapterBar - 12,
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              });
            }}
          >
            {chapter.navTitle ?? chapter.title}
          </a>
        ))}
      </nav>
    </aside>
  );
}
