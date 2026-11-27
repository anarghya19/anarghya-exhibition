import { useEffect, useRef } from "react";
import { ZoomImage } from "./alchemic-interactions";
import { FnpFlows, FnpChanges, FnpCount } from "./fnp-interactions";
import "./fnp-editorial.css";
export const fnpChapters = [
  { id: "glance", navTitle: "Overview", title: "Overview" },
  { id: "problem", navTitle: "Problem brief", title: "Problem brief" },
  { id: "approach", navTitle: "Research", title: "Research" },
  { id: "persona", navTitle: "Persona", title: "Persona" },
  { id: "synthesis", navTitle: "Synthesis", title: "Synthesis" },
  { id: "reframe", navTitle: "Problem statement", title: "Problem statement" },
  { id: "ideate", navTitle: "Ideation", title: "Ideation" },
  { id: "design", navTitle: "Final design", title: "Final design" },
  { id: "testing", navTitle: "Usability testing", title: "Usability testing" },
  { id: "next", navTitle: "Next steps", title: "Next steps" },
];
export function FnpOpening() {
  return (
    <div className="fnp-editorial fnp-opening">
      <header className="fnp-hero">
        <div className="wrap">
          <div className="htop">
            <h1>
              {"Adding a new "}
              <em>{"Group Gifting"}</em>
              {" feature on FNP."}
            </h1>
            <div className="tags">
              <span className="tag top">{"★ Top Fellow project · NextLeap"}</span>
              <span className="tag">{"FNP Circle · Let’s make it special. Together!"}</span>
              <span className="tag">{"Mobile · 3 weeks"}</span>
            </div>
          </div>
          <div className="hgrid">
            <div className="trio">
              <img
                src="/assets/fnp-case/a22d006ea58d2978.webp"
                alt="FNP Circle group home showing occasion, budget and contributors"
                width="393"
                height="852"
              />
              <img
                src="/assets/fnp-case/b40d3c4692292f14.webp"
                alt="Decision panel with gift ideas and live vote counts"
                width="393"
                height="852"
              />
              <img
                src="/assets/fnp-case/ab16aa2f51112a4f.webp"
                alt="Payment tab showing each person's share and the group wallet"
                width="393"
                height="852"
              />
              <span className="hand">{"pick · vote · pay, in one place"}</span>
            </div>
            <dl className="meta">
              <div>
                <dt>{"Role"}</dt>
                <dd>{"Product Designer"}</dd>
              </div>
              <div>
                <dt>{"Duration"}</dt>
                <dd>{"3 weeks"}</dd>
              </div>
              <div>
                <dt>{"Type"}</dt>
                <dd>{"UX Research · Feature Design · Product Design"}</dd>
              </div>
              <div>
                <dt>{"Platform"}</dt>
                <dd>{"Mobile"}</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>
    </div>
  );
}
export function FnpStory() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    host.current
      ?.querySelectorAll(".chat,.jm,.rate,.val")
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={host} className="fnp-editorial" id="case-study-content">
      <section className="band impact" id="case-fnp-circle-glance">
        <div className="wrap">
          <p className="eye">{"At a glance"}</p>
          <p className="lead">
            {"FNP Circle is a group-gifting feature concept designed for FNP that brings "}
            <b>{"gift discovery, group decisions, contributions and payment tracking"}</b>
            {
              " into one shared experience. It reduces the back-and-forth of coordinating a group gift while making sure everyone can take part in choosing and contributing."
            }
          </p>
          <p className="eye two">{"The starting point"}</p>
          <p className="" style={{ marginTop: "0" }}>
            {"This project began as a product design challenge during my "}
            <b>{"NextLeap Product Design Fellowship"}</b>
            {". After evaluation by industry mentors, it was selected as a "}
            <b>{"Top Fellow project"}</b>
            {"."}
          </p>
        </div>
      </section>
      <section className="band cream" id="case-fnp-circle-problem">
        <div className="wrap">
          <p className="eye">{"The problem brief"}</p>
          <h2>{"Group gifting sounds simple, until you actually do it!"}</h2>
          <div className="brief">
            <p>
              {
                "People often struggle to coordinate group gifting (birthdays, farewells, weddings) due to "
              }
              <b>{"logistics, uneven contributions and friction in group decisions"}</b>
              {"."}
            </p>
            <p className="small">
              {
                "You are a designer at an e-commerce or gifting platform like Amazon, FNP or Flipkart. What feature would you build to simplify group gifting and improve collaborative checkout flows?"
              }
            </p>
          </div>
          <div className="split block" style={{ marginTop: "40px" }}>
            <div>
              <p style={{ marginTop: "0" }}>
                {
                  "What starts with good intentions can quickly turn into juggling gift suggestions, different opinions, budgets and payment follow-ups, often leaving "
                }
                <b>{"one person to manage it all"}</b>
                {"."}
              </p>
              <h3 style={{ marginTop: "28px" }}>{"Why FNP?"}</h3>
              <p>
                {
                  "Gifting is already at the heart of FNP’s experience. That made it an interesting space to explore how gifting could move from an "
                }
                <b>{"individual purchase to a shared experience"}</b>
                {", without taking users outside the platform."}
              </p>
            </div>
            <div className="chat" aria-label="Example of a messy group chat">
              <div className="bub me">
                <small>{"You"}</small>
                {"Ok guys, Aggy’s bday is on the 21st. Ideas?"}
              </div>
              <div className="bub">
                <small style={{ color: "#B5743B" }}>{"Lisha"}</small>
                {"earbuds? 🎧 amzn.in/d/3xa…"}
              </div>
              <div className="bub">
                <small style={{ color: "#4F6D8F" }}>{"Diya"}</small>
                {"nah perfume is better"}
              </div>
              <div className="bub">
                <small style={{ color: "#8C5A86" }}>{"Karan"}</small>
                {"what’s the budget??"}
              </div>
              <div className="bub me">
                <small>{"You"}</small>
                {"…still waiting on ₹350 from 4 of you 🙃"}
              </div>
            </div>
          </div>
          <div className="hmw">
            <small>{"SO, INITIALLY THE CHALLENGE WAS FRAMED AS"}</small>
            <h3>
              {"How might we make group gifting easier and more organised for everyone on FNP?"}
            </h3>
          </div>
        </div>
      </section>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="fnp-i-users" viewBox="0 0 24 24">
            <circle cx="9" cy="8" r="3.5" />
            <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
            <circle cx="17" cy="9" r="2.6" />
            <path d="M17.5 14.5c2.2.3 3.6 2 4 4.5" />
          </symbol>
          <symbol id="fnp-i-gift" viewBox="0 0 24 24">
            <rect x="3" y="8" width="18" height="13" rx="2" />
            <path d="M3 12h18M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z" />
          </symbol>
          <symbol id="fnp-i-split" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 3.5v17M12 12l6 6" />
          </symbol>
          <symbol id="fnp-i-hand" viewBox="0 0 24 24">
            <path d="M12 3v9M8 6v7M16 6v7M5 11c0 6 3 10 7 10s7-3 7-8" />
          </symbol>
          <symbol id="fnp-i-vote" viewBox="0 0 24 24">
            <path d="M4 20h16M6 20V10h4v10M14 20V4h4v16" />
          </symbol>
          <symbol id="fnp-i-wallet" viewBox="0 0 24 24">
            <rect x="3" y="6" width="18" height="14" rx="2" />
            <path d="M16 13h2M3 10h18" />
          </symbol>
          <symbol id="fnp-i-flag" viewBox="0 0 24 24">
            <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
          </symbol>
          <symbol id="fnp-i-chat" viewBox="0 0 24 24">
            <path d="M4 5h16v11H9l-5 4z" />
          </symbol>
          <symbol id="fnp-i-chart" viewBox="0 0 24 24">
            <path d="M4 20V14M10 20V10M16 20V6" />
            <path d="M4 9l6-4 4 3 6-5" />
          </symbol>
          <symbol id="fnp-i-heart" viewBox="0 0 24 24">
            <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
          </symbol>
        </defs>
      </svg>
      <section className="band" id="case-fnp-circle-approach">
        <div className="wrap">
          <p className="eye">{"Research"}</p>
          <h3 className="hh">{"Goals of my research"}</h3>
          <div className="notes3">
            <div className="sticky">
              <b>{"01"}</b>
              <p>{"Understand the pain points in current group gifting."}</p>
            </div>
            <div className="sticky">
              <b>{"02"}</b>
              <p>{"Streamline the process of planning and contributing to a group gift."}</p>
            </div>
            <div className="sticky">
              <b>{"03"}</b>
              <p>{"Facilitate smoother collaboration & decision-making among contributors."}</p>
            </div>
          </div>
          <h3 className="hh block">{"Assumptions before research"}</h3>
          <ol className="alist">
            <li>
              <i>{"01"}</i>
              <p>{"Initiating and organising a group gift isn’t a major task."}</p>
            </li>
            <li>
              <i>{"02"}</i>
              <p>
                {
                  "Tracking payments and chasing people for money is a hurdle, and people hesitate to ask for their own money back."
                }
              </p>
            </li>
            <li>
              <i>{"03"}</i>
              <p>
                {
                  "Deciding the right gift for a larger group is an issue, as there are a lot of options to choose from."
                }
              </p>
            </li>
            <li>
              <i>{"04"}</i>
              <p>{"If the budget is fixed prior, people pay on time."}</p>
            </li>
          </ol>
          <h3 className="hh block">{"Going ahead with the Double Diamond process"}</h3>
          <figure className="plain">
            <img
              src="/assets/fnp-case/afed328093754b1a.webp"
              alt="Double Diamond: Empathise, Research, Define, then Ideate, Prototype, Validate, iterating between them towards a measurable result"
              width="1526"
              height="590"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section className="band cream" id="case-fnp-circle-research">
        <div className="wrap">
          <p className="eye">{"Secondary research"}</p>
          <h2>{"Reviews, social discussions and blogs kept surfacing the same issues."}</h2>
          <p>
            {
              "I began with secondary research to understand group gifting behaviours, common frustrations and how existing platforms support collaborative gifting. The recurring issues were around inclusivity, gift preferences, contribution confusion and the burden on the organiser."
            }
          </p>
          <div className="ins2">
            <div className="">
              <span className="ci">
                <svg>
                  <use href="#fnp-i-users" />
                </svg>
              </span>
              <div>
                <h4>{"Feeling excluded from gift decisions"}</h4>
                <p>
                  {
                    "When someone is added late or asked to contribute after the decision is made, the contribution feels imposed rather than collaborative."
                  }
                </p>
                <small>{"Source: People.com"}</small>
              </div>
            </div>
            <div className="">
              <span className="ci">
                <svg>
                  <use href="#fnp-i-gift" />
                </svg>
              </span>
              <div>
                <h4>{"Unwanted gifts despite preferences"}</h4>
                <p>
                  {
                    "Even when people know the recipient well, different readings of their likes still lead to gifts that feel unwanted."
                  }
                </p>
                <small>{"Source: Reddit"}</small>
              </div>
            </div>
            <div className="">
              <span className="ci">
                <svg>
                  <use href="#fnp-i-split" />
                </svg>
              </span>
              <div>
                <h4>{"Confusion over contribution amounts"}</h4>
                <p>
                  {
                    "Some expect equal splits, others feel amounts should vary, creating confusion before payment even begins."
                  }
                </p>
                <small>{"Source: Reddit"}</small>
              </div>
            </div>
            <div className="">
              <span className="ci">
                <svg>
                  <use href="#fnp-i-flag" />
                </svg>
              </span>
              <div>
                <h4>{"Organiser struggles to get people on board"}</h4>
                <p>
                  {
                    "When others stay passive, one person has to start the group, push decisions, follow up on payments and make the gift happen."
                  }
                </p>
                <small>{"Source: Miss Manners column"}</small>
              </div>
            </div>
          </div>
          <div className="block">
            <h3 className="hh">{"Competitor analysis"}</h3>
            <p>
              {
                "I compared gifting platforms with payment and expense-sharing tools to see which parts of group gifting they already solve, and where the experience still breaks."
              }
            </p>
            <figure className="plain">
              <ZoomImage
                className="zoom"
                src="/assets/fnp-case/899680e840f4721d.webp"
                alt="Competitor analysis: IGP, Amazon, Woohoo, UPI apps and Splitwise compared on gift discovery, group suggestions, voting, shared contribution, contribution tracking, reminders and end-to-end group gifting"
                width="1128"
                height="542"
                loading="lazy"
              />
            </figure>
            <p className="hand note">
              {
                "existing platforms solve individual parts of group gifting, but planning, decision-making and payments remain disconnected"
              }
            </p>
          </div>
        </div>
      </section>
      <section className="band" id="case-fnp-circle-primary">
        <div className="wrap">
          <p className="eye">{"Primary research"}</p>
          <h2>{"A survey and user interviews, from choosing a gift to chasing payments."}</h2>
          <p>
            {
              "I wanted to understand how people actually experience group gifting, right from choosing a gift together to coordinating contributions and payments."
            }
          </p>
          <div className="stats">
            <div className="stat">
              <FnpCount value={84} />
              <span>{"of users have hurdles in finding the ‘perfect gift’"}</span>
            </div>
            <div className="stat">
              <FnpCount value={72} />
              <span>{"of users have problems with coordination in the group"}</span>
            </div>
            <div className="stat">
              <FnpCount value={60} />
              <span>{"of users have issues with delayed payments and constant follow-ups"}</span>
            </div>
          </div>
          <div className="block">
            <h3 className="hh">{"Who I heard from"}</h3>
            <div className="heard">
              <figure className="">
                <span className="seg">{"18–25 years · Students & early-career professionals"}</span>
                <blockquote>
                  {
                    "It takes so long to agree on one gift. Everyone has different opinions, discussions keep going, and payments often get delayed."
                  }
                </blockquote>
              </figure>
              <figure className="">
                <span className="seg">{"26–32 years · Young to mid working professionals"}</span>
                <blockquote>
                  {
                    "Finding the right gift gets difficult with last-minute suggestions, especially when I’m trying to make sure everyone’s opinion is heard."
                  }
                </blockquote>
              </figure>
            </div>
          </div>
          <div className="block">
            <h3 className="hh">{"Insights from interviews"}</h3>
            <div className="ins2">
              <div className="">
                <span className="ci">
                  <svg>
                    <use href="#fnp-i-vote" />
                  </svg>
                </span>
                <div>
                  <h4>{"Decision-making and agreement on the gift"}</h4>
                  <p>
                    {
                      "Reaching consensus was hard. Differing opinions led to disagreements, and multiple options caused dissatisfaction."
                    }
                  </p>
                </div>
              </div>
              <div className="">
                <span className="ci">
                  <svg>
                    <use href="#fnp-i-wallet" />
                  </svg>
                </span>
                <div>
                  <h4>{"Budget constraints and payment contributions"}</h4>
                  <p>
                    {
                      "Managing budgets and fair contributions was a challenge; financially stable users sometimes had to contribute more."
                    }
                  </p>
                </div>
              </div>
              <div className="">
                <span className="ci">
                  <svg>
                    <use href="#fnp-i-flag" />
                  </svg>
                </span>
                <div>
                  <h4>{"Responsibility of initiating the gift"}</h4>
                  <p>
                    {
                      "Users often felt forced to take charge when no one else contributed ideas, leaving the initiator to handle everything alone."
                    }
                  </p>
                </div>
              </div>
              <div className="">
                <span className="ci">
                  <svg>
                    <use href="#fnp-i-chat" />
                  </svg>
                </span>
                <div>
                  <h4>{"Awkwardness around money requests"}</h4>
                  <p>
                    {
                      "Asking for money felt uncomfortable, especially with repeated requests, despite prior agreements to split the cost."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="block">
            <h3 className="hh">{"Validated assumptions after research"}</h3>
            <ol className="alist val">
              <li>
                <i>{"01"}</i>
                <p>
                  {
                    "Initiating and organising a group gift isn’t a major task; one person can handle it with ease."
                  }
                </p>
                <span className="stamp f">{"WRONG"}</span>
              </li>
              <li>
                <i>{"02"}</i>
                <p>
                  {
                    "Tracking payments and chasing people for money is a hurdle; people hesitate to ask for their own money back."
                  }
                </p>
                <span className="stamp t">{"TRUE"}</span>
              </li>
              <li>
                <i>{"03"}</i>
                <p>
                  {
                    "Deciding the right gift for a larger group is an issue, as there are a lot of options to choose from."
                  }
                </p>
                <span className="stamp t">{"TRUE"}</span>
              </li>
              <li>
                <i>{"04"}</i>
                <p>{"If the budget is fixed prior, people pay on time."}</p>
                <span className="stamp f">{"WRONG"}</span>
              </li>
            </ol>
          </div>
        </div>
      </section>
      <section className="band cream" id="case-fnp-circle-persona">
        <div className="wrap">
          <p className="eye">{"Persona & journey"}</p>
          <h2>{"Where friction builds across the experience."}</h2>
          <p>
            {
              "I brought the research findings together into a persona and mapped her group gifting journey."
            }
          </p>
          <figure className="plain" style={{ marginTop: "28px" }}>
            <img
              src="/assets/fnp-case/abe0cae8a0e519ed.webp"
              alt="Persona: Tara Jain, 24, interior designer from Bengaluru. Bio, personality traits, needs and pain points"
              width="1347"
              height="822"
              loading="lazy"
            />
          </figure>
          <h3 className="hh block">{"User journey map"}</h3>
          <div className="jm" id="jm">
            <div className="jin">
              <div className="jrow">
                <em>{"Stage"}</em>
                <div className="jhead">
                  <div>{"Initiation"}</div>
                  <div>{"Ideation"}</div>
                  <div className="hot">{"Disagreement"}</div>
                  <div>{"Finalisation"}</div>
                  <div className="hot">{"Covering"}</div>
                  <div>{"Post-gifting"}</div>
                </div>
              </div>
              <div className="jrow">
                <em>{"Actions"}</em>
                <div className="jthink">
                  <div>{"Creates a WhatsApp group and starts organising a group gift."}</div>
                  <div>{"Asks for gift ideas; gets links from multiple platforms."}</div>
                  <div>
                    {"Struggles to finalise due to clashing ideas, budget limits and indecision."}
                  </div>
                  <div>{"Confirms the gift last-minute as the occasion approaches."}</div>
                  <div>{"Shares cost details and requests payment. People delay or ignore."}</div>
                  <div>{"Gift is delivered. Hesitates to follow up on pending payments."}</div>
                </div>
              </div>
              <div className="jrow">
                <em>{"Emotions"}</em>
                <div className="curve">
                  <svg viewBox="0 0 600 170" preserveAspectRatio="none" aria-hidden="true">
                    <line x1="0" y1="85" x2="600" y2="85" stroke="#E8E7E0" strokeDasharray="4 5" />
                    <path
                      className="ln"
                      pathLength="1"
                      d="M50 30 C 110 30, 120 70, 150 70 S 220 150, 250 150 S 320 95, 350 95 S 420 140, 450 140 S 520 120, 550 125"
                      fill="none"
                      stroke="#7D8035"
                      strokeWidth="3"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  <div className="emo" style={{ left: "8.33%", top: "18%" }}>
                    {"😃"}
                    <small>{"Excited"}</small>
                  </div>
                  <div className="emo" style={{ left: "25%", top: "41%" }}>
                    {"🤔"}
                    <small>{"Puzzled"}</small>
                  </div>
                  <div className="emo" style={{ left: "41.67%", top: "84%" }}>
                    {"😩"}
                    <small>{"Drained"}</small>
                  </div>
                  <div className="emo" style={{ left: "58.33%", top: "56%" }}>
                    {"😌"}
                    <small>{"Slightly relieved"}</small>
                  </div>
                  <div className="emo" style={{ left: "75%", top: "80%" }}>
                    {"😤"}
                    <small>{"Frustrated"}</small>
                  </div>
                  <div className="emo" style={{ left: "91.67%", top: "70%" }}>
                    {"😞"}
                    <small>{"Disappointed"}</small>
                  </div>
                </div>
              </div>
              <div className="jrow">
                <em>{"Thoughts"}</em>
                <div className="jthink">
                  <div>{"“Let’s make this occasion memorable together.”"}</div>
                  <div>{"“Too many choices, how will we ever agree?”"}</div>
                  <div>{"“We’re running out of time and still haven’t decided.”"}</div>
                  <div>{"“Finally everyone agreed after many clashes!”"}</div>
                  <div>{"“Why is it so hard to get everyone to pay? I’ll cover it for now!”"}</div>
                  <div>
                    {"“Will they even like it? It feels awkward to keep asking for money.”"}
                  </div>
                </div>
              </div>
              <div className="jrow">
                <em>{"Challenges"}</em>
                <div className="jthink ch">
                  <div>{"Getting everyone on board and engaged."}</div>
                  <div>{"Scattered suggestions, lack of organisation."}</div>
                  <div>{"Clash of opinions, no structured way to finalise."}</div>
                  <div>{"Last-minute decision, little time to personalise."}</div>
                  <div>{"Financial burden, no assurance of reimbursement."}</div>
                  <div>{"No closure, no clear way to track contributions."}</div>
                </div>
              </div>
            </div>
          </div>
          <p className="hand note">
            {
              "the biggest friction happens before the gift is purchased: aligning opinions, reaching a decision and managing contributions often fall on one person"
            }
          </p>
        </div>
      </section>
      <section className="band" id="case-fnp-circle-synthesis">
        <div className="wrap">
          <p className="eye">{"Synthesis"}</p>
          <h2>{"Jobs To Be Done"}</h2>
          <p>
            {
              "I used the Jobs To Be Done framework to move beyond individual pain points and understand what users were ultimately trying to achieve, then prioritised these jobs by their potential impact to narrow the research into clear opportunities."
            }
          </p>
          <div className="jq">
            <figure className="">
              <span>{"1"}</span>
              <ZoomImage
                className="zoom"
                src="/assets/fnp-case/7b6c9cf96ad9c253.webp"
                alt="Research insights clustered from interviews"
                width="640"
                height="500"
                loading="lazy"
              />
            </figure>
            <figure className="">
              <span>{"2"}</span>
              <ZoomImage
                className="zoom"
                src="/assets/fnp-case/6899c400c0926761.webp"
                alt="Insights categorised as behavioural and emotional"
                width="663"
                height="512"
                loading="lazy"
              />
            </figure>
            <figure className="">
              <span>{"3"}</span>
              <ZoomImage
                className="zoom"
                src="/assets/fnp-case/695bfc29ed967361.webp"
                alt="Five jobs to be done"
                width="610"
                height="539"
                loading="lazy"
              />
            </figure>
            <figure className="">
              <span>{"4"}</span>
              <ZoomImage
                className="zoom"
                src="/assets/fnp-case/30f5e9a0927aa071.webp"
                alt="Potential matrix prioritising the jobs"
                width="703"
                height="532"
                loading="lazy"
              />
            </figure>
          </div>
          <p className="small" style={{ textAlign: "center", margin: "14px auto 0" }}>
            {"Tap any step to enlarge."}
          </p>
          <p className="hand note">
            {
              "this shifted the focus from simply managing payments to making group gifting more collaborative, inclusive and less dependent on one person"
            }
          </p>
        </div>
      </section>
      <section className="band deep" id="case-fnp-circle-reframe">
        <div className="wrap">
          <p className="eye">{"Problem statement"}</p>
          <h2>{"In group gifting, the responsibility often falls on one person."}</h2>
          <p>
            {
              "Right from initiating the plan and navigating conflicting opinions to coordinating contributions and covering delayed payments. What should feel like a shared experience becomes an organising burden, making gifting more stressful than celebratory."
            }
          </p>
          <h3 className="hh light block" style={{ textAlign: "center" }}>
            {"Value generated by solving the problem"}
          </h3>
          <div className="vg">
            <figure className="">
              <figcaption className="hand">{"For target customers"}</figcaption>
              <img
                src="/assets/fnp-case/b7b18e409e6e7bd1.webp"
                alt="Before: the initiator starts the conversation, gathers opinions, resolves disagreements, follows up on payments and keeps everyone updated. After: the group shares ideas, decides together, contributes easily, stays informed and feels involved."
                width="762"
                height="398"
                loading="lazy"
              />
            </figure>
            <div className="biz">
              <p className="hand">{"For business (FNP)"}</p>
              <div>
                <span>
                  <svg>
                    <use href="#fnp-i-users" />
                  </svg>
                </span>
                <b>
                  {"More people "}
                  <em>{"participate"}</em>
                </b>
              </div>
              <div>
                <span>
                  <svg>
                    <use href="#fnp-i-chart" />
                  </svg>
                </span>
                <b>
                  {"Higher "}
                  <em>{"purchase potential"}</em>
                </b>
              </div>
              <div>
                <span>
                  <svg>
                    <use href="#fnp-i-heart" />
                  </svg>
                </span>
                <b>
                  {"Stronger "}
                  <em>{"engagement"}</em>
                </b>
              </div>
            </div>
          </div>
          <div className="opp">
            <div className="o">
              <i></i>
              <span>{"Plan together"}</span>
            </div>
            <div className="o">
              <i></i>
              <span>{"Decide together"}</span>
            </div>
            <div className="o">
              <i></i>
              <span>{"Contribute together"}</span>
            </div>
            <div className="o f">
              <i></i>
              <span>{"Purchase the gift"}</span>
            </div>
            <div className="o f">
              <i></i>
              <span>{"Deliver to the recipient"}</span>
            </div>
            <small className="l1">{"The opportunity"}</small>
            <small className="l2">{"FNP today"}</small>
          </div>
          <p className="close">
            {
              "The opportunity isn’t just to simplify checkout, but to make the entire experience of gifting together feel "
            }
            <b>{"easy, inclusive and joyful."}</b>
          </p>
        </div>
      </section>
      <section className="band cream" id="case-fnp-circle-ideate">
        <div className="wrap">
          <p className="eye">{"Ideating solutions"}</p>
          <h2>{"After exploring multiple ideas, I narrowed it down to two concepts."}</h2>
          <div className="cpts">
            <div className="cpt pick">
              <span className="badge">{"Chosen"}</span>
              <span className="num">{"01"}</span>
              <h3>{"Group Gifting Panel"}</h3>
              <p>
                {
                  "A shared space where the group can suggest gift ideas, vote within a deadline, contribute to a common wallet and track payments together. Once the target amount is reached, anyone in the group can place the order."
                }
              </p>
            </div>
            <div className="cpt">
              <span className="num">{"02"}</span>
              <h3>{"Gift Poll & Pay Later"}</h3>
              <p>
                {
                  "A quicker flow where the group votes on shortlisted gifts first, confirms participation and pays within 48 hours. If the full amount isn’t collected, the gift is adjusted based on the available contribution."
                }
              </p>
            </div>
          </div>
          <p className="">
            {"I moved forward with the "}
            <b>{"Group Gifting Panel"}</b>
            {
              " because it addressed more of the problems I found in research: too many opinions, unequal participation and payment follow-ups. The second solved part of the journey, but not the full experience."
            }
          </p>
          <h3 className="hh block">{"User flow"}</h3>
          <figure className="plain">
            <ZoomImage
              className="zoom"
              src="/assets/fnp-case/f459acf61e1c1483.webp"
              alt="User flow: initiator and contributor paths meet at shared steps"
              width="1600"
              height="448"
              loading="lazy"
            />
          </figure>
          <h3 className="hh block">{"Low fidelity wireframes"}</h3>
          <p>{"These early sketches helped me figure out what each screen needed to do."}</p>
          <figure className="plain">
            <ZoomImage
              className="zoom"
              src="/assets/fnp-case/ceb835dd4c187b29.webp"
              alt="Low fidelity wireframes"
              width="1041"
              height="726"
              loading="lazy"
            />
          </figure>
          <h3 className="hh block">{"Mid fidelity wireframes"}</h3>
          <p>{"Locking the flow and hierarchy before visual design."}</p>
          <figure className="plain" style={{ maxWidth: "680px", marginInline: "auto" }}>
            <ZoomImage
              className="zoom"
              src="/assets/fnp-case/671a53d1acf9b960.webp"
              alt="Mid fidelity wireframes"
              width="1050"
              height="1512"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section className="band dark" id="case-fnp-circle-design">
        <div className="wrap">
          <p className="eye">{"The core experience"}</p>
          <h2>{"Introducing FNP Circle."}</h2>
          <p>
            {
              "One gift for Agastya’s birthday, from setting up the group to the doorstep. Scroll each row sideways; tap any screen to enlarge."
            }
          </p>
          <FnpFlows />
        </div>
      </section>
      <section className="band cream" id="case-fnp-circle-testing">
        <div className="wrap">
          <p className="eye">{"Usability testing"}</p>
          <h2>{"Usability testing insights."}</h2>
          <div className="rate">
            <div className="stars" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path
                  d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"
                  fill="none"
                  stroke="#7D8035"
                  strokeWidth="1.5"
                />
                <path
                  className="f"
                  d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"
                />
              </svg>
              <svg viewBox="0 0 24 24">
                <path
                  d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"
                  fill="none"
                  stroke="#7D8035"
                  strokeWidth="1.5"
                />
                <path
                  className="f"
                  d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"
                />
              </svg>
              <svg viewBox="0 0 24 24">
                <path
                  d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"
                  fill="none"
                  stroke="#7D8035"
                  strokeWidth="1.5"
                />
                <path
                  className="f"
                  d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"
                />
              </svg>
              <svg viewBox="0 0 24 24">
                <path
                  d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"
                  fill="none"
                  stroke="#7D8035"
                  strokeWidth="1.5"
                />
                <path
                  className="f"
                  d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"
                />
              </svg>
              <svg viewBox="0 0 24 24">
                <path
                  d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"
                  fill="none"
                  stroke="#7D8035"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
            <div>
              <strong>{"4 / 5"}</strong>
              <p style={{ marginTop: "6px" }}>
                {
                  "Users rated the feature 4/5, citing its ease of use, fun element and convenience."
                }
              </p>
            </div>
          </div>
          <ol className="tl">
            <li className="">
              <h4>{"Overall flow and navigation"}</h4>
              <p>{"Users felt the flow was intuitive and easy to follow, with clear steps."}</p>
            </li>
            <li className="">
              <h4>{"Ease of use and effort"}</h4>
              <p>
                {
                  "Users weren’t unsure about next steps and found the process effortless, reducing effort compared to traditional group gifting."
                }
              </p>
            </li>
            <li className="">
              <h4>{"Enjoyable aspects"}</h4>
              <p>
                {
                  "Users enjoyed writing a brief explanation for their gift choice, which helped convey reasons for voting. Voting was highlighted as innovative and engaging."
                }
              </p>
            </li>
            <li className="">
              <h4>{"Convenience"}</h4>
              <p>
                {
                  "Payment tracking was particularly appreciated for making payment management simple and transparent."
                }
              </p>
            </li>
          </ol>
          <h3 className="hh block">{"Changes made after usability testing"}</h3>
          <p>{"Suggestions from testing, and how each one changed the screens."}</p>
          <FnpChanges />
          <h3 className="hh block">{"Potential pitfalls & mitigating risks"}</h3>
          <div className="risk">
            <div className="">
              <small>{"Pitfall"}</small>
              <p>{"Payment and wallet confusion."}</p>
              <em>{"Simplify wallet flows."}</em>
            </div>
            <div className="">
              <small>{"Pitfall"}</small>
              <p>{"Recipient’s preferences misalignment."}</p>
              <em>{"Allow the group to suggest or add gifts beyond the curated list."}</em>
            </div>
            <div className="">
              <small>{"Pitfall"}</small>
              <p>
                {
                  "Technical glitches: automated reminders or wallet updates could fail, affecting trust."
                }
              </p>
              <em>{"Ensure technical stability."}</em>
            </div>
          </div>
        </div>
      </section>
      <section className="band" id="case-fnp-circle-next">
        <div className="wrap">
          <p className="eye">{"Moving forward"}</p>
          <h2>{"The next iteration of the designs."}</h2>
          <div className="grid2 nx" style={{ marginTop: "28px", gap: "22px 32px" }}>
            <div className="">
              <h4>{"More collaborative features"}</h4>
              <p>
                {"A group chat or quick polls to discuss and finalise gifts more interactively."}
              </p>
            </div>
            <div className="">
              <h4>{"Smart personalisation"}</h4>
              <p>
                {
                  "Use AI to refine gift recommendations based on the recipient’s latest preferences or trends."
                }
              </p>
            </div>
            <div className="">
              <h4>{"More flexible payment models"}</h4>
              <p>
                {
                  "Partial payments, wallet top-ups in advance, or auto-deductions with user consent."
                }
              </p>
            </div>
            <div className="">
              <h4>{"Enhanced transparency"}</h4>
              <p>
                {
                  "A real-time progress tracker showing how close the group is to finalising the gift and completing payments."
                }
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
