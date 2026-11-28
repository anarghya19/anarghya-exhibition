import iterationArtwork from "./alchemic-iterations.json";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ImgHTMLAttributes,
  type PointerEvent,
} from "react";

function useReducedMotion() {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

export function ZoomImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        className="zoom-trigger"
        onClick={() => dialog.current?.showModal()}
        aria-label={`Enlarge ${props.alt ?? "image"}`}
      >
        <img {...props} />
      </button>
      <dialog
        ref={dialog}
        className="editorial-lightbox"
        aria-label={props.alt ?? "Enlarged image"}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <button
          type="button"
          aria-label="Close enlarged image"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <img src={props.src} alt={props.alt ?? ""} />
      </dialog>
    </>
  );
}

type PlaybackStep = { src: string; x: number; y: number; cap: string; fx?: string };
export function DashboardPlayback({ label, steps }: { label: string; steps: PlaybackStep[] }) {
  const reduced = useReducedMotion();
  const host = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [aimed, setAimed] = useState(false);
  const [ripple, setRipple] = useState(false);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (!manual) setPlaying(!reduced);
  }, [reduced, manual]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry?.isIntersecting ?? false),
      { threshold: 0.35 },
    );
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || !visible) return;
    const aim = window.setTimeout(() => setAimed(true), 400);
    const click = window.setTimeout(() => setRipple(true), 1800);
    const advance = window.setTimeout(() => {
      setActive((value) => (value + 1) % steps.length);
      setAimed(false);
      setRipple(false);
    }, 4200);
    return () => {
      clearTimeout(aim);
      clearTimeout(click);
      clearTimeout(advance);
    };
  }, [active, playing, visible, steps.length]);
  const current = steps[active]!;
  return (
    <div className="play" ref={host} role="group" aria-label={label}>
      <div className="chrome">
        <i />
        <i />
        <i />
        <span>{label}</span>
      </div>
      <div className="stage" style={{ aspectRatio: "1440/900" }}>
        {steps.map((step, index) => (
          <img
            key={step.src}
            src={step.src}
            alt={step.cap}
            loading="lazy"
            aria-hidden={active !== index}
            className={active === index ? `playback-active ${step.fx ?? "fade"}` : ""}
          />
        ))}
        <svg
          className="cursor"
          viewBox="0 0 24 24"
          aria-hidden="true"
          style={{ left: `${aimed ? current.x : 55}%`, top: `${aimed ? current.y : 72}%` }}
        >
          <path
            d="M4 2l15 9.5-6.6 1.4L9.6 20z"
            fill="var(--ink)"
            stroke="var(--cream)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
        <span
          key={`${active}-${ripple}`}
          className={`ripple${ripple ? " go" : ""}`}
          style={{ left: `${current.x}%`, top: `${current.y}%` }}
        />
      </div>
      <div className="ctl">
        <button
          type="button"
          className="pp"
          aria-label={`${playing ? "Pause" : "Play"} ${label}`}
          onClick={() => {
            setManual(true);
            setPlaying((value) => !value);
          }}
        >
          {playing ? "❚❚" : "▶"}
        </button>
        <div className="steps">
          {steps.map((step, index) => (
            <button
              type="button"
              key={step.cap}
              className={active === index ? "on" : ""}
              aria-pressed={active === index}
              onClick={() => {
                setManual(true);
                setPlaying(false);
                setActive(index);
                setAimed(true);
                setRipple(false);
              }}
            >
              {index + 1} · {step.cap}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

type ComparisonImage = {
  src: string;
  alt: string;
  width?: string;
  height?: string;
  loading?: string;
};
export function BeforeAfter({
  before,
  after,
  beforeLabel,
  afterLabel,
  aspect,
}: {
  before: ComparisonImage;
  after: ComparisonImage;
  beforeLabel: string;
  afterLabel: string;
  aspect: string;
}) {
  const [position, setPosition] = useState(50);
  const [used, setUsed] = useState(false);
  const dragging = useRef(false);
  const update = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition(Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)));
    setUsed(true);
  };
  return (
    <div
      className={`cmp${used ? " used" : ""}`}
      style={{ "--p": `${position}%`, aspectRatio: aspect } as CSSProperties}
      onPointerDown={(event) => {
        if ((event.target as Element).closest(".comparison-zoom")) return;
        dragging.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        update(event);
      }}
      onPointerMove={(event) => {
        if (dragging.current) update(event);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
    >
      <div className="ly">
        <img src={after.src} alt={after.alt} loading="lazy" />
      </div>
      <div className="ly b">
        <img src={before.src} alt={before.alt} loading="lazy" />
      </div>
      <span className="pl l">{beforeLabel}</span>
      <span className="pl r">{afterLabel}</span>
      <span className="bar" />
      <button
        type="button"
        className="hd"
        role="slider"
        aria-label={`Compare ${before.alt} and ${after.alt}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% before`}
        onKeyDown={(event) => {
          const delta = event.key === "ArrowLeft" ? -5 : event.key === "ArrowRight" ? 5 : 0;
          if (delta || event.key === "Home" || event.key === "End") {
            event.preventDefault();
            setUsed(true);
            setPosition((value) =>
              event.key === "Home"
                ? 0
                : event.key === "End"
                  ? 100
                  : Math.max(0, Math.min(100, value + delta)),
            );
          }
        }}
      >
        ‹ ›
      </button>
      <span className="dh">drag the bar to compare ↔</span>
      <div className="comparison-zoom">
        <ZoomImage src={before.src} alt={before.alt} />
        <ZoomImage src={after.src} alt={after.alt} />
      </div>
    </div>
  );
}

export function Wireframe({ recipe }: { recipe: string }) {
 const source = (iterationArtwork as Record<string,string>)[recipe];
 return <div className="wf"><img src={source} alt="Original layout iteration wireframe" /></div>;
}

// Values transcribed from the supplied reference, not inferred from new research.
const rows = [
  { name: "Mean (all attempts)", before: 135.4, after: 53, bad: false },
  { name: "Business", before: 180, after: 25.3, bad: false },
  { name: "Research", before: 151.1, after: 44, bad: false },
  { name: "Brand / marketing", before: 75, after: 89.8, bad: true },
];
function useInViewAnimation() {
  const host = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  return { host, shown };
}
export function TaskPerformanceChart() {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(800);
  const { host, shown } = useInViewAnimation();
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry?.contentRect.width ?? 800));
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, []);
  const narrow = width < 520,
    height = narrow ? 360 : 300;
  const start = narrow ? 14 : 170,
    end = width - 20;
  const px = (value: number) => start + ((end - start) * value) / 200;
  return (
    <div ref={host} className={`task-chart${shown ? " go" : ""}`}>
      <div ref={box}>
        <svg
          role="img"
          aria-label="Before and after task times: mean 135.4 to 53 seconds; business 180 (timed out) to 25.3; research 151.1 to 44; brand and marketing 75 to 89.8, slower"
          viewBox={`0 0 ${width} ${height}`}
          style={{ height }}
        >
          {[0, 50, 100, 150, 200].map((value) => (
            <g key={value}>
              <line x1={px(value)} x2={px(value)} y1={20} y2={height - 36} stroke="var(--ink-2)" />
              {(!narrow || value % 100 === 0) && (
                <text
                  x={px(value)}
                  y={height - 14}
                  fill="var(--cream-2)"
                  fontSize="12"
                  textAnchor="middle"
                >
                  {value}s
                </text>
              )}
            </g>
          ))}
          {rows.map((row, index) => {
            const y = (narrow ? 34 : 20) + ((height - 60) / 4) * (index + (narrow ? 0.55 : 0.5));
            const color = row.bad ? "var(--ink-3)" : "var(--project-accent)";
            return (
              <g key={row.name}>
                <text
                  x="0"
                  y={narrow ? y - 26 : y + 5}
                  fill="var(--cream)"
                  fontSize={narrow ? 12 : 14}
                  fontWeight="500"
                >
                  {row.name}
                  {narrow && row.bad ? " · slower, read 24 not 19" : ""}
                </text>
                <circle
                  cx={px(row.before)}
                  cy={y}
                  r="8"
                  fill="var(--ink)"
                  stroke="var(--ink-3)"
                  strokeWidth="3"
                />
                <line
                  className="dl"
                  pathLength="1"
                  x1={px(row.before)}
                  x2={px(row.after)}
                  y1={y}
                  y2={y}
                  stroke={color}
                  strokeWidth="4"
                  strokeLinecap="round"
                  style={{ transitionDelay: `${index * 0.15}s` }}
                />
                <circle className="dot" cx={px(row.after)} cy={y} r="9" fill={color} />
                <text
                  x={px(row.before)}
                  y={narrow ? y + 24 : y - 14}
                  fill="var(--cream-2)"
                  fontSize="12"
                  textAnchor={row.bad ? "end" : "middle"}
                  dx={row.bad ? -8 : 0}
                >
                  {row.before}s{!narrow && row.before === 180 ? " · timed out" : ""}
                </text>
                <text
                  x={px(row.after)}
                  y={narrow ? y + 24 : y - 14}
                  fill="var(--cream)"
                  fontSize="12"
                  fontWeight="600"
                  textAnchor={row.bad ? "start" : "middle"}
                  dx={row.bad ? 8 : 0}
                >
                  {row.after}s
                </text>
                {!narrow && row.bad && (
                  <text x={px(row.after) + 18} y={y + 6} fill="var(--cream)" fontSize="12">
                    slower, and read 24 instead of 19
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export function EaseGauge({
  value,
  color,
  label,
}: {
  value: number;
  color: string;
  label: string;
}) {
  const { host, shown } = useInViewAnimation();
  const radius = 60,
    start = Math.PI * 0.75,
    span = Math.PI * 1.5;
  const point = (angle: number) => [75 + radius * Math.cos(angle), 72 + radius * Math.sin(angle)];
  const [x1, y1] = point(start),
    [x2, y2] = point(start + span);
  const path = `M${x1} ${y1} A60 60 0 1 1 ${x2} ${y2}`;
  return (
    <div
      ref={host}
      className={`gauge${shown ? " go" : ""}`}
      aria-label={`${label}: ${value} out of 7`}
    >
      <svg viewBox="0 0 150 130" aria-hidden="true">
        <path d={path} fill="none" stroke="var(--ink-2)" strokeWidth="12" strokeLinecap="round" />
        <path
          className="gf"
          pathLength="1"
          style={{ "--g": 1 - value / 7 } as CSSProperties}
          d={path}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <text x="75" y="84" fill="var(--cream)" fontSize="30" fontWeight="600" textAnchor="middle">
          {value}
        </text>
      </svg>
      {label}
    </div>
  );
}

export function TaskSquares({
  label,
  before,
  total,
}: {
  label: string;
  before: number;
  total: number;
}) {
  const { host, shown } = useInViewAnimation();
  return (
    <div ref={host} className={`sq${shown ? " go" : ""}`}>
      <small>{label}</small>
      <div
        className="row"
        role="img"
        aria-label={`${before} of ${total} before, ${total} of ${total} after`}
      >
        {Array.from({ length: total }, (_, index) => (
          <i key={`b${index}`} className={index < before ? "b" : ""} />
        ))}
        <em>→</em>
        {Array.from({ length: total }, (_, index) => (
          <i
            key={`a${index}`}
            className="a"
            style={{ transitionDelay: `${0.6 + index * 0.08}s` }}
          />
        ))}
        <b>
          {before}/{total} → {total}/{total}
        </b>
      </div>
    </div>
  );
}
