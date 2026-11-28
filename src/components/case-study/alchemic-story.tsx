import alchemicHero from "../../../assets/project-heroes/alchemic.webp";
import {
  DashboardPlayback,
  BeforeAfter,
  ZoomImage,
  Wireframe,
  TaskPerformanceChart,
  EaseGauge,
  TaskSquares,
} from "./alchemic-interactions";
import "./alchemic-editorial.css";

export const alchemicChapters = [
  { id: "overview", navTitle: "Overview", kicker: "Overview", title: "Overview" },
  { id: "problem", navTitle: "Problem", kicker: "Problem", title: "Problem" },
  { id: "approach", navTitle: "Approach", kicker: "Approach", title: "Approach" },
  {
    id: "auto-insights",
    navTitle: "Auto-Insights",
    kicker: "Auto-Insights",
    title: "Auto-Insights",
  },
  { id: "deck", navTitle: "Deck", kicker: "Deck", title: "Deck" },
  { id: "results", navTitle: "Results", kicker: "Results", title: "Results" },
  { id: "next", navTitle: "What’s next", kicker: "What’s next", title: "What’s next" },
  { id: "learnings", navTitle: "Learnings", kicker: "Learnings", title: "Learnings" },
];

export function AlchemicOpening() {
  return (
    <div className="alchemic-editorial alchemic-opening">
      <header className="editorial-hero">
        <div className="wrap">
          <div className="htop">
            <h1>{"Making AI-generated research easier to find, interpret and verify"}</h1>
            <div className="tags">
              <span className="tag">Enterprise UX</span>
              <span className="tag">B2B SaaS</span>
            </div>
          </div>
          <div className="hgrid">
            <div className="hframe portfolio-artwork-frame">
              <span className="tag live alchemic-hero-shipped">Shipped live · June 2026</span>
              <ZoomImage
                className="zoom"
                src={alchemicHero}
                width="1672"
                height="941"
                alt="Alchemic research report with chapter navigation and supporting evidence on a gold background"
              />
            </div>
            <dl className="meta">
              <div>
                <dt>{"Role"}</dt>
                <dd>{"Product Design Intern"}</dd>
              </div>
              <div>
                <dt>{"Timeline"}</dt>
                <dd>{"May – July 2026"}</dd>
              </div>
              <div>
                <dt>{"Team"}</dt>
                <dd>{"Director of Insights, Marketing Manager, Engineers"}</dd>
              </div>
              <div>
                <dt>{"Scope"}</dt>
                <dd>{"Audit, interaction design, prototyping, evaluation"}</dd>
              </div>
            </dl>
          </div>
        </div>
        <p className="confidentiality-note"><strong>Internal product and client work are confidential.</strong><span>This case study uses dummy data and primarily highlights the design process followed.</span></p>
      </header>
    </div>
  );
}

export function AlchemicStory() {
  return (
    <div className="alchemic-editorial" id="case-study-content">
      <section className="band impact" aria-label="Impact">
        <div className="wrap">
          <p className="eye">{"What is the product"}</p>
          <p className="lead">
            {
              "Alchemic is an AI consumer-research platform: it runs interviews with consumers and turns them into findings that teams explore in a live dashboard. I redesigned the two dashboard modules brand and insights teams work in, "
            }
            <b>{"Auto-Insights"}</b>
            {" and "}
            <b>{"Deck"}</b>
            {
              ", so a finding is quick to locate, its numbers are easy to read, and its evidence is one click away."
            }
          </p>
          <p className="eye two">{"Impact"}</p>
          <div className="stats">
            <div className="stat">
              <s>{"135.4s"}</s>
              <strong>{"53.0s"}</strong>
              <span>{"Auto-Insights task · 61% faster"}</span>
            </div>
            <div className="stat">
              <s>{"100.1s"}</s>
              <strong>{"29.2s"}</strong>
              <span>{"Deck task · 71% faster"}</span>
            </div>
            <div className="stat">
              <s>{"300"}</s>
              <strong>{"156"}</strong>
              <span>{"Deck scroll events · 48% fewer"}</span>
            </div>
          </div>
          <p className="small">
            {
              "Mean attempt times from a comparative walkthrough with 3 professionals, old vs new version. Full results below."
            }
          </p>
        </div>
      </section>
      <section className="band cream" id="case-alchemic-overview">
        <div className="wrap">
          <p className="eye">{"Overview"}</p>
          <h2>{"The research was done. The dashboard was where teams struggled to use it."}</h2>
          <p>
            {
              "My scope started after the AI had generated findings: the dashboard modules teams use to turn research into decisions. The Director of Insights flagged concerns with Auto-Insights and how findings read in Deck. With a startup timeline, "
            }
            <b>{"a focused audit of the existing product came first."}</b>
          </p>
          <ol className="pipe">
            <li>
              <small>{"01"}</small>
              <strong>{"Collect"}</strong>
              <span>{"Consumer interviews"}</span>
            </li>
            <li>
              <small>{"02"}</small>
              <strong>{"Analyse"}</strong>
              <span>{"AI synthesis"}</span>
            </li>
            <li className="mine">
              <span className="hand note">{"my scope ↓"}</span>
              <small>{"03"}</small>
              <strong>{"Consume"}</strong>
              <span>{"Dashboard for brand teams"}</span>
            </li>
            <li>
              <small>{"04"}</small>
              <strong>{"Act"}</strong>
              <span>{"Business decisions"}</span>
            </li>
          </ol>
          <div className="readers">
            <div>
              <h4>{"Who reads these reports"}</h4>
              <p>
                <b>{"Brand managers and insights teams"}</b>
                {
                  ", using consumer research to shape positioning, campaigns and product decisions. They open the dashboard with questions like these."
                }
              </p>
            </div>
            <div className="qs">
              <div className="q">{"“What did consumers say about delivery?”"}</div>
              <div className="q">{"“How common was that concern?”"}</div>
              <div className="q">{"“What evidence supports this recommendation?”"}</div>
            </div>
          </div>
        </div>
      </section>
      <section className="band" id="case-alchemic-problem">
        <div className="wrap">
          <p className="eye">{"Understanding the problem"}</p>
          <h2>{"The findings were there. Getting to them took work."}</h2>
          <p>
            {"I audited both modules through three things a brand manager actually does: "}
            <b>{"retrieve a finding, read its count, verify the conclusion."}</b>
          </p>
          <p className="eye sub group">{"Auto-Insights"}</p>
          <div className="issue">
            <figure>
              <ZoomImage
                className="shot zoom"
                src="/assets/alchemic-case/bdb7a81c4e803667.webp"
                width="1190"
                height="694"
                loading="lazy"
                alt="Original Auto-Insights entry, markers 1 and 4"
              />
              <figcaption className="hint">{"tap to enlarge ↗"}</figcaption>
            </figure>
            <div className="notes">
              <div className="n">
                <i>{"1"}</i>
                <div>
                  <h4>{"The overview comes first"}</h4>
                  <p>{"Checking one finding means scrolling past objectives and summaries."}</p>
                </div>
              </div>
              <div className="n">
                <i>{"4"}</i>
                <div>
                  <h4>{"Tabs name modules, not topics"}</h4>
                  <p>{"A remembered concern about delivery has to be hunted down."}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="issue">
            <figure>
              <ZoomImage
                className="shot zoom"
                src="/assets/alchemic-case/e334204ad7437026.webp"
                width="1163"
                height="490"
                loading="lazy"
                alt="Original generated finding, markers 2 and 3"
              />
              <figcaption className="hint">{"tap to enlarge ↗"}</figcaption>
            </figure>
            <div className="notes">
              <div className="n">
                <i>{"2"}</i>
                <div>
                  <h4>{"The takeaway is buried"}</h4>
                  <p>{"Readers wade through prose to see if it answers their question."}</p>
                </div>
              </div>
              <div className="n">
                <i>{"3"}</i>
                <div>
                  <h4>{"Numbers hide in sentences"}</h4>
                  <p>
                    {"“19 of 24” sits mid-paragraph, so findings can’t be compared at a glance."}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <p className="eye sub group">{"Deck"}</p>
          <div className="issue">
            <figure>
              <ZoomImage
                className="shot zoom"
                src="/assets/alchemic-case/62acb919c8d6020e.webp"
                width="1187"
                height="690"
                loading="lazy"
                alt="Original continuous Deck report, markers 1 and 2"
              />
              <figcaption className="hint">{"tap to enlarge ↗"}</figcaption>
            </figure>
            <div className="notes">
              <div className="n">
                <i>{"1"}</i>
                <div>
                  <h4>{"The report has no map"}</h4>
                  <p>
                    {
                      "Asked about one topic mid-meeting, a manager has to scan the whole narrative."
                    }
                  </p>
                </div>
              </div>
              <div className="n">
                <i>{"2"}</i>
                <div>
                  <h4>{"Insights read as essays"}</h4>
                  <p>{"Pulling one useful point means reading paragraphs of interpretation."}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="issue">
            <figure>
              <ZoomImage
                className="shot zoom"
                src="/assets/alchemic-case/ebca750623c60719.webp"
                width="1157"
                height="877"
                loading="lazy"
                alt="Original separate evidence page, markers 3 and 4"
              />
              <figcaption className="hint">{"tap to enlarge ↗"}</figcaption>
            </figure>
            <div className="notes">
              <div className="n">
                <i>{"3"}</i>
                <div>
                  <h4>{"Evidence lives elsewhere"}</h4>
                  <p>{"Checking a claim means leaving the report for a separate page."}</p>
                </div>
              </div>
              <div className="n">
                <i>{"4"}</i>
                <div>
                  <h4>{"Counts sit apart from claims"}</h4>
                  <p>
                    {
                      "The finding has to be held in memory while reading respondent and theme counts."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="band cream statement" aria-label="Audit synthesis">
        <div className="wrap">
          <p className="hand">{"what the audit added up to"}</p>
          <h2>{"The problem was access to information, not a shortage of it."}</h2>
        </div>
      </section>
      <section className="band" id="case-alchemic-approach">
        <div className="wrap">
          <p className="eye">{"How I approached it"}</p>
          <h2>{"Simplify access, not the research itself."}</h2>
          <p>
            {
              "Brand teams still need the full analysis, so removing information wasn’t the answer. "
            }
            <b>{"The redesign kept everything and changed what was visible at each step."}</b>
          </p>
          <div className="principles">
            <div className="pr">
              <b>{"01"}</b>
              <h4>{"Retrieval"}</h4>
              <p>{"Find and revisit relevant findings."}</p>
            </div>
            <div className="pr">
              <b>{"02"}</b>
              <h4>{"Hierarchy"}</h4>
              <p>{"Separate takeaways from detail."}</p>
            </div>
            <div className="pr">
              <b>{"03"}</b>
              <h4>{"Interpretation"}</h4>
              <p>{"Make numbers easy to compare."}</p>
            </div>
            <div className="pr ink">
              <b>{"04"}</b>
              <h4>{"Continuity"}</h4>
              <p>{"Keep findings next to evidence."}</p>
            </div>
          </div>
          <div className="map">
            <div>
              <span>{"Study overview came before findings"}</span>
              <em>{"→"}</em>
              <strong>{"Saved-insights workspace"}</strong>
            </div>
            <div>
              <span>{"Counts and conclusions buried in prose"}</span>
              <em>{"→"}</em>
              <strong>{"Structured analytical cards"}</strong>
            </div>
            <div>
              <span>{"Finding anything meant scrolling"}</span>
              <em>{"→"}</em>
              <strong>{"Chapter + insight navigation"}</strong>
            </div>
            <div>
              <span>{"Evidence opened outside the report"}</span>
              <em>{"→"}</em>
              <strong>{"Contextual evidence panel"}</strong>
            </div>
          </div>
        </div>
      </section>
      <section className="band cream" id="case-alchemic-auto-insights">
        <div className="wrap">
          <p className="eye">{"The redesign · Auto-Insights"}</p>
          <h2>{"From generated text to findings you can explore."}</h2>
          <p>
            {
              "Saved findings sit in one workspace. Open one and a drawer shows its card; switch to "
            }
            <b>{"Expanded"}</b>
            {" for the full analytical breakdown."}
          </p>
          <DashboardPlayback
            label="Auto-Insights · shipped flow"
            steps={[
              {
                src: "/assets/alchemic-case/b8bdd93124471aa8.webp",
                x: 92,
                y: 54,
                cap: "Open a finding",
              },
              {
                src: "/assets/alchemic-case/d2a49c75a08a1d75.webp",
                x: 95,
                y: 25,
                cap: "Drawer slides in",
                fx: "wipe",
              },
              {
                src: "/assets/alchemic-case/cbe54f82be3beb21.webp",
                x: 70,
                y: 50,
                cap: "Expanded detail",
                fx: "fade",
              },
            ]}
          />
          <div className="block">
            <p className="eye sub">{"How I got there"}</p>
            <h3>{"Three layouts for one finding."}</h3>
            <div className="iters">
              <div className="it">
                <Wireframe recipe="b8,8,144,84;t16,16,90;f16,26,100,6;f16,36,78,6;f16,46,58,6;f16,56,42,6;b16,68,62,16;b84,68,60,16;t20,76,40;t88,76,40" />
                <small>{"Iteration 1"}</small>
                <h4>{"Everything on the card"}</h4>
                <p>
                  {
                    "Bars, conclusion, quotes and source all visible. Each finding grew so long that comparing two meant scrolling between them."
                  }
                </p>
              </div>
              <div className="it">
                <Wireframe recipe="b8,8,144,12;t14,14,70;b8,24,144,40;f16,32,90,5;f16,41,66,5;t16,54,100;b8,68,144,10;t14,73,60;b8,82,144,10;t14,87,80" />
                <small>{"Iteration 2"}</small>
                <h4>{"Expand inline"}</h4>
                <p>
                  {
                    "A compact list where a finding opens in place. Opening one pushed the rest of the list out of view."
                  }
                </p>
              </div>
              <div className="it final">
                <Wireframe recipe="b8,8,70,16;t14,16,46;k8,28,70,16;b8,48,70,16;t14,56,50;b8,68,70,16;t14,76,40;b86,8,66,84;t92,16,40;f92,28,50,6;f92,38,40,6;f92,48,30,6;b92,62,54,22;t96,72,40" />
                <small>{"Shipped"}</small>
                <h4>{"Compact list + detail drawer"}</h4>
                <p>
                  {
                    "The list stays put for comparison; depth lives in a drawer with a compact and expanded state."
                  }
                </p>
              </div>
            </div>
          </div>
          <div className="block">
            <p className="eye sub">{"Information hierarchy"}</p>
            <h3>{"Make the finding, the data and the conclusion distinguishable."}</h3>
            <p>
              {"Each finding became a structured card: "}
              <b>{"headline, source question, response bars, key conclusion"}</b>
              {", always in that order."}
            </p>
            <BeforeAfter
              before={{
                src: "/assets/alchemic-case/24fbf0dff629e252.webp",
                width: "1108",
                height: "621",
                loading: "lazy",
                alt: "Before: finding as descriptive text",
              }}
              after={{
                src: "/assets/alchemic-case/5a6dd6b964e2df7a.webp",
                width: "1172",
                height: "741",
                loading: "lazy",
                alt: "After: structured analytical card",
              }}
              beforeLabel="Before"
              afterLabel="After"
              aspect="1172/741"
            />
            <div className="anat">
              <div className="in">
                <ZoomImage
                  className="zoom"
                  src="/assets/alchemic-case/48e9870a99bfe45c.webp"
                  width="1137"
                  height="468"
                  loading="lazy"
                  alt="Analytical card with numbered parts"
                />
                <span className="mk" style={{ left: "60%", top: "22%" }}>
                  {"1"}
                </span>
                <span className="mk" style={{ left: "36%", top: "47%" }}>
                  {"2"}
                </span>
                <span className="mk" style={{ left: "27.5%", top: "61%" }}>
                  {"3"}
                </span>
                <span className="mk" style={{ left: "69.4%", top: "39%" }}>
                  {"4"}
                </span>
              </div>
            </div>
            <div className="legend4">
              <div>
                <span className="mk">{"1"}</span>
                <span>
                  <b>{"Headline + verified tag"}</b>
                  {"The finding and its context."}
                </span>
              </div>
              <div>
                <span className="mk">{"2"}</span>
                <span>
                  <b>{"Source question"}</b>
                  {"What respondents were asked."}
                </span>
              </div>
              <div>
                <span className="mk">{"3"}</span>
                <span>
                  <b>{"Response bars"}</b>
                  {"Percentage and count together."}
                </span>
              </div>
              <div>
                <span className="mk">{"4"}</span>
                <span>
                  <b>{"Key conclusion"}</b>
                  {"Interpretation kept apart."}
                </span>
              </div>
            </div>
          </div>
          <div className="block">
            <p className="eye sub">{"Retrieval"}</p>
            <h3>{"Return to a finding without rereading the study."}</h3>
            <p>
              <b>{"Search, thematic folders and verified-response filters"}</b>
              {" give different ways back into saved research."}
            </p>
            <ZoomImage
              className="shot zoom"
              style={{ marginTop: "20px" }}
              src="/assets/alchemic-case/29455d563521f1f0.webp"
              width="1172"
              height="245"
              loading="lazy"
              alt="Saved insights with search and theme filters"
            />
          </div>
          <div className="block">
            <p className="eye sub">{"Decisions"}</p>
            <div className="decision">
              <div>
                <small>{"DECISION"}</small>
                <h4>{"Compact by default, expanded on demand"}</h4>
              </div>
              <div>
                <p>
                  <b>{"What changed:"}</b>
                  {" cards open with bars only; the expanded state adds analytical attributes."}
                </p>
                <p>
                  <b>{"Why:"}</b>
                  {
                    " showing every attribute by default made the list dense. The expanded state keeps the detail for those who need it."
                  }
                </p>
              </div>
            </div>
            <div className="decision">
              <div>
                <small>{"DECISION"}</small>
                <h4>{"A drawer, not inline detail"}</h4>
              </div>
              <div>
                <p>
                  <b>{"What changed:"}</b>
                  {
                    " source configuration and quotes moved into a drawer instead of expanding inside the list."
                  }
                </p>
                <p>
                  <b>{"Why:"}</b>
                  {
                    " it costs one extra click, but keeps the main list focused on comparing findings."
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="band" id="case-alchemic-deck">
        <div className="wrap">
          <p className="eye">{"The redesign · Deck"}</p>
          <h2>{"A research narrative people can navigate and verify."}</h2>
          <p>
            {"Chapters and insights sit in a navigation rail. Open a finding’s evidence and "}
            <b>{"quotes, themes and respondents appear beside it"}</b>
            {", without leaving the report."}
          </p>
          <DashboardPlayback
            label="Deck · shipped flow"
            steps={[
              {
                src: "/assets/alchemic-case/df1e104342f4db25.webp",
                x: 40,
                y: 62,
                cap: "View evidence",
              },
              {
                src: "/assets/alchemic-case/1997594139591bb0.webp",
                x: 85.8,
                y: 41,
                cap: "Quotes",
                fx: "wipe",
              },
              {
                src: "/assets/alchemic-case/275aca486b992e82.webp",
                x: 94.1,
                y: 41,
                cap: "Themes",
                fx: "quick",
              },
              {
                src: "/assets/alchemic-case/a9115ce3f6ee297a.webp",
                x: 96.9,
                y: 33,
                cap: "Respondents",
                fx: "quick",
              },
            ]}
          />
          <div className="block">
            <p className="eye sub">{"How I got there"}</p>
            <h3>{"Three layouts for moving through a report."}</h3>
            <div className="iters">
              <div className="it">
                <Wireframe recipe="k8,8,32,10;b44,8,32,10;b80,8,32,10;b116,8,36,10;t12,30,130;t12,40,118;t12,50,132;t12,60,100;t12,70,126;t12,80,90" />
                <small>{"Iteration 1"}</small>
                <h4>{"Chapter tabs on top"}</h4>
                <p>
                  {
                    "Tabs reached chapters but not individual insights, and scrolled away with the page."
                  }
                </p>
              </div>
              <div className="it">
                <Wireframe recipe="k8,8,30,12;b8,24,30,10;b8,38,30,10;b8,52,30,10;b8,66,30,10;t46,14,78;t46,24,88;f46,34,50,10;t46,54,86;t46,64,76;a124,40,148,40;b136,50,16,22" />
                <small>{"Iteration 2"}</small>
                <h4>{"Chapter rail, evidence on its own page"}</h4>
                <p>
                  {"Navigation improved, but checking evidence still meant leaving the report."}
                </p>
              </div>
              <div className="it final">
                <Wireframe recipe="k8,8,26,10;b14,22,20,7;b14,32,20,7;b8,42,26,10;b14,56,20,7;b14,66,20,7;t42,14,60;f42,24,46,10;t42,42,62;t42,52,56;t42,62,60;b110,8,42,84;f116,14,30,6;b116,26,30,14;b116,44,30,14;b116,62,30,14" />
                <small>{"Shipped"}</small>
                <h4>{"Chapter + insight rail, evidence panel"}</h4>
                <p>{"One click lands on a finding; its evidence opens beside it."}</p>
              </div>
            </div>
          </div>
          <div className="block">
            <p className="eye sub">{"Wayfinding"}</p>
            <h3>{"Jump to a chapter, or straight to a single insight."}</h3>
            <p>
              {"The rail makes the report’s structure visible, "}
              <b>{"highlights the current chapter or insight while scrolling"}</b>
              {", and collapses when the narrative needs room."}
            </p>
            <BeforeAfter
              before={{
                src: "/assets/alchemic-case/5da35df40224604e.webp",
                width: "979",
                height: "612",
                loading: "lazy",
                alt: "Before: Deck as one continuous report",
              }}
              after={{
                src: "/assets/alchemic-case/11dbb3a94f9a9eeb.webp",
                width: "1152",
                height: "657",
                loading: "lazy",
                alt: "After: chapter and insight rail",
              }}
              beforeLabel="Before · one long report"
              afterLabel="After · chapter + insight rail"
              aspect="16/10"
            />
          </div>
          <div className="block">
            <p className="eye sub">{"Narrative hierarchy"}</p>
            <h3>{"Separate the finding from what it means for the business."}</h3>
            <p>{"Every narrative card holds the same four things in the same order."}</p>
            <div className="anat">
              <div className="in">
                <ZoomImage
                  className="zoom"
                  src="/assets/alchemic-case/b1483807d2e11571.webp"
                  width="918"
                  height="284"
                  loading="lazy"
                  alt="Narrative card with numbered parts"
                />
                <span className="mk" style={{ left: "75%", top: "26%" }}>
                  {"1"}
                </span>
                <span className="mk" style={{ left: "87.5%", top: "39%" }}>
                  {"2"}
                </span>
                <span className="mk" style={{ left: "44%", top: "53%" }}>
                  {"3"}
                </span>
                <span className="mk" style={{ left: "55%", top: "85%" }}>
                  {"4"}
                </span>
              </div>
            </div>
            <div className="legend4">
              <div>
                <span className="mk">{"1"}</span>
                <span>
                  <b>{"Finding"}</b>
                </span>
              </div>
              <div>
                <span className="mk">{"2"}</span>
                <span>
                  <b>{"Consumer voice"}</b>
                </span>
              </div>
              <div>
                <span className="mk">{"3"}</span>
                <span>
                  <b>{"Evidence access"}</b>
                </span>
              </div>
              <div>
                <span className="mk">{"4"}</span>
                <span>
                  <b>{"Business implication"}</b>
                </span>
              </div>
            </div>
          </div>
          <div className="block">
            <p className="eye sub">{"Contextual evidence"}</p>
            <h3>{"Check the evidence without leaving the report."}</h3>
            <div className="journey">
              <figure>
                <ZoomImage
                  className="shot zoom"
                  src="/assets/alchemic-case/c4d2a150d4e672bf.webp"
                  width="1440"
                  height="900"
                  loading="lazy"
                  alt="Before: report"
                />
                <figcaption>{"Before · report"}</figcaption>
              </figure>
              <div className="arrow">{"→"}</div>
              <figure>
                <ZoomImage
                  className="shot zoom"
                  src="/assets/alchemic-case/44eb14c0f6d889f5.webp"
                  width="1440"
                  height="900"
                  loading="lazy"
                  alt="Before: separate evidence page"
                />
                <figcaption>{"Before · separate evidence page, then back"}</figcaption>
              </figure>
            </div>
            <div className="ev">
              <figure>
                <ZoomImage
                  className="shot zoom"
                  src="/assets/alchemic-case/a9c007f98276a712.webp"
                  width="362"
                  height="624"
                  loading="lazy"
                  alt="Evidence panel quotes tab"
                />
                <figcaption>{"Quotes · original consumer language"}</figcaption>
              </figure>
              <figure>
                <ZoomImage
                  className="shot zoom"
                  src="/assets/alchemic-case/6db34c9233c1fc34.webp"
                  width="362"
                  height="624"
                  loading="lazy"
                  alt="Evidence panel themes tab"
                />
                <figcaption>{"Themes · recurring patterns"}</figcaption>
              </figure>
              <figure>
                <ZoomImage
                  className="shot zoom"
                  src="/assets/alchemic-case/0fa561437a1ae64e.webp"
                  width="362"
                  height="624"
                  loading="lazy"
                  alt="Evidence panel respondents tab"
                />
                <figcaption>{"Respondents · participant-linked evidence"}</figcaption>
              </figure>
            </div>
            <p className="evnote">
              <b>{"2 → 0"}</b>
              {
                " separate-page jumps to check one finding. The panel opens beside it and scrolls on its own."
              }
            </p>
          </div>
          <div className="block">
            <p className="eye sub">{"Decisions"}</p>
            <div className="decision">
              <div>
                <small>{"DECISION"}</small>
                <h4>{"A side panel, not a separate page"}</h4>
              </div>
              <div>
                <p>
                  <b>{"What changed:"}</b>
                  {
                    " evidence opens next to the selected finding; panel and report scroll independently."
                  }
                </p>
                <p>
                  <b>{"Why:"}</b>
                  {
                    " a separate page gives more space, but the panel keeps the finding visible during verification."
                  }
                </p>
              </div>
            </div>
          </div>
          <div className="block">
            <p className="eye sub">{"Human–AI interaction"}</p>
            <h3>{"A generated finding is not the same as its evidence."}</h3>
            <div className="layers">
              <div>
                <small>{"01"}</small>
                <h4>{"AI interpretation"}</h4>
                <p>{"Generated finding and conclusion"}</p>
              </div>
              <div>
                <small>{"02"}</small>
                <h4>{"Research patterns"}</h4>
                <p>{"Counts, distribution, themes"}</p>
              </div>
              <div>
                <small>{"03"}</small>
                <h4>{"Original material"}</h4>
                <p>{"Quotes and respondents"}</p>
              </div>
              <div>
                <small>{"04"}</small>
                <h4>{"Human judgement"}</h4>
                <p>{"Inspect sources before using a finding"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="band dark" id="case-alchemic-results">
        <div className="wrap">
          <p className="eye">{"Outcome"}</p>
          <h2>{"Shipped in June. Faster in testing, with one surprise."}</h2>
          <div className="shipped">
            <span className="tag live">{"Shipped live · June 2026"}</span>
            <span>{"The redesigned Auto-Insights and Deck went live during my internship."}</span>
          </div>
          <p>
            {"To measure the difference, three professionals from "}
            <b>{"brand/marketing, research and business"}</b>
            {
              " tried the old and new versions in a timed walkthrough. I logged duration, scroll events, answers and perceived ease."
            }
          </p>
          <div className="nums">
            <div>
              <small>{"Auto-Insights · mean attempt"}</small>
              <s>{"135.4s"}</s>
              <div className="v">
                <strong>{"53.0s"}</strong>
                <span className="delta">{"−61%"}</span>
              </div>
            </div>
            <div>
              <small>{"Deck · mean attempt"}</small>
              <s>{"100.1s"}</s>
              <div className="v">
                <strong>{"29.2s"}</strong>
                <span className="delta">{"−71%"}</span>
              </div>
            </div>
            <div>
              <small>{"Deck · scroll events"}</small>
              <s>{"300"}</s>
              <div className="v">
                <strong>{"156"}</strong>
                <span className="delta">{"−48%"}</span>
              </div>
            </div>
          </div>
          <div className="chart">
            <h4>{"Auto-Insights task · before → after, per evaluator"}</h4>
            <p>{"Seconds to answer. Lower is better."}</p>
            <div className="fig">
              <TaskPerformanceChart />
            </div>
            <div className="legend">
              <span>
                <i style={{ border: "3px solid #6B665D" }}></i>
                {"Before"}
              </span>
              <span>
                <i style={{ background: "var(--project-accent)" }}></i>
                {"After, faster"}
              </span>
              <span>
                <i style={{ background: "var(--ink-3)" }}></i>
                {"After, slower"}
              </span>
            </div>
          </div>
          <div className="ease">
            <div>
              <h4>{"Perceived ease, out of 7"}</h4>
              <div className="gauges">
                <EaseGauge value={2.1} color="var(--ink-3)" label="Before" />
                <EaseGauge value={5.4} color="var(--project-accent)" label="After" />
              </div>
            </div>
            <div>
              <h4>{"Tasks submitted"}</h4>
              <TaskSquares label="Deck tasks" before={2} total={6} />
              <TaskSquares label="All tasks" before={4} total={9} />
            </div>
          </div>
          <div className="testing-reveal">
            <small>{"WHAT TESTING REVEALED"}</small>
            <h3>{"Finding a number isn’t the same as reading it right."}</h3>
            <p>
              {
                "The brand/marketing evaluator answered 24, the study size, instead of 19, the finding’s count, and took longer than before. Study-level and insight-level numbers needed clearer labels. That became the first thing I’d fix next."
              }
            </p>
          </div>
        </div>
      </section>
      <section className="band" id="case-alchemic-next">
        <div className="wrap">
          <p className="eye">{"What I’d pitch next"}</p>
          <h2>{"Fix comprehension first, then retrieval at scale."}</h2>
          <div className="opp">
            <div>
              <p className="eye" style={{ margin: "0" }}>
                {"01 · Metric comprehension"}
              </p>
              <h3>{"Separate the study size from the finding’s count."}</h3>
              <dl>
                <dt>{"Observed"}</dt>
                <dd>
                  {"The brand/marketing evaluator answered "}
                  <b>{"24 instead of 19"}</b>
                  {". The answer was on screen; its context wasn’t clear."}
                </dd>
                <dt>{"Pitch"}</dt>
                <dd>
                  {
                    "Put the finding’s count and denominator beside its title, keep study size in the header, and "
                  }
                  <b>{"label numbers instead of relying on colour."}</b>
                </dd>
                <dt>{"Test"}</dt>
                <dd>
                  {
                    "Users identify finding count, study size and percentage on unfamiliar insights; measure accuracy, first-answer time and count confusion."
                  }
                </dd>
              </dl>
            </div>
            <div>
              <div className="mock">
                <div className="mcard">
                  <b>{"Everyday Grocery Shopping"}</b>
                  <br />
                  <span className="chipx">{"Study size · 24 participants"}</span>
                  <hr />
                  <div className="rowx">
                    <span>{"Mentioned this finding"}</span>
                    <b style={{ fontSize: "18px" }}>{"19 / 24"}</b>
                  </div>
                  <div className="bar">
                    <i></i>
                  </div>
                  <span className="small">{"79% of participants"}</span>
                </div>
              </div>
              <p className="crit">
                {
                  "Concept. Target: ≥ 90% correct count interpretation, no rise in median retrieval time."
                }
              </p>
            </div>
          </div>
          <div className="opp">
            <div>
              <p className="eye" style={{ margin: "0" }}>
                {"02 · Report retrieval"}
              </p>
              <h3>{"Find a remembered idea, not just a remembered chapter."}</h3>
              <dl>
                <dt>{"Observed"}</dt>
                <dd>
                  {"The business evaluator said: "}
                  <b>{"“scrolling a lot to reach — search can be an option.”"}</b>
                </dd>
                <dt>{"Pitch"}</dt>
                <dd>
                  {
                    "Report-scoped search in the chapter rail: match titles and themes, show chapter and snippet, and "
                  }
                  <b>{"jump to the finding without losing your place."}</b>
                </dd>
                <dt>{"Test"}</dt>
                <dd>
                  {
                    "Rail alone vs rail + search on short and long reports; record correct retrieval, time, scrolls and wrong picks."
                  }
                </dd>
              </dl>
            </div>
            <div>
              <div className="mock">
                <div className="mcard">
                  <div className="search">
                    <span>{"loyalty"}</span>
                    <span aria-hidden="true">{"⌕"}</span>
                  </div>
                  <p className="small" style={{ margin: "8px 0 0" }}>
                    {"2 matches in this report"}
                  </p>
                  <div className="res">
                    <small>{"Chapter 04 · Retention"}</small>
                    {"Loyalty grows with flexible rewards"}
                    <span>{"Jump to finding →"}</span>
                  </div>
                  <div className="res">
                    <small>{"Chapter 04 · Subscription"}</small>
                    {"Subscription value and loyalty"}
                    <span>{"Jump to finding →"}</span>
                  </div>
                </div>
              </div>
              <p className="crit">
                {
                  "Concept. Target: 25% lower median retrieval time on long reports, without losing accuracy."
                }
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="band cream" id="case-alchemic-learnings">
        <div className="wrap">
          <p className="eye">{"Key learnings"}</p>
          <h2>{"Deciding what to show mattered more than deciding what to remove."}</h2>
          <div className="learn">
            <div>
              <b>{"01"}</b>
              <h4>{"A scannable screen isn’t an understood one"}</h4>
              <p>
                {
                  "Making findings easier to reach didn’t automatically make them easier to read. Testing showed the gap between finding information and interpreting it correctly."
                }
              </p>
            </div>
            <div>
              <b>{"02"}</b>
              <h4>{"Work within the product, not around it"}</h4>
              <p>
                {
                  "The job wasn’t to strip out analysis brand teams depend on. It was to decide what each step of the research workflow needed to show."
                }
              </p>
            </div>
            <div>
              <b>{"03"}</b>
              <h4>{"Show the evidence, don’t claim the accuracy"}</h4>
              <p>
                {
                  "Quotes, themes and respondents let people inspect a generated finding. That supports judgement; it doesn’t prove the AI is right."
                }
              </p>
            </div>
          </div>
          <details>
            <summary>{"My contribution and collaboration"}</summary>
            <p>
              <b>{"My part:"}</b>
              {
                " focused UX audit, restructuring how information is presented, designing analytical and evidence interactions, and building AI-assisted interactive prototypes, working with insights and engineering stakeholders."
              }
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
