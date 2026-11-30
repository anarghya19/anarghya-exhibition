import { FnpOpening } from "./fnp-story";
import { FnpFinalStory as FnpStory, fnpFinalChapters as fnpChapters } from "./fnp-final-story";
import { useEffect, useState } from "react";
import { caseStudies, type CaseStudy } from "@/data/case-studies";
import { AlchemicOpening } from "./alchemic-story";
import { AlchemicFinalStory as AlchemicStory, alchemicFinalChapters as alchemicChapters } from "./alchemic-final-story";
import { CaseStudyTracker } from "./case-study-tracker";
import { GigglesStory } from "./giggles-story";
import { CaseStudyContent, SectionDivider } from "./case-study-content";
import { GigglesDivider } from "./giggles-divider";
import { CaseStudyHeader } from "./case-study-header";
import { LinedUpWork } from "./next-project";
import { ProjectBrief } from "./project-brief";
import { ProjectHero, ProjectOpening } from "./project-hero";
import "./case-study-gallery.css";
import "../artwork-frame.css";

/** Replace with the published Giggles Behance case-study URL. */
const GIGGLES_BEHANCE_URL =
  "https://www.behance.net/gallery/256015117/Giggles-A-Tangible-Learning-game";

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 400);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  if (!visible) return null;
  return (
    <button className="case-floating-top" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}>
      <span className="case-floating-top-tooltip" aria-hidden="true">Back to top</span><span className="case-floating-top-arrow" aria-hidden="true">↑</span>
    </button>
  );
}

function BehanceLink({
  href = "https://www.behance.net/gallery/256015779/ONECARE-Medical-Tourism-Platform",
  label = "Read the detailed OneCare case study on Behance",
}: {
  href?: string;
  label?: string;
}) {
  const [hidden, setHidden] = useState(false);
  const [hint, setHint] = useState(true);

  useEffect(() => {
    const section = document.getElementById("next-project");
    const observer = section
      ? new IntersectionObserver(([entry]) => {
          setHidden(entry?.isIntersecting ?? false);
        })
      : null;
    observer?.observe(section!);
    const timer = window.setTimeout(() => setHint(false), 5000);
    return () => {
      observer?.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <p className={hint && !hidden ? "case-behance-hint" : "case-behance-hint is-gone"}>
        view detailed case study
      </p>
      <a
        className={hidden ? "case-behance-fab is-hidden" : "case-behance-fab"}
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
      >
        <span className="case-behance-mark" aria-hidden="true">
          Bē
        </span>
        <span className="case-behance-rest" aria-hidden="true">
          <span className="case-behance-rest-inner">
            Detailed Case Study
            <span className="case-behance-arrow">↗</span>
          </span>
        </span>
      </a>
    </>
  );
}

function linedUpFor(study: CaseStudy) {
  const start = caseStudies.findIndex((item) => item.slug === study.slug);
  return [1, 2, 3].map((step) => caseStudies[(start + step) % caseStudies.length]!);
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  return (
    <article
      className={`case-study-shell${study.slug === "fnp-circle" ? " is-fnp" : ""}${study.slug === "giggles" || study.slug === "onecare" ? " has-editorial-hero" : ""}${study.slug === "alchemic" ? " is-alchemic" : ""}${study.slug === "giggles" ? " is-giggles" : ""}${study.slug === "onecare" ? " is-onecare" : ""}`}
    >
      <CaseStudyHeader />
      <section
        className="case-gallery-wall case-gallery-top"
        aria-label={`${study.title} project introduction`}
      >
        <div className="case-gallery-noise" aria-hidden="true" />
        <div className="case-gallery-inside">
          <ProjectHero title={study.title} tagline={study.tagline} image={study.heroImage}>
            {study.slug === "alchemic" ? (
              <AlchemicOpening />
            ) : study.slug === "fnp-circle" ? (
              <FnpOpening />
            ) : (
              <ProjectOpening study={study} />
            )}
          </ProjectHero>
        </div>
      </section>
      <div className="site-container case-study-body">
        {study.slug === "alchemic" ? (
          <AlchemicStory />
        ) : study.slug === "fnp-circle" ? (
          <FnpStory />
        ) : study.slug === "giggles" ? (
          <>
            <ProjectBrief
              problem={study.problem}
              solution={study.solution}
              visual={study.briefVisual}
              {...(study.briefImage ? { image: study.briefImage } : {})}
              {...(study.briefStatement ? { statement: study.briefStatement } : {})}
              showHeadings={study.showBriefHeadings !== false}
              title="At a glance"
            />
            <GigglesDivider />
            <GigglesStory />
          </>
        ) : (
          <>
            <ProjectBrief
              problem={study.problem}
              solution={study.solution}
              visual={study.briefVisual}
              {...(study.briefImage ? { image: study.briefImage } : {})}
              {...(study.briefStatement ? { statement: study.briefStatement } : {})}
              showHeadings={study.showBriefHeadings !== false}
              {...(study.slug === "onecare"
                ? { title: "At a glance", demoHref: "https://anarghya19.github.io/onecare/" }
                : {})}
            />
            <SectionDivider />
            <CaseStudyContent slug={study.slug} sections={study.sections} />
          </>
        )}
      </div>
      <BackToTop />
      <LinedUpWork studies={linedUpFor(study)} />
      <CaseStudyTracker
        slug={study.slug}
        sections={
          study.slug === "alchemic"
            ? alchemicChapters
            : study.slug === "fnp-circle"
              ? fnpChapters
              : study.sections
        }
      />
      {study.slug === "onecare" ? <BehanceLink /> : null}
      {study.slug === "giggles" ? (
        <BehanceLink
          href={GIGGLES_BEHANCE_URL}
          label="Read the detailed Giggles case study on Behance"
        />
      ) : null}
    </article>
  );
}
