import type { ReactNode } from "react";
import type { CaseStudy } from "@/data/case-studies";
import { ProjectMetadata } from "./project-metadata";

export function ProjectOpening({ study }: { study: CaseStudy }) {
  return (
    <div className="case-editorial-opening">
      <div className="case-opening-top">
        <h1>{study.tagline}</h1>
        <div className="case-opening-tags">
          <span>{study.title}</span>
          <span>{study.projectType}</span>
        </div>
      </div>
      <div className="case-opening-grid">
        <div className="portfolio-artwork-frame case-gallery-frame">
          <img
            className="case-cover"
            src={study.heroImage}
            alt={`${study.title} project cover`}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <ProjectMetadata
          projectType={study.projectType}
          duration={study.duration}
          team={study.team}
          role={study.role}
          roleLabel={study.slug === "giggles" ? "Context" : "Role"}
        />
      </div>
    </div>
  );
}

export function ProjectHero({
  title,
  tagline,
  image,
  children,
}: {
  title: string;
  tagline: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <div className="case-intro">
      {children ?? (
        <>
          <h1>{title}</h1>
          <p className="case-summary">{tagline}</p>
          <div className="portfolio-artwork-frame case-gallery-frame case-gallery-hero-frame">
            <img
              className="case-cover"
              src={image}
              alt={`${title} project cover`}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </>
      )}
    </div>
  );
}
