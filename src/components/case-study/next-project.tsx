import { Link } from "@tanstack/react-router";
import type { CaseStudy } from "@/data/case-studies";

const caseStudyPath = {
  onecare: "/work/onecare",
  alchemic: "/work/alchemic",
  giggles: "/work/giggles",
  "fnp-circle": "/work/fnp-circle",
} as const;

const descriptions: Record<string, string> = {
  alchemic: "Making customer research insights easier for brand teams to navigate.",
  "fnp-circle": "Making it easier for friends to contribute towards a shared gift.",
  onecare: "Building a medical tourism experience from the ground up.",
  giggles: "Designing a tangible game for therapist-led learning.",
};

export function LinedUpWork({ studies }: { studies: CaseStudy[] }) {
  return (
    <section
      id="next-project"
      className="lined-work case-gallery-wall case-gallery-bottom"
      aria-labelledby="lined-work-title"
    >
      <div className="case-gallery-noise" aria-hidden="true" />
      <div className="case-gallery-inside">
        <h2 id="lined-work-title">More on Display</h2>
        <div className="lined-work-grid">
          {studies.map((study) => (
            <Link
              key={study.slug}
              to={caseStudyPath[study.slug]}
              className="lined-card"
              aria-label={study.title}
            >
              <div className="portfolio-artwork-frame case-gallery-frame">
                <img
                  className="project-image"
                  src={study.cardImage}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="case-related-description">{descriptions[study.slug]}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
