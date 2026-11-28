import { useEffect, useRef, useState, type ReactNode } from "react";
import data from "./fnp-final-data.json";
import images from "./fnp-final-images.json";

const imageSource = (key: string) => (images as Record<string, string>)[key]!;
type Flow = { t: string; d: string; s: [string, string, number[] | null, number?][] };
const flows = data.F as unknown as Flow[];
const flowNames = ["Create", "Join", "Discover", "Vote", "Pay", "Deliver"];
const returning = [
  ["G1", "Live circle bar", "Next action, above FNP's nav"],
  ["G2", "Gift together from reminders", "When people already plan"],
  ["G3", "Circles in My Reminders", "No new tab in FNP's nav"],
];

function ImageDialog({
  src,
  alt,
  children,
  className = "zoom",
}: {
  src: string;
  alt: string;
  children: ReactNode;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => dialog.current?.showModal()}
        aria-label={`Enlarge ${alt}`}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        className="lb"
        aria-label={alt}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button
          type="button"
          className="x"
          onClick={() => dialog.current?.close()}
          aria-label="Close enlarged image"
        >
          ×
        </button>
        <img src={src} alt={alt} />
        <p>{alt}</p>
      </dialog>
    </>
  );
}
export function FnpFinalZoom({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <ImageDialog src={src} alt={alt} className="final-image-zoom">
      <img className={className} src={src} alt={alt} loading="lazy" />
    </ImageDialog>
  );
}
export function FnpFinalImageLink({
  src,
  alt,
  children,
}: {
  src: string;
  alt: string;
  children: ReactNode;
}) {
  return (
    <ImageDialog src={src} alt={alt} className="link">
      {children}
    </ImageDialog>
  );
}

export function FnpFinalPlayer() {
  const host = useRef<HTMLDivElement>(null);
  const [flowIndex, setFlowIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduced = useRef(true);
  useEffect(() => {
    reduced.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPlaying(!reduced.current);
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[0]?.isIntersecting ?? false),
      { threshold: 0.35 },
    );
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  const flow = flows[flowIndex]!;
  useEffect(() => {
    if (!playing || !visible) return;
    if (step === flow.s.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(
      () => setStep((current) => current + 1),
      reduced.current ? 2600 : 3150,
    );
    return () => clearTimeout(timer);
  }, [playing, visible, step, flow]);
  const load = (index: number) => {
    setFlowIndex(index);
    setStep(0);
    setPlaying(!reduced.current);
  };
  const selected = flow.s[step]!;
  return (
    <div className="player rv" ref={host}>
      <div className="ptabs" role="tablist" aria-label="Product walkthrough">
        {flowNames.map((name, index) => (
          <button
            key={name}
            type="button"
            role="tab"
            id={`fnp-flow-tab-${index}`}
            aria-controls="fnp-flow-panel"
            aria-selected={flowIndex === index}
            tabIndex={flowIndex === index ? 0 : -1}
            onClick={() => load(index)}
            onKeyDown={(event) => {
              const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
              if (delta) {
                event.preventDefault();
                const next = (index + delta + flows.length) % flows.length;
                load(next);
                host.current?.querySelector<HTMLButtonElement>(`#fnp-flow-tab-${next}`)?.focus();
              }
            }}
          >
            {name}
            <i
              style={{
                width: flowIndex === index ? `${((step + 1) / flow.s.length) * 100}%` : "0%",
              }}
            />
          </button>
        ))}
      </div>
      <div
        className="pbody"
        role="tabpanel"
        id="fnp-flow-panel"
        aria-labelledby={`fnp-flow-tab-${flowIndex}`}
      >
        <div className="pside">
          <h3>{flow.t}</h3>
          <p>{flow.d}</p>
          <div className="pctl">
            <button
              type="button"
              className="pri"
              onClick={() => {
                if (step === flow.s.length - 1) setStep(0);
                setPlaying((current) => !current);
              }}
            >
              {playing ? "❚❚ Pause" : "▶ Play"}
            </button>
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setPlaying(true);
              }}
            >
              ↺ Replay
            </button>
          </div>
          <div className="prog" aria-hidden="true">
            {flow.s.map((screen, index) => (
              <i key={screen[0]}>
                <b style={{ width: index <= step ? "100%" : "0%" }} />
              </i>
            ))}
          </div>
          <p className="cap">
            <button
              type="button"
              className="link"
              onClick={() =>
                (document.getElementById("fnp-final-gallery") as HTMLDialogElement)?.showModal()
              }
            >
              View all screens
            </button>
          </p>
        </div>
        <div className="pscr">
          <img
            key={selected[0]}
            className={`on${selected[3] ? " sheet" : ""}`}
            src={imageSource(selected[0])}
            alt={selected[1]}
          />
          {playing && visible && selected[2] && !reduced.current && (
            <span
              key={`${flowIndex}-${step}`}
              className="tap go"
              style={{
                left: `${selected[2][0]}%`,
                top: `${selected[2][1]}%`,
                animationDelay: "2.6s",
              }}
            />
          )}
        </div>
        <div className="pnotes">
          {flow.s.map((screen, index) => (
            <button
              type="button"
              className={`pnote${index === step ? " on" : ""}`}
              key={screen[0]}
              aria-current={index === step ? "step" : undefined}
              onClick={() => {
                setPlaying(false);
                setStep(index);
              }}
            >
              <b>
                {index + 1}. {screen[1]}
              </b>
            </button>
          ))}
        </div>
      </div>
      <div className="ret">
        <h4>Coming back later</h4>
        {returning.map(([key, title, caption]) => (
          <figure key={key}>
            <div className="ph sm">
              <FnpFinalZoom src={imageSource(key!)} alt={title!} />
            </div>
            <figcaption>
              <b>{title}</b>
              {caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export function FnpFinalGallery() {
  const keys = [
    ...flows.flatMap((flow) => flow.s.map((screen) => [screen[0], screen[1]])),
    ...returning.map(([key, title]) => [key!, title!]),
  ];
  return (
    <div className="galg">
      {keys.map(([key, label]) => (
        <figure key={key}>
          <div className="ph sm">
            <FnpFinalZoom src={imageSource(key!)} alt={label!} />
          </div>
          <figcaption>{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function FnpFinalEdges() {
  const [active, setActive] = useState(0);
  const buttons = useRef<HTMLDivElement>(null);
  const edge = data.X[active]!;
  const height = Math.max(edge.b.length * 58, 150);
  return (
    <>
      <div className="stiles" role="tablist" aria-label="Edge cases" ref={buttons}>
        {data.X.map((item, index) => (
          <button
            key={item.k}
            type="button"
            role="tab"
            id={`fnp-edge-${index}`}
            aria-controls="fnp-edge-panel"
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
              if (delta) {
                event.preventDefault();
                const next = (index + delta + data.X.length) % data.X.length;
                setActive(next);
                buttons.current?.querySelector<HTMLButtonElement>(`#fnp-edge-${next}`)?.focus();
              }
            }}
          >
            {item.n}
          </button>
        ))}
      </div>
      <div
        className="tpanel"
        role="tabpanel"
        id="fnp-edge-panel"
        aria-labelledby={`fnp-edge-${active}`}
      >
        <div className="scen">
          <div className="ph">
            <FnpFinalZoom src={imageSource(edge.k)} alt={`${edge.n} screen`} />
          </div>
          <div className="tree">
            <svg
              viewBox={`0 0 560 ${height}`}
              role="img"
              aria-label={`${edge.root}: ${edge.b.join("; ")}`}
            >
              <rect x="0" y={height / 2 - 34} width="210" height="68" rx="12" fill="#242424" />
              <foreignObject x="12" y={height / 2 - 32} width="186" height="64">
                <div
                  style={{
                    color: "white",
                    fontSize: "13px",
                    fontWeight: 600,
                    lineHeight: 1.35,
                    height: "64px",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {edge.root}
                </div>
              </foreignObject>
              {edge.b.map((branch, index) => {
                const y = ((index + 0.5) * height) / edge.b.length;
                return (
                  <g key={branch}>
                    <path
                      d={`M210 ${height / 2} C260 ${height / 2},260 ${y},300 ${y}`}
                      fill="none"
                      stroke="#7D8035"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="300"
                      y={y - 20}
                      width="258"
                      height="40"
                      rx="10"
                      fill={index === 0 ? "#E8EBDD" : "#fff"}
                      stroke="#E6E3DF"
                    />
                    <foreignObject x="312" y={y - 19} width="234" height="38">
                      <div
                        style={{
                          fontSize: "12px",
                          fontWeight: 600,
                          lineHeight: 1.25,
                          height: "38px",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        {branch}
                      </div>
                    </foreignObject>
                  </g>
                );
              })}
            </svg>
            <div className="sline">
              <span>
                <b>On screen:</b> {edge.on}
              </span>
              <span>
                <b>Proposed:</b> {edge.pro}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function FnpFinalSafeguards() {
  const rows = [
    ["Two members tap Place order", "Lock checkout", "Second sees “in progress”"],
    ["Friend opens an expired link", "Ideas still open?", "Host approves, or read-only"],
    ["Paid member exits", "Refund to source", "Others consent to new shares"],
  ];
  return (
    <svg
      viewBox="0 0 960 150"
      role="img"
      aria-label="Lock checkout, validate expired invites and refund departing members"
    >
      {rows.map((row, index) => (
        <g key={row[0]}>
          {row.map((text, step) => (
            <g key={text}>
              <rect
                x={index * 320}
                y={step * 50}
                width="300"
                height="36"
                rx="9"
                fill={step === 1 ? "#E8EBDD" : "#fff"}
                stroke="#E6E3DF"
              />
              <text
                x={index * 320 + 12}
                y={step * 50 + 22}
                fontSize="12.5"
                fontWeight="600"
                fill="#242424"
              >
                {text}
              </text>
              {step < 2 && (
                <path
                  d={`M${index * 320 + 150} ${step * 50 + 36}v14`}
                  stroke="#7D8035"
                  strokeWidth="1.5"
                />
              )}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
