import { useEffect, useRef, type CSSProperties } from "react";
import {
  FnpFinalPlayer,
  FnpFinalEdges,
  FnpFinalGallery,
  FnpFinalSafeguards,
  FnpFinalZoom,
  FnpFinalImageLink,
} from "./fnp-final-interactions";
import "./fnp-final.css";
const openFnpDialog = (id: string) =>
  (document.getElementById(id) as HTMLDialogElement | null)?.showModal();
export const fnpFinalChapters = [
  { id: "overview", navTitle: "Overview", title: "Overview" },
  { id: "s2", navTitle: "Opportunity", title: "Opportunity" },
  { id: "s3", navTitle: "Real problem", title: "Real problem" },
  { id: "s4", navTitle: "Solution", title: "Solution" },
  { id: "s5", navTitle: "FNP Circle", title: "FNP Circle" },
  { id: "s6", navTitle: "Edge cases", title: "Edge cases" },
  { id: "s7", navTitle: "Testing", title: "Testing" },
  { id: "s8", navTitle: "Looking ahead", title: "Looking ahead" },
];
export function FnpFinalStory() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 },
    );
    host.current?.querySelectorAll(".rv,.chat,.jr,.collage,.cuts").forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return (
    <div ref={host} className="fnp-final" id="case-study-content">
      <section className="sec" id="case-fnp-circle-overview">
        <div className="wrap">
          <p className="sid">Overview</p>
          <p className="hdesc">
            A group gifting feature for FNP: discover gifts, decide together and split the cost, in
            one place.
          </p>
          <video className="fnp-overview-film fnp-overview-film--desktop" controls playsInline preload="none" poster="/assets/fnp-final/fnp-circle-film-16x9.webp" aria-label="FNP Circle overview film">
            <source src="/assets/fnp-final/fnp-circle-film-16x9.webm" type="video/webm" />
          </video>
          <video className="fnp-overview-film fnp-overview-film--mobile" controls playsInline preload="none" poster="/assets/fnp-final/fnp-circle-film-9x16.webp" aria-label="FNP Circle overview film, portrait version">
            <source src="/assets/fnp-final/fnp-circle-film-9x16.webm" type="video/webm" />
          </video>
        </div>
      </section>
      <section className="sec" id="case-fnp-circle-s2">
        <div className="wrap">
          <p className="sid">{"01 · Discovering the opportunity"}</p>
          <h2>{"One gift. Four apps. Nobody holds the whole plan."}</h2>
          <div className="today">
            <div
              className="collage rv"
              aria-label="Illustration: a group gift scattered across WhatsApp, shopping links, UPI requests and Splitwise"
            >
              <div className="cl-chip" style={{ left: "5%", top: "5%" }}>
                <b style={{ color: "#1F8F4E" }}>{"WhatsApp"}</b>
                <span>{"Aggy bday 🎂 · 6"}</span>
              </div>
              <div className="cl-msg" style={{ left: "7%", top: "22%" }}>
                <small style={{ color: "#B5743B" }}>{"Lisha"}</small>
                {"earbuds? amzn.in/d/3xa…"}
              </div>
              <div className="cl-msg o" style={{ left: "42%", top: "9%", transitionDelay: ".15s" }}>
                <small style={{ color: "#4F6D8F" }}>{"Diya"}</small>
                {"nah, perfume is better"}
              </div>
              <div className="cl-chip" style={{ right: "5%", top: "22%", transitionDelay: ".3s" }}>
                <img
                  src="/assets/fnp-final/bbeb9572a7e2ca14.webp"
                  alt="Amazon"
                  width="150"
                  height="68"
                />
                <span>{"3 links shared"}</span>
              </div>
              <div
                className="cl-msg o"
                style={{ left: "28%", top: "44%", transitionDelay: ".45s" }}
              >
                <small style={{ color: "#8C5A86" }}>{"Karan"}</small>
                {"wait, what's the budget??"}
              </div>
              <div className="cl-pay" style={{ left: "6%", top: "66%", transitionDelay: ".6s" }}>
                <img
                  src="/assets/fnp-final/936cdf73f32461fe.webp"
                  alt="UPI apps"
                  width="156"
                  height="68"
                  style={{ height: "22px", width: "auto", mixBlendMode: "multiply" }}
                />
                <b>{"₹350 requested"}</b>
                <span>{"4 of 6 pending"}</span>
              </div>
              <div className="cl-chip" style={{ right: "6%", top: "60%", transitionDelay: ".75s" }}>
                <img
                  src="/assets/fnp-final/97bb5a6dfc144e14.webp"
                  alt="Splitwise"
                  width="149"
                  height="68"
                />
                <span>{"You are owed ₹1,400"}</span>
              </div>
              <div className="cl-msg" style={{ right: "8%", top: "82%", transitionDelay: ".9s" }}>
                <small style={{ color: "#5B5E22" }}>{"You"}</small>
                {"…reminding everyone again 🙃"}
              </div>
            </div>
            <div>
              <div className="rq">
                <div className="rqc rv">
                  <h4>{"Asked to pay after it was decided"}</h4>
                  <span className="src">{"People.com"}</span>
                </div>
                <div className="rqc rv">
                  <h4>{"Unwanted gifts despite knowing them"}</h4>
                  <span className="src">{"Reddit"}</span>
                </div>
                <div className="rqc rv">
                  <h4>{"Equal split or by means?"}</h4>
                  <span className="src">{"Reddit"}</span>
                </div>
                <div className="rqc rv">
                  <h4>{"One person pushes, others stay passive"}</h4>
                  <span className="src">{"Miss Manners column"}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="comp">
            <h3>{"Group gifting platforms collect money. None help the group decide."}</h3>
            <div className="cov rv">
              <table>
                <thead>
                  <tr>
                    <th scope="col"></th>
                    <th scope="col">{"Gift discovery"}</th>
                    <th scope="col">{"Collective decisions"}</th>
                    <th scope="col">{"Financial coordination"}</th>
                    <th scope="col">{"Group coordination"}</th>
                    <th scope="col">{"Purchase fulfilment"}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="grp">
                    <td colSpan={6}>{"Direct · group gifting platforms"}</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="wm">{"GroupTogether"}</span>
                    </th>
                    <td>
                      <i className="st p" title="Partial: a curated gift store"></i>
                    </td>
                    <td>
                      <i className="st n" title="Not supported"></i>
                    </td>
                    <td>
                      <i className="st y" title="Supported: online money collection"></i>
                    </td>
                    <td>
                      <i className="st y" title="Supported: invites, reminders, group card"></i>
                    </td>
                    <td>
                      <i
                        className="st p"
                        title="Partial: eGift cards, flowers, baskets via partners"
                      ></i>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="wm">{"GroupGiftz"}</span>
                    </th>
                    <td>
                      <i className="st n" title="Not supported"></i>
                    </td>
                    <td>
                      <i className="st n" title="Not supported"></i>
                    </td>
                    <td>
                      <i className="st y" title="Supported: collect and track contributions"></i>
                    </td>
                    <td>
                      <i className="st y" title="Supported: reminders and a group room"></i>
                    </td>
                    <td>
                      <i className="st n" title="Not supported: pools cash"></i>
                    </td>
                  </tr>
                  <tr className="grp i">
                    <td colSpan={6}>{"Indirect · tools groups use today"}</td>
                  </tr>
                  <tr className="ind">
                    <th scope="row">
                      <img
                        src="/assets/fnp-final/bbeb9572a7e2ca14.webp"
                        alt="Amazon"
                        width="150"
                        height="68"
                      />
                    </th>
                    <td>
                      <i className="st y" title="Supported"></i>
                    </td>
                    <td>
                      <i className="st n" title="Not supported"></i>
                    </td>
                    <td>
                      <i
                        className="st p"
                        title="Partial: group gifting on wedding registry items"
                      ></i>
                    </td>
                    <td>
                      <i className="st n" title="Not supported"></i>
                    </td>
                    <td>
                      <i className="st y" title="Supported"></i>
                    </td>
                  </tr>
                  <tr className="ind">
                    <th scope="row">
                      <img
                        src="/assets/fnp-final/936cdf73f32461fe.webp"
                        alt="UPI apps"
                        width="156"
                        height="68"
                      />
                    </th>
                    <td>
                      <i className="st n" title="Not supported"></i>
                    </td>
                    <td>
                      <i className="st n" title="Not supported"></i>
                    </td>
                    <td>
                      <i className="st p" title="Partial: basic bill splits, manual tracking"></i>
                    </td>
                    <td>
                      <i className="st n" title="Not supported"></i>
                    </td>
                    <td>
                      <i className="st n" title="Not supported"></i>
                    </td>
                  </tr>
                  <tr className="ind">
                    <th scope="row">
                      <img
                        src="/assets/fnp-final/97bb5a6dfc144e14.webp"
                        alt="Splitwise"
                        width="149"
                        height="68"
                      />
                    </th>
                    <td>
                      <i className="st n" title="Not supported"></i>
                    </td>
                    <td>
                      <i className="st n" title="Not supported"></i>
                    </td>
                    <td>
                      <i className="st y" title="Supported: tracks shares"></i>
                    </td>
                    <td>
                      <i className="st p" title="Partial: payment reminders"></i>
                    </td>
                    <td>
                      <i className="st n" title="Not supported"></i>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="legend">
              <span>
                <i className="st y"></i>
                {"Supported"}
              </span>
              <span>
                <i className="st p"></i>
                {"Partial"}
              </span>
              <span>
                <i className="st n"></i>
                {"Not supported"}
              </span>
              <span>{"Hover a dot for the evidence"}</span>
            </div>
            <p className="cap">
              {"Direct competitors checked against their own sites and app listings, Nov 2026. "}
              <FnpFinalImageLink
                src="/assets/fnp-final/899680e840f4721d.webp"
                alt="Original fellowship competitor analysis (IGP, Amazon, Woohoo, UPI apps, Splitwise)"
              >
                {"Original fellowship analysis"}
              </FnpFinalImageLink>
            </p>
          </div>
          <div className="comp">
            <h3>{"45 survey responses, 7 interviews."}</h3>
            <div className="prim">
              <div className="chat rv" aria-label="Illustrative group chat">
                <span className="day">{"Today"}</span>
                <div className="bub me">
                  <small style={{ color: "#5B5E22" }}>{"You"}</small>
                  {"Aggy's birthday is on the 21st. Ideas?"}
                </div>
                <div className="bub">
                  <small style={{ color: "#B5743B" }}>{"Lisha"}</small>
                  {"earbuds? amzn.in/d/3xa…"}
                </div>
                <div className="bub">
                  <small style={{ color: "#4F6D8F" }}>{"Diya"}</small>
                  {"nah, a perfume is better"}
                </div>
                <div className="bub">
                  <small style={{ color: "#8C5A86" }}>{"Karan"}</small>
                  {"wait, what's the budget??"}
                </div>
                <div className="bub me">
                  <small style={{ color: "#5B5E22" }}>{"You"}</small>
                  {"…still waiting on ₹350 from 4 of you"}
                </div>
              </div>
              <div className="stats">
                <div className="stat rv">
                  <strong data-count="84">{"84%"}</strong>
                  <span>{"have hurdles finding the ‘perfect gift’"}</span>
                </div>
                <div className="stat rv">
                  <strong data-count="72">{"72%"}</strong>
                  <span>{"have problems with coordination in the group"}</span>
                </div>
                <div className="stat rv">
                  <strong data-count="60">{"60%"}</strong>
                  <span>{"face delayed payments and constant follow-ups"}</span>
                </div>
              </div>
            </div>
            <div className="quotes">
              <figure className="rv">
                <blockquote>
                  {
                    "It takes so long to agree on one gift. Everyone has different opinions, discussions keep going, and payments often get delayed."
                  }
                </blockquote>
                <cite>{"18–25 · Students and early-career professionals"}</cite>
              </figure>
              <figure className="rv">
                <blockquote>
                  {
                    "Finding the right gift gets difficult with last-minute suggestions, especially when I’m trying to make sure everyone’s opinion is heard."
                  }
                </blockquote>
                <cite>{"26–32 · Young to mid working professionals"}</cite>
              </figure>
            </div>
            <div className="links">
              <button className="link" onClick={() => openFnpDialog("fnp-final-survey")}>
                {"View survey summary"}
              </button>
              <button className="link" onClick={() => openFnpDialog("fnp-final-interviews")}>
                {"View interview insights"}
              </button>
            </div>
          </div>
        </div>
      </section>
      <dialog
        className="side"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        id="fnp-final-survey"
        aria-labelledby="fnp-final-sv-t"
      >
        <button
          className="x"
          onClick={(event) => event.currentTarget.closest("dialog")?.close()}
          aria-label="Close"
        >
          {"×"}
        </button>
        <p className="sid">{"Survey summary"}</p>
        <h3 id="fnp-final-sv-t">{"45 responses"}</h3>
        <ul>
          <li>
            <b>{"84%"}</b>
            {"of users have hurdles in finding the ‘perfect gift’."}
          </li>
          <li>
            <b>{"72%"}</b>
            {"of users have problems with coordination in the group."}
          </li>
          <li>
            <b>{"60%"}</b>
            {"of users have issues with delayed payments and the need for constant follow-ups."}
          </li>
          <li>
            <b>{"Most-named challenges"}</b>
            {
              "Deciding the ‘right gift’, last-minute suggestions, making sure everyone’s opinion is heard."
            }
          </li>
        </ul>
        <p className="cap">
          {
            "Respondents: students and young working professionals. Per-question wording isn't in the source material."
          }
        </p>
      </dialog>
      <dialog
        className="side"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        id="fnp-final-interviews"
        aria-labelledby="fnp-final-iv-t"
      >
        <button
          className="x"
          onClick={(event) => event.currentTarget.closest("dialog")?.close()}
          aria-label="Close"
        >
          {"×"}
        </button>
        <p className="sid">{"Interview insights"}</p>
        <h3 id="fnp-final-iv-t">{"7 one-to-one interviews"}</h3>
        <ul>
          <li>
            <b>{"Agreeing on the gift"}</b>
            {"Differing opinions lead to disagreements; too many options cause dissatisfaction."}
          </li>
          <li>
            <b>{"Budget and fair contributions"}</b>
            {
              "Groups struggle to agree a budget; financially stable members sometimes contribute more."
            }
          </li>
          <li>
            <b>{"Initiating the plan"}</b>
            {
              "Users feel forced to take charge when no one else contributes ideas, and end up handling everything alone."
            }
          </li>
          <li>
            <b>{"Time constraints"}</b>
            {"Busy schedules slow down finalising the gift."}
          </li>
          <li>
            <b>{"Asking for money"}</b>
            {"Repeated requests feel awkward, even after agreeing to split."}
          </li>
        </ul>
      </dialog>
      <section className="sec alt" id="case-fnp-circle-s3">
        <div className="wrap">
          <p className="sid">{"02 · Defining the real problem"}</p>
          <h2 style={{ marginBottom: "28px" }}>
            {"Research changed who the problem belonged to."}
          </h2>
          <div className="revb rv">
            <div className="was">
              <div className="in">
                <small>{"I assumed"}</small>
                <p>{"Organising a group gift is manageable by one person."}</p>
              </div>
            </div>
            <div className="now">
              <div className="in">
                <small>{"Research revealed"}</small>
                <p>{"The responsibility often accumulates on one person."}</p>
              </div>
            </div>
          </div>
          <details className="more">
            <summary>{"All four assumptions, checked"}</summary>
            <ol className="alist">
              <li>
                <span>{"Initiating and organising a gift is not a major task."}</span>
                <span className="verdict c">{"Challenged"}</span>
              </li>
              <li>
                <span>{"Tracking payments and chasing people is difficult."}</span>
                <span className="verdict s">{"Supported"}</span>
              </li>
              <li>
                <span>{"Larger groups struggle to agree on the right gift."}</span>
                <span className="verdict s">{"Supported"}</span>
              </li>
              <li>
                <span>{"Setting a budget in advance ensures timely contributions."}</span>
                <span className="verdict c">{"Challenged"}</span>
              </li>
            </ol>
          </details>
          <div className="comp pj">
            <div className="pcard rv">
              <div className="pic">
                <img
                  src="/assets/fnp-final/eaa92caa9d015cdf.webp"
                  width="429"
                  height="584"
                  alt="Portrait used for the persona Tara Jain"
                  loading="lazy"
                />
              </div>
              <div>
                <h4>{"Tara Jain, 24"}</h4>
                <span className="r">{"Interior designer · always the organiser"}</span>
                <ul>
                  <li>{"Coordination is exhausting"}</li>
                  <li>{"Uncomfortable asking for money"}</li>
                </ul>
              </div>
              <div>
                <q>
                  {
                    "The hardest part isn’t buying the gift, it’s getting everyone to agree, contribute on time, and stay involved."
                  }
                </q>
                <p className="cap">
                  <FnpFinalImageLink
                    src="/assets/fnp-final/abe0cae8a0e519ed.webp"
                    alt="Original persona card"
                  >
                    {"Full persona"}
                  </FnpFinalImageLink>
                </p>
              </div>
            </div>
            <div>
              <figure className="jmap rv">
                <FnpFinalZoom
                  src="/assets/fnp-final/76619bcca8125297.webp"
                  alt="Tara's journey map: six stages with actions, thoughts, emotions and challenges"
                  className="zoom"
                />
              </figure>
              <p className="cap">
                {"Tap to enlarge. The lows sit at disagreement and covering the cost."}
              </p>
            </div>
          </div>
          <div className="comp syn">
            <div className="weight rv" aria-label="Five responsibilities that land on one person">
              <ol>
                <li>
                  <span>{"1"}</span>
                  {"Finding the gift"}
                </li>
                <li>
                  <span>{"2"}</span>
                  {"Getting everyone to agree"}
                </li>
                <li>
                  <span>{"3"}</span>
                  {"Getting people to show up"}
                </li>
                <li>
                  <span>{"4"}</span>
                  {"Collecting the money"}
                </li>
                <li>
                  <span>{"5"}</span>
                  {"Following up, again"}
                </li>
              </ol>
              <p>
                {"…all on "}
                <em>{"one person"}</em>
                {"."}
              </p>
            </div>
            <div className="smap rv">
              <div className="hd">
                <span></span>
                <span>{"Finding"}</span>
                <span>{"How might we → job"}</span>
              </div>
              <div className="row">
                <span className="n">{"1"}</span>
                <span className="f">{"Hard to find the right gift"}</span>
                <span className="o">
                  {"Discover gifts that fit the recipient"}
                  <small>{"Meaningful gifting"}</small>
                </span>
              </div>
              <div className="row">
                <span className="n">{"2"}</span>
                <span className="f">{"Consensus takes too long"}</span>
                <span className="o">
                  {"Decide together, efficiently"}
                  <small>{"Collective agreement"}</small>
                </span>
              </div>
              <div className="row">
                <span className="n">{"3"}</span>
                <span className="f">{"Unequal participation, late joiners"}</span>
                <span className="o">
                  {"Participation without one driver"}
                  <small>{"Shared responsibility"}</small>
                </span>
              </div>
              <div className="row">
                <span className="n">{"4"}</span>
                <span className="f">{"Unequal financial commitments"}</span>
                <span className="o">
                  {"Fair, manageable contributions"}
                  <small>{"Fair contributions"}</small>
                </span>
              </div>
              <div className="row">
                <span className="n">{"5"}</span>
                <span className="f">{"Awkward money requests"}</span>
                <span className="o">
                  {"Collect without chasing"}
                  <small>{"Maintaining relationships"}</small>
                </span>
              </div>
              <p className="cap">
                <FnpFinalImageLink
                  src="/assets/fnp-final/768674e3eff5b11a.webp"
                  alt="Original synthesis board: insights, categories, jobs to be done and potential matrix"
                >
                  {"JTBD prioritisation matrix"}
                </FnpFinalImageLink>
              </p>
            </div>
          </div>
          <div className="turn dark rv">
            <p className="big">
              {"A shared celebration becomes "}
              <em>{"an individual responsibility."}</em>
            </p>
            <p className="hmw">
              <small>{"HOW MIGHT WE"}</small>
              {
                "…reduce the burden on the organiser while making group gifting a more collaborative and inclusive experience?"
              }
            </p>
          </div>
        </div>
      </section>
      <section className="sec" id="case-fnp-circle-s4">
        <div className="wrap">
          <p className="sid">{"03 · Finding the right solution"}</p>
          <h2>{"What if FNP entered the journey before checkout?"}</h2>
          <div className="biz">
            <div className="bands rv">
              <div>
                <small>{"Purchase-focused (conceptual)"}</small>
                <div className="steps">
                  <span>{"Plan"}</span>
                  <span>{"Explore"}</span>
                  <span>{"Decide"}</span>
                  <span>{"Collect"}</span>
                  <span className="on">{"Buy"}</span>
                  <span className="on">{"Deliver"}</span>
                </div>
              </div>
              <div>
                <small>{"Expanded FNP role"}</small>
                <div className="steps two">
                  <span className="on">{"Plan"}</span>
                  <span className="on">{"Explore"}</span>
                  <span className="on">{"Decide"}</span>
                  <span className="on">{"Collect"}</span>
                  <span className="on">{"Buy"}</span>
                  <span className="on">{"Deliver"}</span>
                </div>
              </div>
            </div>
            <div className="opps2">
              <div className="o2 rv">
                <p className="num">
                  {"₹750 "}
                  <i>{"×"}</i>
                  {" 4 "}
                  <i>{"="}</i>
                  <b>{"₹3,000"}</b>
                </p>
                <h4>{"Pooled purchase power"}</h4>
                <p>{"Bigger gifts no one would buy alone."}</p>
              </div>
              <div className="o2 rv">
                <p className="num">
                  {"1 "}
                  <i>{"host →"}</i>
                  <b>{"6"}</b>
                  <i>{"invited"}</i>
                </p>
                <h4>{"Invitation-led acquisition"}</h4>
                <p>{"Friends meet FNP through a friend."}</p>
              </div>
              <div className="o2 occ rv">
                <div className="occs">
                  <img
                    src="/assets/fnp-final/cac8befb0dfe4236.webp"
                    alt="FNP birthday occasion card"
                    loading="lazy"
                  />
                  <img
                    src="/assets/fnp-final/3b9161a34587507e.webp"
                    alt="FNP anniversary occasion card"
                    loading="lazy"
                  />
                  <img
                    src="/assets/fnp-final/e597d11b332f20fe.webp"
                    alt="FNP wedding occasion card"
                    loading="lazy"
                  />
                </div>
                <h4>{"Recurring occasions"}</h4>
                <p>{"The same circle gifts again and again."}</p>
              </div>
            </div>
          </div>
          <p className="cap">{"Illustrative, not order data."}</p>
          <div className="comp">
            <h3>{"Three concepts. The panel covered the whole journey."}</h3>
            <div className="cgrid">
              <div className="cn sel rv">
                <div className="vis">
                  <FnpFinalZoom
                    src="/assets/fnp-final/ceb835dd4c187b29.webp"
                    alt="Original hand-drawn sketches of the group gifting panel"
                    className="zoom"
                  />
                  <span className="tag ol flag">{"Selected · original sketches"}</span>
                </div>
                <h4>{"Group Gifting Panel"}</h4>
                <p>{"Suggest, vote, pool and check out in one shared space."}</p>
                <p className="to">{"More interaction and system complexity."}</p>
              </div>
              <div className="cn rv">
                <div className="vis txt">
                  <span className="tag flag">{"Fellowship concept · no sketch"}</span>
                  <ol className="mech">
                    <li>{"Vote on a shortlist"}</li>
                    <li>{"Confirm who's in"}</li>
                    <li>{"Pay within 48 hours"}</li>
                    <li className="w">{"Short? The gift shrinks"}</li>
                  </ol>
                </div>
                <h4>{"Gift Poll and Pay Later"}</h4>
                <p>{"Vote on a shortlist, then pay within 48 hours."}</p>
                <p className="to">{"Participation stops after voting."}</p>
              </div>
              <div className="cn rv">
                <div className="vis txt">
                  <span className="tag flag">{"Retrospective · added later"}</span>
                  <ol className="mech">
                    <li>{"Finder picks options"}</li>
                    <li>{"Budget lead sets the limit"}</li>
                    <li>{"Collector chases money"}</li>
                    <li>{"Delivery owner orders"}</li>
                  </ol>
                </div>
                <h4>{"Gifting by Roles"}</h4>
                <p>{"Members volunteer for discovery, budget, money or delivery."}</p>
                <p className="to">{"Feels like project management."}</p>
              </div>
            </div>
            <div className="evm rv">
              <table>
                <tbody>
                  <tr>
                    <td>{"Meaningful discovery"}</td>
                    <td className="sel">
                      <i className="q3 s">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Strong"}</span>
                    </td>
                    <td>
                      <i className="q3 l">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Limited"}</span>
                    </td>
                    <td>
                      <i className="q3 m">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Moderate"}</span>
                    </td>
                  </tr>
                  <tr>
                    <td>{"Collective decisions"}</td>
                    <td className="sel">
                      <i className="q3 s">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Strong"}</span>
                    </td>
                    <td>
                      <i className="q3 s">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Strong"}</span>
                    </td>
                    <td>
                      <i className="q3 l">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Limited"}</span>
                    </td>
                  </tr>
                  <tr>
                    <td>{"Inclusive participation"}</td>
                    <td className="sel">
                      <i className="q3 s">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Strong"}</span>
                    </td>
                    <td>
                      <i className="q3 m">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Moderate"}</span>
                    </td>
                    <td>
                      <i className="q3 m">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Moderate"}</span>
                    </td>
                  </tr>
                  <tr>
                    <td>{"Distributed responsibility"}</td>
                    <td className="sel">
                      <i className="q3 s">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Strong"}</span>
                    </td>
                    <td>
                      <i className="q3 l">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Limited"}</span>
                    </td>
                    <td>
                      <i className="q3 s">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Strong"}</span>
                    </td>
                  </tr>
                  <tr>
                    <td>{"Financial coordination"}</td>
                    <td className="sel">
                      <i className="q3 s">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Strong"}</span>
                    </td>
                    <td>
                      <i className="q3 s">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Strong"}</span>
                    </td>
                    <td>
                      <i className="q3 m">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Moderate"}</span>
                    </td>
                  </tr>
                  <tr>
                    <td>{"Reduced social discomfort"}</td>
                    <td className="sel">
                      <i className="q3 s">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Strong"}</span>
                    </td>
                    <td>
                      <i className="q3 m">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Moderate"}</span>
                    </td>
                    <td>
                      <i className="q3 l">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Limited"}</span>
                    </td>
                  </tr>
                  <tr>
                    <td>{"Low participation effort"}</td>
                    <td className="sel">
                      <i className="q3 m">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Moderate"}</span>
                    </td>
                    <td>
                      <i className="q3 s">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Strong"}</span>
                    </td>
                    <td>
                      <i className="q3 l">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Limited"}</span>
                    </td>
                  </tr>
                  <tr>
                    <td>{"Implementation simplicity"}</td>
                    <td className="sel">
                      <i className="q3 l">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Limited"}</span>
                    </td>
                    <td>
                      <i className="q3 m">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Moderate"}</span>
                    </td>
                    <td>
                      <i className="q3 s">
                        <i></i>
                        <i></i>
                        <i></i>
                      </i>
                      <span>{"Strong"}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="cap">
              {"Retrospective assessment, not concept testing. "}
              <FnpFinalImageLink
                src="/assets/fnp-final/671a53d1acf9b960.webp"
                alt="Original mid-fidelity wireframes of the panel"
              >
                {"Mid-fidelity wireframes"}
              </FnpFinalImageLink>
            </p>
          </div>
          <div className="comp pos">
            <svg
              viewBox="0 0 520 380"
              role="img"
              aria-label="Positioning map: individual to collaborative gifting, coordination tools to commerce and fulfilment"
              className="rv"
            >
              <rect
                x="50"
                y="10"
                width="460"
                height="320"
                rx="12"
                fill="#fff"
                stroke="#E6E3DF"
              ></rect>
              <line x1="280" y1="20" x2="280" y2="320" stroke="#EFECE8"></line>
              <line x1="60" y1="170" x2="500" y2="170" stroke="#EFECE8"></line>
              <g font-size="11" fill="#666">
                <text x="60" y="352">
                  {"← Individual gifting"}
                </text>
                <text x="500" y="352" text-anchor="end">
                  {"Collaborative gifting →"}
                </text>
                <text x="32" y="320" transform="rotate(-90 32 320)">
                  {"Coordination tools"}
                </text>
                <text x="32" y="20" transform="rotate(-90 32 20)" text-anchor="end">
                  {"Commerce and fulfilment →"}
                </text>
              </g>
              <g font-size="12" font-weight="600" fill="#242424">
                <circle cx="130" cy="60" r="7" fill="#C9C7C1"></circle>
                <text x="142" y="64">
                  {"Amazon"}
                </text>
                <circle cx="160" cy="270" r="7" fill="#C9C7C1"></circle>
                <text x="172" y="274">
                  {"UPI apps"}
                </text>
                <circle cx="300" cy="280" r="7" fill="#C9C7C1"></circle>
                <text x="312" y="284">
                  {"Splitwise"}
                </text>
                <circle cx="390" cy="200" r="7" fill="#9EA25A"></circle>
                <text x="402" y="204">
                  {"GroupGiftz"}
                </text>
                <circle cx="380" cy="130" r="7" fill="#9EA25A"></circle>
                <text x="368" y="134" text-anchor="end">
                  {"GroupTogether"}
                </text>
              </g>
              <circle cx="450" cy="54" r="13" fill="#7D8035"></circle>
              <circle
                cx="450"
                cy="54"
                r="22"
                fill="none"
                stroke="#7D8035"
                stroke-opacity=".35"
              ></circle>
              <text
                x="438"
                y="94"
                font-size="13"
                font-weight="700"
                fill="#5B5E22"
                text-anchor="middle"
              >
                {"FNP Circle"}
              </text>
            </svg>
            <div className="rv">
              <h3>{"Collaborative gifting, inside a store that delivers."}</h3>
              <p>
                {
                  "Group platforms pool money; stores deliver. FNP Circle joins the group's decision to FNP's own catalogue and delivery."
                }
              </p>
              <p className="cap">
                {"Qualitative positions from verified capabilities, not market research."}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec alt" id="case-fnp-circle-s5">
        <div className="wrap">
          <p className="sid">{"04 · Introducing FNP Circle"}</p>
          <div className="rv5 rv">
            <div>
              <h2 style={{ fontSize: "clamp(34px,4vw,48px)" }}>{"FNP Circle"}</h2>
              <p className="tl">{"Let's make it special. Together!"}</p>
            </div>
          </div>
          <div className="feat f1">
            <div className="copy">
              <h3>{"Everyone gets a say."}</h3>
              <p>
                {
                  "Ideas arrive with a reason, votes are visible, and smaller ideas can be combined within budget."
                }
              </p>
            </div>
            <div className="cuts rv" style={{ "--dx": "-16px" } as CSSProperties}>
              <figure>
                <div className="cut">
                  <FnpFinalZoom
                    src="/assets/fnp-final/ab87b14533783414.webp"
                    alt="One shared deadline and 5 of 7 voted"
                    className="zoom"
                  />
                </div>
                <figcaption>{"One deadline, visible progress"}</figcaption>
              </figure>
              <figure>
                <div className="cut">
                  <FnpFinalZoom
                    src="/assets/fnp-final/5f4191f0dcb15d4d.webp"
                    alt="Leading idea with reason and voter faces"
                    className="zoom"
                  />
                </div>
                <figcaption>{"A reason with every idea"}</figcaption>
              </figure>
            </div>
            <div className="ph rv">
              <FnpFinalZoom
                src="/assets/fnp-final/9fd76d4ea29e2743.webp"
                alt="Decision panel"
                className="zoom"
              />
            </div>
            <div className="cuts r rv" style={{ "--dx": "16px" } as CSSProperties}>
              <figure>
                <div className="cut">
                  <FnpFinalZoom
                    src="/assets/fnp-final/1b0a79da436eb2b6.webp"
                    alt="Two gifts combined into one idea"
                    className="zoom"
                  />
                </div>
                <figcaption>{"Combine ideas into one gift"}</figcaption>
              </figure>
              <figure>
                <div className="cut">
                  <FnpFinalZoom
                    src="/assets/fnp-final/9e031e2bf4dd08de.webp"
                    alt="Combined total within budget"
                    className="zoom"
                  />
                </div>
                <figcaption>{"Checked against the budget"}</figcaption>
              </figure>
            </div>
          </div>
          <div className="feat f2 rv">
            <div>
              <h3>{"Everyone pays their share."}</h3>
              <p>
                {
                  "Members see exactly what they owe. The host sees who's paid, and reminders go out automatically."
                }
              </p>
              <ul className="pins">
                <li>
                  <img
                    src="/assets/fnp-final/d682661e40b61c43.webp"
                    alt="Your share ₹342.57, due 19 May"
                    loading="lazy"
                  />
                  {"Your share, with due date"}
                </li>
                <li>
                  <img
                    src="/assets/fnp-final/f2dff5db9e7413bc.webp"
                    alt="₹685.14 of ₹2,398, 2 of 7 paid"
                    loading="lazy"
                  />
                  {"One segment per member"}
                </li>
                <li>
                  <img
                    src="/assets/fnp-final/0cadc6f42babf1be.webp"
                    alt="Auto-reminders every 24 hours"
                    loading="lazy"
                  />
                  {"No manual chasing"}
                </li>
              </ul>
            </div>
            <div className="duo">
              <div className="ph a">
                <FnpFinalZoom
                  src="/assets/fnp-final/471fb69947862aee.webp"
                  alt="Member view: your share"
                  className="zoom"
                />
              </div>
              <div className="ph b">
                <FnpFinalZoom
                  src="/assets/fnp-final/7c12f972276d36e7.webp"
                  alt="Host view: contributions"
                  className="zoom"
                />
              </div>
            </div>
          </div>
          <div className="feat f3">
            <h3>{"Anyone can complete the gift."}</h3>
            <p>
              {
                "Once the pool is full, any member can place the order, and the whole circle follows it."
              }
            </p>
            <div className="row">
              <div className="stp rv">
                <b>
                  <i className="stn">{"01"}</i>
                  {"Fully funded"}
                </b>
                <div className="ph">
                  <FnpFinalZoom
                    src="/assets/fnp-final/fb5eedf674f540ae.webp"
                    alt="Checkout unlocked once all 7 have paid"
                    className="zoom"
                  />
                </div>
              </div>
              <div className="stp rv">
                <b>
                  <i className="stn">{"02"}</i>
                  {"Order placed by any member"}
                </b>
                <div className="ph">
                  <FnpFinalZoom
                    src="/assets/fnp-final/8adead09bcc64b2c.webp"
                    alt="Circle home tracking the order"
                    className="zoom"
                  />
                </div>
              </div>
              <div className="stp rv">
                <b>
                  <i className="stn">{"03"}</i>
                  {"Delivered, together"}
                </b>
                <div className="ph">
                  <FnpFinalZoom
                    src="/assets/fnp-final/998b3c379b937885.webp"
                    alt="Delivered moment"
                    className="zoom"
                  />
                </div>
              </div>
            </div>
            <p className="cap" style={{ textAlign: "center", marginTop: "18px" }}>
              {"In this example Lisha places the order, not Abhimanyu, the host."}
            </p>
          </div>
          <FnpFinalPlayer />
        </div>
      </section>
      <dialog
        className="gal"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        id="fnp-final-gallery"
        aria-labelledby="fnp-final-gal-t"
      >
        <button
          className="x"
          onClick={(event) => event.currentTarget.closest("dialog")?.close()}
          aria-label="Close"
        >
          {"×"}
        </button>
        <h3 id="fnp-final-gal-t">{"All screens"}</h3>
        <FnpFinalGallery />
      </dialog>
      <section className="sec" id="case-fnp-circle-s6">
        <div className="wrap">
          <p className="sid">{"05 · Beyond the happy path"}</p>
          <h2>{"Because gifting rarely goes as planned."}</h2>
          <FnpFinalEdges />
          <details className="more" style={{ marginTop: "28px" }}>
            <summary>{"Proposed system safeguards (no screens yet)"}</summary>
            <div className="tree" style={{ paddingBottom: "16px" }}>
              <FnpFinalSafeguards />
            </div>
          </details>
        </div>
      </section>
      <section className="sec alt" id="case-fnp-circle-s7">
        <div className="wrap">
          <p className="sid">{"06 · Testing and refining"}</p>
          <div className="ut">
            <div className="score rv">
              <strong>
                {"4"}
                <small>{" / 5"}</small>
              </strong>
              <div className="stars" aria-label="Rated 4 out of 5">
                <svg viewBox="0 0 24 24">
                  <path
                    d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"
                    fill="#7D8035"
                  ></path>
                </svg>
                <svg viewBox="0 0 24 24">
                  <path
                    d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"
                    fill="#7D8035"
                  ></path>
                </svg>
                <svg viewBox="0 0 24 24">
                  <path
                    d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"
                    fill="#7D8035"
                  ></path>
                </svg>
                <svg viewBox="0 0 24 24">
                  <path
                    d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"
                    fill="#7D8035"
                  ></path>
                </svg>
                <svg viewBox="0 0 24 24">
                  <path
                    d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1-4.5-4.2 6.1-.8z"
                    fill="none"
                    stroke="#7D8035"
                    strokeWidth="1.5"
                  ></path>
                </svg>
              </div>
              <p className="cap">{"Original prototype, fellowship testing"}</p>
            </div>
            <div className="find">
              <div className="rv">
                {"Flow felt intuitive"}
                <span>{"Clear steps throughout"}</span>
              </div>
              <div className="rv">
                {"Less effort than chats"}
                <span>{"No doubt about next steps"}</span>
              </div>
              <div className="rv">
                {"Voting was fun"}
                <span>{"Reasons explained the votes"}</span>
              </div>
              <div className="rv">
                {"Tracking built trust"}
                <span>{"Who paid, at a glance"}</span>
              </div>
            </div>
          </div>
          <div className="pairs">
            <div className="pair rv">
              <h4>{"Suggestion limit"}</h4>
              <div className="pg">
                <figure>
                  <div className="ph sm">
                    <FnpFinalZoom
                      src="/assets/fnp-final/8dfc84e68818e06b.webp"
                      alt="Suggestion limit, before"
                      className="zoom"
                    />
                  </div>
                  <figcaption>{"Before"}</figcaption>
                </figure>
                <figure>
                  <div className="ph sm">
                    <FnpFinalZoom
                      src="/assets/fnp-final/085a6e6052e64905.webp"
                      alt="Suggestion limit, after"
                      className="zoom"
                    />
                    <span className="mk" style={{ left: "22%", top: "41%" }}></span>
                  </div>
                  <figcaption className="af">{"After"}</figcaption>
                </figure>
              </div>
              <p>{"Host caps ideas per person."}</p>
            </div>
            <div className="pair rv">
              <h4>{"Suggestion deadline"}</h4>
              <div className="pg">
                <figure>
                  <div className="ph sm">
                    <FnpFinalZoom
                      src="/assets/fnp-final/da73738bcfb5f6e9.webp"
                      alt="Suggestion deadline, before"
                      className="zoom"
                    />
                  </div>
                  <figcaption>{"Before"}</figcaption>
                </figure>
                <figure>
                  <div className="ph sm">
                    <FnpFinalZoom
                      src="/assets/fnp-final/385a5df7e006cd88.webp"
                      alt="Suggestion deadline, after"
                      className="zoom"
                    />
                    <span className="mk" style={{ left: "86%", top: "22%" }}></span>
                  </div>
                  <figcaption className="af">{"After"}</figcaption>
                </figure>
              </div>
              <p>{"A countdown keeps picks moving."}</p>
            </div>
            <div className="pair rv">
              <h4>{"Combining gifts"}</h4>
              <div className="pg">
                <figure>
                  <div className="ph sm">
                    <FnpFinalZoom
                      src="/assets/fnp-final/9e41d5c968f50d20.webp"
                      alt="Combining gifts, before"
                      className="zoom"
                    />
                  </div>
                  <figcaption>{"Before"}</figcaption>
                </figure>
                <figure>
                  <div className="ph sm">
                    <FnpFinalZoom
                      src="/assets/fnp-final/c9ceb8c4f34cbb66.webp"
                      alt="Combining gifts, after"
                      className="zoom"
                    />
                    <span className="mk" style={{ left: "28%", top: "83%" }}></span>
                  </div>
                  <figcaption className="af">{"After"}</figcaption>
                </figure>
              </div>
              <p>{"Two ideas become one gift."}</p>
            </div>
            <div className="pair rv">
              <h4>{"Personalisation"}</h4>
              <div className="pg">
                <figure>
                  <div className="ph sm">
                    <FnpFinalZoom
                      src="/assets/fnp-final/2b409c83f361efcb.webp"
                      alt="Personalisation, before"
                      className="zoom"
                    />
                  </div>
                  <figcaption>{"Before"}</figcaption>
                </figure>
                <figure>
                  <div className="ph sm">
                    <FnpFinalZoom
                      src="/assets/fnp-final/2915951b12e52ab0.webp"
                      alt="Personalisation, after"
                      className="zoom"
                    />
                    <span className="mk" style={{ left: "50%", top: "55%" }}></span>
                  </div>
                  <figcaption className="af">{"After"}</figcaption>
                </figure>
              </div>
              <p>{"Wrap and a note from the group."}</p>
            </div>
          </div>
          <div className="comp">
            <h3>
              {"Later refinements "}
              <span className="tag" style={{ verticalAlign: "middle", marginLeft: "6px" }}>
                {"Not yet tested"}
              </span>
            </h3>
            <div className="refs">
              <div className="rf rv">
                <h4>{"Creating a circle"}</h4>
                <div className="rfx">
                  <div>
                    <small>{"Original"}</small>
                    <div className="ph sm">
                      <FnpFinalZoom
                        src="/assets/fnp-final/6b7f98a310e0f7b0.webp"
                        alt="Original gift details step, one of five"
                        className="zoom"
                      />
                    </div>
                    <span className="cnt">{"1 of 5 steps"}</span>
                  </div>
                  <span className="ar">{"→"}</span>
                  <div className="v">
                    <small>{"v3"}</small>
                    <div className="ph sm">
                      <FnpFinalZoom
                        src="/assets/fnp-final/bc1e2b4f368958ed.webp"
                        alt="v3 one-step create"
                        className="zoom"
                      />
                    </div>
                  </div>
                </div>
                <p>{"Profile, confirmation, occasion and details → one form."}</p>
              </div>
              <div className="rf rv">
                <h4>{"Navigation"}</h4>
                <div className="rfx">
                  <div>
                    <small>{"Original"}</small>
                    <div className="ph sm">
                      <FnpFinalZoom
                        src="/assets/fnp-final/1ef6f0d095a6a81a.webp"
                        alt="Original home with a Group Gift tab"
                        className="zoom"
                      />
                    </div>
                  </div>
                  <span className="ar">{"→"}</span>
                  <div className="v">
                    <small>{"v3"}</small>
                    <div className="ph sm">
                      <FnpFinalZoom
                        src="/assets/fnp-final/67d492c177132763.webp"
                        alt="v3 home with Gift Together in the icon row"
                        className="zoom"
                      />
                    </div>
                  </div>
                </div>
                <p>{"New tab → entry in FNP's own icon row."}</p>
              </div>
              <div className="rf rv">
                <h4>{"Next actions"}</h4>
                <div className="rfx">
                  <div>
                    <small>{"Original"}</small>
                    <div className="ph sm">
                      <FnpFinalZoom
                        src="/assets/fnp-final/efe1ab9206356196.webp"
                        alt="Original static group home"
                        className="zoom"
                      />
                    </div>
                  </div>
                  <span className="ar">{"→"}</span>
                  <div className="v">
                    <small>{"v3"}</small>
                    <div className="ph sm">
                      <FnpFinalZoom
                        src="/assets/fnp-final/ade67e246ac7e293.webp"
                        alt="v3 stage-driven circle home"
                        className="zoom"
                      />
                    </div>
                  </div>
                </div>
                <p>{"Static details → one next step per stage."}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec" id="case-fnp-circle-s8">
        <div className="wrap">
          <p className="sid">{"07 · Looking ahead"}</p>
          <div className="mf">
            <div className="ns rv">
              <small>{"NORTH STAR"}</small>
              <p className="big">{"Successfully delivered group gifts per month"}</p>
              <div className="fun">
                <span>{"Created"}</span>
                <em>{"›"}</em>
                <span>{"Joined"}</span>
                <em>{"›"}</em>
                <span>{"Finalised"}</span>
                <em>{"›"}</em>
                <span>{"Funded"}</span>
                <em>{"›"}</em>
                <span>{"Ordered"}</span>
                <em>{"›"}</em>
                <span>{"Delivered"}</span>
              </div>
              <div className="vp" aria-label="Validation priorities">
                <span>{"Real friend groups"}</span>
                <span>{"Payment trust"}</span>
                <span>{"Recovery flows"}</span>
                <span>{"Unit economics"}</span>
              </div>
            </div>
            <div className="rv">
              <div className="dims">
                <div>
                  <h4>{"Participation"}</h4>
                  <p>{"Members who suggest or vote"}</p>
                </div>
                <div>
                  <h4>{"Decision speed"}</h4>
                  <p>{"Voting open → gift finalised"}</p>
                </div>
                <div>
                  <h4>{"Financial completion"}</h4>
                  <p>{"Funded without one person covering"}</p>
                </div>
                <div>
                  <h4>{"Business growth"}</h4>
                  <p>{"Invite conversion, repeat circles"}</p>
                </div>
              </div>
              <p className="cap" style={{ marginTop: "14px" }}>
                {
                  "The real test: does the organiser do less? Measured by actions, reminders sent and perceived effort, not assumed."
                }
              </p>
              <details className="more">
                <summary>{"More proposed metrics"}</summary>
                <ul
                  style={{
                    margin: "0 0 14px",
                    paddingLeft: "18px",
                    color: "var(--sec)",
                    fontSize: "13.5px",
                  }}
                >
                  <li>{"Manual reminders sent by the organiser per circle"}</li>
                  <li>{"% of orders placed by someone other than the creator"}</li>
                  <li>{"Invited users who later buy on FNP"}</li>
                  <li>{"90-day repeat circle rate"}</li>
                  <li>{"Payment costs, refunds, abandoned funds and support load"}</li>
                </ul>
              </details>
            </div>
          </div>
        </div>
      </section>
      <section className="sec close dk" data-tracker-end aria-label="Closing">
        <div className="wrap">
          <p className="big">
            {"Collaboration isn't just about bringing people together. "}
            <em>{"It's about distributing responsibility."}</em>
          </p>
        </div>
      </section>
      
      
      
    </div>
  );
}
