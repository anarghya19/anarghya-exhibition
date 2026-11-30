import { useEffect, useRef, type CSSProperties } from "react";
import { DashboardPlayback, BeforeAfter, ZoomImage, Wireframe } from "./alchemic-interactions";
import "./alchemic-final.css";
export const alchemicFinalChapters = [
  { id: "overview", navTitle: "Overview", title: "Overview" },
  { id: "context", navTitle: "Context", title: "Context" },
  { id: "problem", navTitle: "Problem", title: "Problem" },
  { id: "approach", navTitle: "Approach", title: "Approach" },
  { id: "auto-insights", navTitle: "Auto-Insights", title: "Auto-Insights" },
  { id: "deck", navTitle: "Deck", title: "Deck" },
  { id: "results", navTitle: "Results", title: "Results" },
  { id: "next", navTitle: "What’s next", title: "What’s next" },
  { id: "learnings", navTitle: "Learnings", title: "Learnings" },
];
export function AlchemicFinalStory() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in", "go");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 },
    );
    host.current?.querySelectorAll(".rv,.reveal,.anat,.issue,.fig,.gauge,.sq").forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return (
    <div ref={host} className="alchemic-editorial alchemic-final" id="case-study-content">
      <svg
        width={"0"}
        height={"0"}
        style={{ position: "absolute" } as CSSProperties}
        aria-hidden={"true"}
      >
        <defs>
          <symbol id={"alchemic-final-i-mic"} viewBox={"0 0 24 24"}>
            <rect x={"9"} y={"3"} width={"6"} height={"11"} rx={"3"}></rect>
            <path d={"M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"}></path>
          </symbol>
          <symbol id={"alchemic-final-i-spark"} viewBox={"0 0 24 24"}>
            <path d={"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"}></path>
            <path d={"M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z"}></path>
          </symbol>
          <symbol id={"alchemic-final-i-dash"} viewBox={"0 0 24 24"}>
            <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"}></rect>
            <path d={"M3 9h18M9 9v11M12 13h6M12 16h4"}></path>
          </symbol>
          <symbol id={"alchemic-final-i-target"} viewBox={"0 0 24 24"}>
            <circle cx={"12"} cy={"12"} r={"8"}></circle>
            <circle cx={"12"} cy={"12"} r={"4"}></circle>
            <circle cx={"12"} cy={"12"} r={".6"}></circle>
          </symbol>
          <symbol id={"alchemic-final-i-mega"} viewBox={"0 0 24 24"}>
            <path d={"M3 10v4h4l7 4V6L7 10z"}></path>
            <path d={"M17 9a4 4 0 0 1 0 6M7 14l1 5h3l-1-4"}></path>
          </symbol>
          <symbol id={"alchemic-final-i-chart"} viewBox={"0 0 24 24"}>
            <path d={"M4 20V4M4 20h16"}></path>
            <rect x={"7"} y={"12"} width={"3"} height={"5"}></rect>
            <rect x={"12"} y={"8"} width={"3"} height={"9"}></rect>
            <rect x={"17"} y={"5"} width={"3"} height={"12"}></rect>
          </symbol>
          <symbol id={"alchemic-final-i-search"} viewBox={"0 0 24 24"}>
            <circle cx={"11"} cy={"11"} r={"6"}></circle>
            <path d={"M20 20l-4.5-4.5"}></path>
          </symbol>
          <symbol id={"alchemic-final-i-hash"} viewBox={"0 0 24 24"}>
            <path d={"M5 20h14M7 16V9M12 16V5M17 16v-4"}></path>
          </symbol>
          <symbol id={"alchemic-final-i-check"} viewBox={"0 0 24 24"}>
            <path d={"M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"}></path>
            <path d={"M9 12l2 2 4-4"}></path>
          </symbol>
          <symbol id={"alchemic-final-i-clip"} viewBox={"0 0 24 24"}>
            <rect x={"5"} y={"4"} width={"14"} height={"17"} rx={"2"}></rect>
            <path d={"M9 4V3h6v1M9 10h6M9 14h6M9 18h3"}></path>
          </symbol>
          <symbol id={"alchemic-final-i-pen"} viewBox={"0 0 24 24"}>
            <path d={"M4 20l4-1 11-11-3-3L5 16z"}></path>
            <path d={"M14 7l3 3"}></path>
          </symbol>
          <symbol id={"alchemic-final-i-timer"} viewBox={"0 0 24 24"}>
            <circle cx={"12"} cy={"13"} r={"8"}></circle>
            <path d={"M12 9v4l3 2M9 2h6"}></path>
          </symbol>
          <symbol id={"alchemic-final-i-flask"} viewBox={"0 0 24 24"}>
            <path
              d={"M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3"}
            ></path>
            <path d={"M7 15h10"}></path>
          </symbol>
          <symbol id={"alchemic-final-i-brief"} viewBox={"0 0 24 24"}>
            <rect x={"3"} y={"7"} width={"18"} height={"13"} rx={"2"}></rect>
            <path d={"M9 7V5h6v2M3 12h18"}></path>
          </symbol>
        </defs>
      </svg>

      <section className={"band"} id={"case-alchemic-overview"}>
        <div className={"wrap"}>
          <p className={"eye"}>{"Overview"}</p>
          <div className={"ovr"}>
            <div className={"ocard"}>
              <small>{"The product"}</small>
              <p>
                {"Alchemic is an "}
                <b>{"AI consumer-research platform"}</b>
                {
                  ". It interviews consumers and turns their answers into findings that teams explore in a dashboard."
                }
              </p>
            </div>
            <div className={"ocard me"}>
              <small>{"My role"}</small>
              <p>{"I redesigned two modules of that dashboard:"}</p>
              <div className={"mods"}>
                <div>
                  <span className={"mod ai"}>{"Auto-Insights"}</span>
                  <span>{"AI-generated findings to explore"}</span>
                </div>
                <div>
                  <span className={"mod dk"}>{"Deck"}</span>
                  <span>{"The research report teams read and share"}</span>
                </div>
              </div>
            </div>
          </div>
          <p className={"eye two"}>{"Impact"}</p>
          <div className={"kpis"}>
            <div className={"kpi"}>
              <span className={"mod ai"}>{"Auto-Insights"}</span>
              <strong>{"61% faster"}</strong>
              <p>{"to answer a question from a finding"}</p>
              <small>{"135s → 53s"}</small>
            </div>
            <div className={"kpi"}>
              <span className={"mod dk"}>{"Deck"}</span>
              <strong>{"71% faster"}</strong>
              <p>{"to answer a question from the report"}</p>
              <small>{"100s → 29s"}</small>
            </div>
            <div className={"kpi"}>
              <span className={"mod dk"}>{"Deck"}</span>
              <strong>{"48% fewer"}</strong>
              <p>{"scrolls for the same task"}</p>
              <small>{"300 → 156"}</small>
            </div>
          </div>
          <p className={"small"}>
            {"Old vs new version, tested with 3 professionals. "}
            <a href={"#case-alchemic-results"}>{"See evaluation ↓"}</a>
          </p>
        </div>
      </section>

      <section className={"band cream"} id={"case-alchemic-context"}>
        <div className={"wrap"}>
          <p className={"eye"}>{"Where my work sits"}</p>
          <h2>{"The research was done. Using it was the hard part."}</h2>
          <ol className={"pipe"}>
            <li>
              <svg className={"ic"}>
                <use href={"#alchemic-final-i-mic"}></use>
              </svg>
              <small>{"01"}</small>
              <strong>{"Collect"}</strong>
              <span>{"Consumer interviews"}</span>
            </li>
            <li>
              <svg className={"ic"}>
                <use href={"#alchemic-final-i-spark"}></use>
              </svg>
              <small>{"02"}</small>
              <strong>{"Analyse"}</strong>
              <span>{"AI synthesis"}</span>
            </li>
            <li className={"mine"}>
              <span className={"hand note"}>{"my scope ↓"}</span>
              <svg className={"ic"}>
                <use href={"#alchemic-final-i-dash"}></use>
              </svg>
              <small>{"03"}</small>
              <strong>{"Consume"}</strong>
              <span>{"Dashboard for brand teams"}</span>
            </li>
            <li>
              <svg className={"ic"}>
                <use href={"#alchemic-final-i-target"}></use>
              </svg>
              <small>{"04"}</small>
              <strong>{"Act"}</strong>
              <span>{"Business decisions"}</span>
            </li>
          </ol>
          <div className={"block"}>
            <p className={"eye sub"}>{"Where I started"}</p>
            <h3>{"The two modules before the redesign."}</h3>
            <div className={"before2"}>
              <figure>
                <span className={"mod ai"}>{"Auto-Insights"}</span>
                <ZoomImage
                  className={"shot zoom"}
                  src={"/assets/alchemic-final/24fbf0dff629e252.webp"}
                  width={"1108"}
                  height={"621"}
                  loading={"lazy"}
                  alt={"Original Auto-Insights: findings written as long text"}
                />
                <figcaption>{"Findings written as long paragraphs"}</figcaption>
              </figure>
              <figure>
                <span className={"mod dk"}>{"Deck"}</span>
                <ZoomImage
                  className={"shot zoom"}
                  src={"/assets/alchemic-final/5da35df40224604e.webp"}
                  width={"979"}
                  height={"612"}
                  loading={"lazy"}
                  alt={"Original Deck: one continuous report"}
                />
                <figcaption>{"One continuous report"}</figcaption>
              </figure>
            </div>
          </div>
          <div className={"block"}>
            <p className={"eye sub"}>{"Who uses it"}</p>
            <div className={"who"}>
              <div className={"people"}>
                <div className={"person"}>
                  <svg className={"ic"}>
                    <use href={"#alchemic-final-i-mega"}></use>
                  </svg>
                  <div>
                    <b>{"Brand managers"}</b>
                    <span>{"Use findings for brand decisions"}</span>
                  </div>
                </div>
                <div className={"person"}>
                  <svg className={"ic"}>
                    <use href={"#alchemic-final-i-chart"}></use>
                  </svg>
                  <div>
                    <b>{"Insights teams"}</b>
                    <span>{"Structure and share research"}</span>
                  </div>
                </div>
              </div>
              <div className={"qs"}>
                <div className={"q"}>
                  <em>
                    <svg className={"ic"}>
                      <use href={"#alchemic-final-i-search"}></use>
                    </svg>
                    {"Find"}
                  </em>
                  {"“What did consumers say about delivery?”"}
                </div>
                <div className={"q"}>
                  <em>
                    <svg className={"ic"}>
                      <use href={"#alchemic-final-i-hash"}></use>
                    </svg>
                    {"Interpret"}
                  </em>
                  {"“How common was that concern?”"}
                </div>
                <div className={"q"}>
                  <em>
                    <svg className={"ic"}>
                      <use href={"#alchemic-final-i-check"}></use>
                    </svg>
                    {"Verify"}
                  </em>
                  {"“What evidence supports this?”"}
                </div>
              </div>
            </div>
          </div>
          <div className={"block"}>
            <p className={"eye sub"}>{"How the project ran"}</p>
            <h3>{"Audit first, test at the end."}</h3>
            <ol className={"flow"}>
              <li>
                <svg className={"ic"}>
                  <use href={"#alchemic-final-i-clip"}></use>
                </svg>
                <b>{"Audit"}</b>
                <span>
                  {
                    "A startup timeline left no room for user research, so I audited the live product."
                  }
                </span>
              </li>
              <li>
                <svg className={"ic"}>
                  <use href={"#alchemic-final-i-pen"}></use>
                </svg>
                <b>{"Redesign"}</b>
                <span>{"Iterated with the Director of Insights and engineers."}</span>
              </li>
              <li>
                <svg className={"ic"}>
                  <use href={"#alchemic-final-i-timer"}></use>
                </svg>
                <b>{"Test"}</b>
                <span>{"Compared old vs new with 3 professionals."}</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className={"band"} id={"case-alchemic-problem"}>
        <div className={"wrap"}>
          <p className={"eye"}>{"Understanding the problem · Audit"}</p>
          <h2>{"The findings were there. Getting to them took work."}</h2>
          <p>
            {"I audited both modules against the three things users do: "}
            <b>{"find, interpret, verify."}</b>
          </p>
          <div className={"chap"}>
            <span className={"cnum"}>{"Audit 01"}</span>
            <h3>{"Auto-Insights"}</h3>
          </div>
          <div className={"issue"}>
            <figure>
              <ZoomImage
                className={"shot zoom"}
                src={"/assets/alchemic-final/bdb7a81c4e803667.webp"}
                width={"1190"}
                height={"694"}
                loading={"lazy"}
                alt={"Original Auto-Insights entry, markers 1 and 4"}
              />
              <figcaption className={"hint"}>{"tap to enlarge ↗"}</figcaption>
            </figure>
            <div className={"notes"}>
              <div className={"n"}>
                <i>{"1"}</i>
                <div>
                  <h4>
                    {"The overview comes first "}
                    <em className={"tg"}>{"Find"}</em>
                  </h4>
                  <p>{"Objectives sit above every finding."}</p>
                </div>
              </div>
              <div className={"n"}>
                <i>{"4"}</i>
                <div>
                  <h4>
                    {"Tabs name modules, not topics "}
                    <em className={"tg"}>{"Find"}</em>
                  </h4>
                  <p>{"No way to jump to a topic like delivery."}</p>
                </div>
              </div>
            </div>
          </div>
          <div className={"issue"}>
            <figure>
              <ZoomImage
                className={"shot zoom"}
                src={"/assets/alchemic-final/e334204ad7437026.webp"}
                width={"1163"}
                height={"490"}
                loading={"lazy"}
                alt={"Original generated finding, markers 2 and 3"}
              />
              <figcaption className={"hint"}>{"tap to enlarge ↗"}</figcaption>
            </figure>
            <div className={"notes"}>
              <div className={"n"}>
                <i>{"2"}</i>
                <div>
                  <h4>
                    {"The takeaway is buried "}
                    <em className={"tg"}>{"Interpret"}</em>
                  </h4>
                  <p>{"The point hides in long prose."}</p>
                </div>
              </div>
              <div className={"n"}>
                <i>{"3"}</i>
                <div>
                  <h4>
                    {"Numbers hide in sentences "}
                    <em className={"tg"}>{"Interpret"}</em>
                  </h4>
                  <p>{"“19 of 24” sits mid-paragraph."}</p>
                </div>
              </div>
            </div>
          </div>
          <div className={"chap"}>
            <span className={"cnum"}>{"Audit 02"}</span>
            <h3>{"Deck"}</h3>
          </div>
          <div className={"issue"}>
            <figure>
              <ZoomImage
                className={"shot zoom"}
                src={"/assets/alchemic-final/62acb919c8d6020e.webp"}
                width={"1187"}
                height={"690"}
                loading={"lazy"}
                alt={"Original continuous Deck report, markers 1 and 2"}
              />
              <figcaption className={"hint"}>{"tap to enlarge ↗"}</figcaption>
            </figure>
            <div className={"notes"}>
              <div className={"n"}>
                <i>{"1"}</i>
                <div>
                  <h4>
                    {"The report has no map "}
                    <em className={"tg"}>{"Find"}</em>
                  </h4>
                  <p>{"One topic means scanning everything."}</p>
                </div>
              </div>
              <div className={"n"}>
                <i>{"2"}</i>
                <div>
                  <h4>
                    {"Insights read as essays "}
                    <em className={"tg"}>{"Interpret"}</em>
                  </h4>
                  <p>{"Paragraphs of interpretation per finding."}</p>
                </div>
              </div>
            </div>
          </div>
          <div className={"issue"}>
            <figure>
              <ZoomImage
                className={"shot zoom"}
                src={"/assets/alchemic-final/ebca750623c60719.webp"}
                width={"1157"}
                height={"877"}
                loading={"lazy"}
                alt={"Original separate evidence page, markers 3 and 4"}
              />
              <figcaption className={"hint"}>{"tap to enlarge ↗"}</figcaption>
            </figure>
            <div className={"notes"}>
              <div className={"n"}>
                <i>{"3"}</i>
                <div>
                  <h4>
                    {"Evidence lives elsewhere "}
                    <em className={"tg"}>{"Verify"}</em>
                  </h4>
                  <p>{"Checking a claim means leaving the report."}</p>
                </div>
              </div>
              <div className={"n"}>
                <i>{"4"}</i>
                <div>
                  <h4>
                    {"Counts sit apart from claims "}
                    <em className={"tg"}>{"Interpret"}</em>
                  </h4>
                  <p>{"The claim and its numbers are never seen together."}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={"band cream statement"} aria-label={"Audit synthesis"}>
        <div className={"wrap"}>
          <p className={"hand"}>{"what the audit added up to"}</p>
          <h2>{"The problem was access to information, not a shortage of it."}</h2>
        </div>
      </section>

      <section className={"band"} id={"case-alchemic-approach"}>
        <div className={"wrap"}>
          <p className={"eye"}>{"How I approached it"}</p>
          <h2>{"Simplify access, not the research itself."}</h2>
          <p>
            {"Nothing was removed. "}
            <b>{"I changed what is visible at each step."}</b>
          </p>
          <div className={"principles"}>
            <div className={"pr"}>
              <b>{"01"}</b>
              <h4>{"Retrieval"}</h4>
              <p>{"Find and revisit findings."}</p>
            </div>
            <div className={"pr"}>
              <b>{"02"}</b>
              <h4>{"Hierarchy"}</h4>
              <p>{"Takeaway before detail."}</p>
            </div>
            <div className={"pr"}>
              <b>{"03"}</b>
              <h4>{"Interpretation"}</h4>
              <p>{"Numbers easy to compare."}</p>
            </div>
            <div className={"pr ink"}>
              <b>{"04"}</b>
              <h4>{"Continuity"}</h4>
              <p>{"Evidence beside the finding."}</p>
            </div>
          </div>
          <div className={"map"}>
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

      <section className={"band cream"} id={"case-alchemic-auto-insights"}>
        <div className={"wrap"}>
          <p className={"eye"}>{"The redesign · 1 of 2"}</p>
          <h2 className={"modh"}>
            <span className={"mod ai"}>{"Auto-Insights"}</span>
            {"From generated text to findings you can explore."}
          </h2>
          <ol className={"road"}>
            <li>
              <a href={"#case-alchemic-ai-1"}>{"Layout explorations"}</a>
            </li>
            <li>
              <a href={"#case-alchemic-ai-2"}>{"Information hierarchy"}</a>
            </li>
            <li>
              <a href={"#case-alchemic-ai-3"}>{"Retrieval"}</a>
            </li>
            <li>
              <a href={"#case-alchemic-ai-4"}>{"Decisions"}</a>
            </li>
            <li>
              <a href={"#case-alchemic-ai-5"}>{"Final experience"}</a>
            </li>
          </ol>
          <div className={"block"} id={"case-alchemic-ai-1"}>
            <p className={"st"}>
              <span>{"01"}</span>
              {"Layout explorations"}
            </p>
            <h3>{"Three layouts for one finding."}</h3>
            <div className={"iters"}>
              <div className={"it"}>
                <Wireframe
                  recipe={
                    "b8,8,144,84;t16,16,90;f16,26,100,6;f16,36,78,6;f16,46,58,6;f16,56,42,6;b16,68,62,16;b84,68,60,16;t20,76,40;t88,76,40"
                  }
                />
                <small>{"Iteration 1"}</small>
                <h4>{"Everything on the card"}</h4>
                <p>{"Too long to compare two findings."}</p>
              </div>
              <div className={"it"}>
                <Wireframe
                  recipe={
                    "b8,8,144,12;t14,14,70;b8,24,144,40;f16,32,90,5;f16,41,66,5;t16,54,100;b8,68,144,10;t14,73,60;b8,82,144,10;t14,87,80"
                  }
                />
                <small>{"Iteration 2"}</small>
                <h4>{"Expand inline"}</h4>
                <p>{"Opening one pushed the list out of view."}</p>
              </div>
              <div className={"it final"}>
                <Wireframe
                  recipe={
                    "b8,8,70,16;t14,16,46;k8,28,70,16;b8,48,70,16;t14,56,50;b8,68,70,16;t14,76,40;b86,8,66,84;t92,16,40;f92,28,50,6;f92,38,40,6;f92,48,30,6;b92,62,54,22;t96,72,40"
                  }
                />
                <small>{"Shipped"}</small>
                <h4>{"List + detail drawer"}</h4>
                <p>{"The list stays put; detail opens in a drawer."}</p>
              </div>
            </div>
          </div>
          <div className={"block"} id={"case-alchemic-ai-2"}>
            <p className={"st"}>
              <span>{"02"}</span>
              {"Information hierarchy"}
            </p>
            <h3>{"Finding, data and conclusion, always in that order."}</h3>
            <BeforeAfter
              before={{
                src: "/assets/alchemic-final/24fbf0dff629e252.webp",
                alt: "Before: finding as descriptive text",
              }}
              after={{
                src: "/assets/alchemic-final/5a6dd6b964e2df7a.webp",
                alt: "After: structured analytical card",
              }}
              beforeLabel={"Before"}
              afterLabel={"After"}
              aspect={"1172/741"}
            />
            <div className={"anat"}>
              <div className={"in"}>
                <ZoomImage
                  className={"zoom"}
                  src={"/assets/alchemic-final/48e9870a99bfe45c.webp"}
                  width={"1137"}
                  height={"468"}
                  loading={"lazy"}
                  alt={"Analytical card with numbered parts"}
                />
                <span className={"mk"} style={{ left: "60%", top: "22%" } as CSSProperties}>
                  {"1"}
                </span>
                <span className={"mk"} style={{ left: "36%", top: "47%" } as CSSProperties}>
                  {"2"}
                </span>
                <span className={"mk"} style={{ left: "27.5%", top: "61%" } as CSSProperties}>
                  {"3"}
                </span>
                <span className={"mk"} style={{ left: "69.4%", top: "39%" } as CSSProperties}>
                  {"4"}
                </span>
              </div>
            </div>
            <div className={"legend4"}>
              <div>
                <span className={"mk"}>{"1"}</span>
                <span>
                  <b>{"Headline + verified tag"}</b>
                </span>
              </div>
              <div>
                <span className={"mk"}>{"2"}</span>
                <span>
                  <b>{"Source question"}</b>
                </span>
              </div>
              <div>
                <span className={"mk"}>{"3"}</span>
                <span>
                  <b>{"Response bars"}</b>
                  {"% and count together"}
                </span>
              </div>
              <div>
                <span className={"mk"}>{"4"}</span>
                <span>
                  <b>{"Key conclusion"}</b>
                  {"Kept apart"}
                </span>
              </div>
            </div>
          </div>
          <div className={"block"} id={"case-alchemic-ai-3"}>
            <p className={"st"}>
              <span>{"03"}</span>
              {"Retrieval"}
            </p>
            <h3>{"Get back to a finding by topic."}</h3>
            <p>{"Search, theme folders and verified-response filters."}</p>
            <ZoomImage
              className={"shot zoom"}
              style={{ marginTop: "20px" } as CSSProperties}
              src={"/assets/alchemic-final/29455d563521f1f0.webp"}
              width={"1172"}
              height={"245"}
              loading={"lazy"}
              alt={"Saved insights with search and theme filters"}
            />
          </div>
          <div className={"block"} id={"case-alchemic-ai-4"}>
            <p className={"st"}>
              <span>{"04"}</span>
              {"Decisions"}
            </p>
            <div className={"decision"}>
              <h4>{"Compact by default, expanded on demand"}</h4>
              <p>{"Bars first. Analytical detail only when someone asks for it."}</p>
            </div>
            <div className={"decision"}>
              <h4>{"A drawer, not inline detail"}</h4>
              <p>{"One extra click, but the list stays put for comparing."}</p>
            </div>
          </div>
          <div className={"block"} id={"case-alchemic-ai-5"}>
            <p className={"st"}>
              <span>{"05"}</span>
              {"Final experience"}
            </p>
            <h3>{"The shipped flow."}</h3>
            <DashboardPlayback
              label={"Auto-Insights \u00b7 shipped flow"}
              steps={[
                {
                  src: "/assets/alchemic-final/b8bdd93124471aa8.webp",
                  x: 92,
                  y: 54,
                  cap: "Open a finding",
                },
                {
                  src: "/assets/alchemic-final/d2a49c75a08a1d75.webp",
                  x: 95,
                  y: 25,
                  cap: "Drawer slides in",
                  fx: "wipe",
                },
                {
                  src: "/assets/alchemic-final/cbe54f82be3beb21.webp",
                  x: 70,
                  y: 50,
                  cap: "Expanded detail",
                  fx: "fade",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className={"band"} id={"case-alchemic-deck"}>
        <div className={"wrap"}>
          <p className={"eye"}>{"The redesign · 2 of 2"}</p>
          <h2 className={"modh"}>
            <span className={"mod dk"}>{"Deck"}</span>
            {"A research report people can navigate and verify."}
          </h2>
          <ol className={"road"}>
            <li>
              <a href={"#case-alchemic-dk-1"}>{"Layout explorations"}</a>
            </li>
            <li>
              <a href={"#case-alchemic-dk-2"}>{"Wayfinding"}</a>
            </li>
            <li>
              <a href={"#case-alchemic-dk-3"}>{"Narrative hierarchy"}</a>
            </li>
            <li>
              <a href={"#case-alchemic-dk-4"}>{"Contextual evidence"}</a>
            </li>
            <li>
              <a href={"#case-alchemic-dk-5"}>{"Final experience"}</a>
            </li>
          </ol>
          <div className={"block"} id={"case-alchemic-dk-1"}>
            <p className={"st"}>
              <span>{"01"}</span>
              {"Layout explorations"}
            </p>
            <h3>{"Three layouts for moving through a report."}</h3>
            <div className={"iters"}>
              <div className={"it"}>
                <Wireframe
                  recipe={
                    "k8,8,32,10;b44,8,32,10;b80,8,32,10;b116,8,36,10;t12,30,130;t12,40,118;t12,50,132;t12,60,100;t12,70,126;t12,80,90"
                  }
                />
                <small>{"Iteration 1"}</small>
                <h4>{"Chapter tabs on top"}</h4>
                <p>{"Reached chapters, not insights. Scrolled away."}</p>
              </div>
              <div className={"it"}>
                <Wireframe
                  recipe={
                    "k8,8,30,12;b8,24,30,10;b8,38,30,10;b8,52,30,10;b8,66,30,10;t46,14,78;t46,24,88;f46,34,50,10;t46,54,86;t46,64,76;a124,40,148,40;b136,50,16,22"
                  }
                />
                <small>{"Iteration 2"}</small>
                <h4>{"Rail + separate evidence page"}</h4>
                <p>{"Evidence still meant leaving the report."}</p>
              </div>
              <div className={"it final"}>
                <Wireframe
                  recipe={
                    "k8,8,26,10;b14,22,20,7;b14,32,20,7;b8,42,26,10;b14,56,20,7;b14,66,20,7;t42,14,60;f42,24,46,10;t42,42,62;t42,52,56;t42,62,60;b110,8,42,84;f116,14,30,6;b116,26,30,14;b116,44,30,14;b116,62,30,14"
                  }
                />
                <small>{"Shipped"}</small>
                <h4>{"Chapter + insight rail, evidence panel"}</h4>
                <p>{"One click to a finding; evidence opens beside it."}</p>
              </div>
            </div>
          </div>
          <div className={"block"} id={"case-alchemic-dk-2"}>
            <p className={"st"}>
              <span>{"02"}</span>
              {"Wayfinding"}
            </p>
            <h3>{"Jump to a chapter, or straight to one insight."}</h3>
            <p>{"The rail highlights where you are and collapses when you need room."}</p>
            <BeforeAfter
              before={{
                src: "/assets/alchemic-final/5da35df40224604e.webp",
                alt: "Before: Deck as one continuous report",
              }}
              after={{
                src: "/assets/alchemic-final/11dbb3a94f9a9eeb.webp",
                alt: "After: chapter and insight rail",
              }}
              beforeLabel={"Before"}
              afterLabel={"After"}
              aspect={"16/10"}
            />
          </div>
          <div className={"block"} id={"case-alchemic-dk-3"}>
            <p className={"st"}>
              <span>{"03"}</span>
              {"Narrative hierarchy"}
            </p>
            <h3>{"Same four parts, same order, on every card."}</h3>
            <div className={"anat"}>
              <div className={"in"}>
                <ZoomImage
                  className={"zoom"}
                  src={"/assets/alchemic-final/b1483807d2e11571.webp"}
                  width={"918"}
                  height={"284"}
                  loading={"lazy"}
                  alt={"Narrative card with numbered parts"}
                />
                <span className={"mk"} style={{ left: "75%", top: "26%" } as CSSProperties}>
                  {"1"}
                </span>
                <span className={"mk"} style={{ left: "87.5%", top: "39%" } as CSSProperties}>
                  {"2"}
                </span>
                <span className={"mk"} style={{ left: "44%", top: "53%" } as CSSProperties}>
                  {"3"}
                </span>
                <span className={"mk"} style={{ left: "55%", top: "85%" } as CSSProperties}>
                  {"4"}
                </span>
              </div>
            </div>
            <div className={"legend4"}>
              <div>
                <span className={"mk"}>{"1"}</span>
                <span>
                  <b>{"Finding"}</b>
                </span>
              </div>
              <div>
                <span className={"mk"}>{"2"}</span>
                <span>
                  <b>{"Consumer voice"}</b>
                </span>
              </div>
              <div>
                <span className={"mk"}>{"3"}</span>
                <span>
                  <b>{"Evidence access"}</b>
                </span>
              </div>
              <div>
                <span className={"mk"}>{"4"}</span>
                <span>
                  <b>{"Business implication"}</b>
                </span>
              </div>
            </div>
          </div>
          <div className={"block"} id={"case-alchemic-dk-4"}>
            <p className={"st"}>
              <span>{"04"}</span>
              {"Contextual evidence"}
            </p>
            <h3>{"Check the evidence without leaving the report."}</h3>
            <div className={"journey"}>
              <figure>
                <ZoomImage
                  className={"shot zoom"}
                  src={"/assets/alchemic-final/c4d2a150d4e672bf.webp"}
                  width={"1440"}
                  height={"900"}
                  loading={"lazy"}
                  alt={"Before: report"}
                />
                <figcaption>{"Before · report"}</figcaption>
              </figure>
              <div className={"arrow"}>{"→"}</div>
              <figure>
                <ZoomImage
                  className={"shot zoom"}
                  src={"/assets/alchemic-final/44eb14c0f6d889f5.webp"}
                  width={"1440"}
                  height={"900"}
                  loading={"lazy"}
                  alt={"Before: separate evidence page"}
                />
                <figcaption>{"Before · separate evidence page"}</figcaption>
              </figure>
            </div>
            <div className={"ev"}>
              <figure>
                <ZoomImage
                  className={"shot zoom"}
                  src={"/assets/alchemic-final/a9c007f98276a712.webp"}
                  width={"362"}
                  height={"624"}
                  loading={"lazy"}
                  alt={"Evidence panel quotes tab"}
                />
                <figcaption>{"Quotes"}</figcaption>
              </figure>
              <figure>
                <ZoomImage
                  className={"shot zoom"}
                  src={"/assets/alchemic-final/6db34c9233c1fc34.webp"}
                  width={"362"}
                  height={"624"}
                  loading={"lazy"}
                  alt={"Evidence panel themes tab"}
                />
                <figcaption>{"Themes"}</figcaption>
              </figure>
              <figure>
                <ZoomImage
                  className={"shot zoom"}
                  src={"/assets/alchemic-final/0fa561437a1ae64e.webp"}
                  width={"362"}
                  height={"624"}
                  loading={"lazy"}
                  alt={"Evidence panel respondents tab"}
                />
                <figcaption>{"Respondents"}</figcaption>
              </figure>
            </div>
            <p className={"evnote"}>
              <b>{"2 → 0"}</b>
              {" page jumps to check one finding."}
            </p>
            <div className={"decision"}>
              <h4>{"Decision · a side panel, not a separate page"}</h4>
              <p>{"Less space, but the finding stays visible while you verify."}</p>
            </div>
          </div>
          <div className={"block"} id={"case-alchemic-dk-5"}>
            <p className={"st"}>
              <span>{"05"}</span>
              {"Final experience"}
            </p>
            <h3>{"The shipped flow."}</h3>
            <DashboardPlayback
              label={"Deck \u00b7 shipped flow"}
              steps={[
                {
                  src: "/assets/alchemic-final/df1e104342f4db25.webp",
                  x: 40,
                  y: 62,
                  cap: "View evidence",
                },
                {
                  src: "/assets/alchemic-final/1997594139591bb0.webp",
                  x: 85.8,
                  y: 41,
                  cap: "Quotes",
                  fx: "wipe",
                },
                {
                  src: "/assets/alchemic-final/275aca486b992e82.webp",
                  x: 94.1,
                  y: 41,
                  cap: "Themes",
                  fx: "quick",
                },
                {
                  src: "/assets/alchemic-final/a9115ce3f6ee297a.webp",
                  x: 96.9,
                  y: 33,
                  cap: "Respondents",
                  fx: "quick",
                },
              ]}
            />
          </div>
        </div>
      </section>
      <section className={"band cream"} aria-label={"Human–AI interaction"}>
        <div className={"wrap"}>
          <p className={"eye"}>{"Human–AI interaction"}</p>
          <h2>{"A generated finding is not the same as its evidence."}</h2>
          <div className={"layers"}>
            <div>
              <small>{"01"}</small>
              <h4>{"AI interpretation"}</h4>
              <p>{"Finding and conclusion"}</p>
            </div>
            <div>
              <small>{"02"}</small>
              <h4>{"Research patterns"}</h4>
              <p>{"Counts and themes"}</p>
            </div>
            <div>
              <small>{"03"}</small>
              <h4>{"Original material"}</h4>
              <p>{"Quotes and respondents"}</p>
            </div>
            <div>
              <small>{"04"}</small>
              <h4>{"Human judgement"}</h4>
              <p>{"Check sources before acting"}</p>
            </div>
          </div>
        </div>
      </section>

      <section className={"band dark"} id={"case-alchemic-results"}>
        <div className={"wrap"}>
          <p className={"eye"}>{"Evaluation"}</p>
          <h2>{"Old vs new, tested with three professionals."}</h2>
          <div className={"evals"}>
            <div>
              <svg className={"ic"}>
                <use href={"#alchemic-final-i-mega"}></use>
              </svg>
              <b>{"Brand / marketing"}</b>
            </div>
            <div>
              <svg className={"ic"}>
                <use href={"#alchemic-final-i-flask"}></use>
              </svg>
              <b>{"Research"}</b>
            </div>
            <div>
              <svg className={"ic"}>
                <use href={"#alchemic-final-i-brief"}></use>
              </svg>
              <b>{"Business"}</b>
            </div>
          </div>
          <p>
            {
              "Each did the same tasks on both versions. I timed them, counted scrolls and asked how easy it felt."
            }
          </p>
          <div className={"rtable"} role={"table"} aria-label={"Results, old vs new"}>
            <div className={"rh"} role={"row"}>
              <span role={"columnheader"}>{"Measure"}</span>
              <span role={"columnheader"}>{"Old"}</span>
              <span role={"columnheader"}>{"New"}</span>
              <span role={"columnheader"}>{"Change"}</span>
            </div>
            <div role={"row"}>
              <span role={"cell"}>
                <span className={"mod ai"}>{"Auto-Insights"}</span>
                {" Task time"}
              </span>
              <span role={"cell"}>{"135.4s"}</span>
              <span role={"cell"}>{"53.0s"}</span>
              <span role={"cell"} className={"up"}>
                {"61% faster"}
              </span>
            </div>
            <div role={"row"}>
              <span role={"cell"}>
                <span className={"mod dk"}>{"Deck"}</span>
                {" Task time"}
              </span>
              <span role={"cell"}>{"100.1s"}</span>
              <span role={"cell"}>{"29.2s"}</span>
              <span role={"cell"} className={"up"}>
                {"71% faster"}
              </span>
            </div>
            <div role={"row"}>
              <span role={"cell"}>
                <span className={"mod dk"}>{"Deck"}</span>
                {" Scrolls"}
              </span>
              <span role={"cell"}>{"300"}</span>
              <span role={"cell"}>{"156"}</span>
              <span role={"cell"} className={"up"}>
                {"48% fewer"}
              </span>
            </div>
            <div role={"row"}>
              <span role={"cell"}>{"Ease, out of 7"}</span>
              <span role={"cell"}>{"2.1"}</span>
              <span role={"cell"}>{"5.4"}</span>
              <span role={"cell"} className={"up"}>
                {"+3.3"}
              </span>
            </div>
            <div role={"row"}>
              <span role={"cell"}>{"Tasks completed"}</span>
              <span role={"cell"}>{"4 / 9"}</span>
              <span role={"cell"}>{"9 / 9"}</span>
              <span role={"cell"} className={"up"}>
                {"All done"}
              </span>
            </div>
          </div>
          <p className={"small dimsm"}>
            {"Mean times across evaluators. A small walkthrough, so results are directional."}
          </p>
          <div className={"reveal"}>
            <small>{"ONE SURPRISE"}</small>
            <h3>{"Finding a number isn’t the same as reading it right."}</h3>
            <div className={"vs"}>
              <div>
                <strong>{"24"}</strong>
                <span>{"Study size · what they answered"}</span>
              </div>
              <div className={"ok"}>
                <strong>{"19"}</strong>
                <span>{"Finding count · correct answer"}</span>
              </div>
            </div>
            <p>
              {
                "The brand/marketing evaluator was also slower on the new version (75s → 90s). Clearer number labels became my next priority."
              }
            </p>
          </div>
        </div>
      </section>

      <section className={"band"} id={"case-alchemic-next"}>
        <div className={"wrap"}>
          <p className={"eye"}>{"What I’d pitch next"}</p>
          <h2>{"Fix comprehension first, then retrieval at scale."}</h2>
          <div className={"opp"}>
            <div>
              <p className={"eye"} style={{ margin: "0" } as CSSProperties}>
                {"01 · Metric comprehension"}
              </p>
              <h3>{"Separate study size from the finding’s count."}</h3>
              <dl>
                <dt>{"Observed"}</dt>
                <dd>
                  {"An evaluator answered "}
                  <b>{"24 instead of 19"}</b>
                  {"."}
                </dd>
                <dt>{"Pitch"}</dt>
                <dd>
                  {"Show count and denominator beside the title; keep study size in the header; "}
                  <b>{"label numbers, don’t rely on colour."}</b>
                </dd>
              </dl>
            </div>
            <div>
              <div className={"mock"}>
                <div className={"mcard"}>
                  <b>{"Everyday Grocery Shopping"}</b>
                  <br />
                  <span className={"chipx"}>{"Study size · 24 participants"}</span>
                  <hr />
                  <div className={"rowx"}>
                    <span>{"Mentioned this finding"}</span>
                    <b style={{ fontSize: "18px" } as CSSProperties}>{"19 / 24"}</b>
                  </div>
                  <div className={"bar"}>
                    <i></i>
                  </div>
                  <span className={"small"}>{"79% of participants"}</span>
                </div>
              </div>
              <p className={"crit"}>{"Concept. Target: ≥ 90% read the count correctly."}</p>
            </div>
          </div>
          <div className={"opp"}>
            <div>
              <p className={"eye"} style={{ margin: "0" } as CSSProperties}>
                {"02 · Report retrieval"}
              </p>
              <h3>{"Find a remembered idea, not just a chapter."}</h3>
              <dl>
                <dt>{"Observed"}</dt>
                <dd>
                  {"“Scrolling a lot to reach — search can be an option.” — business evaluator"}
                </dd>
                <dt>{"Pitch"}</dt>
                <dd>
                  {"Search inside the report that "}
                  <b>{"jumps straight to the finding."}</b>
                </dd>
              </dl>
            </div>
            <div>
              <div className={"mock"}>
                <div className={"mcard"}>
                  <div className={"search"}>
                    <span>{"loyalty"}</span>
                    <span aria-hidden={"true"}>{"⌕"}</span>
                  </div>
                  <p className={"small"} style={{ margin: "8px 0 0" } as CSSProperties}>
                    {"2 matches in this report"}
                  </p>
                  <div className={"res"}>
                    <small>{"Chapter 04 · Retention"}</small>
                    {"Loyalty grows with flexible rewards"}
                    <span>{"Jump to finding →"}</span>
                  </div>
                  <div className={"res"}>
                    <small>{"Chapter 04 · Subscription"}</small>
                    {"Subscription value and loyalty"}
                    <span>{"Jump to finding →"}</span>
                  </div>
                </div>
              </div>
              <p className={"crit"}>{"Concept. Target: 25% faster retrieval on long reports."}</p>
            </div>
          </div>
        </div>
      </section>

      <section className={"band cream"} id={"case-alchemic-learnings"}>
        <div className={"wrap"}>
          <p className={"eye"}>{"Key learnings"}</p>
          <h2>{"Deciding what to show mattered more than what to remove."}</h2>
          <div className={"learn"}>
            <div>
              <b>{"01"}</b>
              <h4>{"Scannable isn’t understood"}</h4>
              <p>{"Faster to reach didn’t always mean read correctly."}</p>
            </div>
            <div>
              <b>{"02"}</b>
              <h4>{"Work within the product"}</h4>
              <p>{"Keep the analysis; change what each step shows."}</p>
            </div>
            <div>
              <b>{"03"}</b>
              <h4>{"Show evidence, don’t claim accuracy"}</h4>
              <p>{"Sources support judgement; they don’t prove the AI right."}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
