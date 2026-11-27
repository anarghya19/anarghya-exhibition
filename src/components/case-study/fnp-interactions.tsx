import { useEffect, useRef, useState } from "react";
import images from "./fnp-images.json";
import data from "./fnp-flow-data.json";
import { ZoomImage } from "./alchemic-interactions";

const source = (key: string) => (images as Record<string, string>)[key]!;
const flows = data.flows as [string, string, [string, string][]][];
const changes = data.changes as [string, string, string, string][];

export function FnpFlows() {
  return (
    <div id="fnp-flows">
      {flows.map(([title, description, screens], index) => (
        <div className="flow" key={title}>
          <div className="fh">
            <span className="k">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <span className="cnt">{screens.length} screens</span>
          </div>
          <div
            className="row"
            tabIndex={0}
            role="region"
            aria-label={`${title} screens, horizontally scrollable`}
            onKeyDown={(event) => {
              if (
                event.target !== event.currentTarget ||
                !["ArrowLeft", "ArrowRight"].includes(event.key)
              )
                return;
              event.preventDefault();
              event.currentTarget.scrollBy({
                left: event.key === "ArrowRight" ? 216 : -216,
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              });
            }}
          >
            {screens.map(([number, caption]) => (
              <figure key={number}>
                <ZoomImage
                  className="zoom"
                  src={source(`s${number}`)}
                  alt={caption}
                  width={393}
                  height={852}
                  loading="lazy"
                />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function FnpChanges() {
  return (
    <div className="chg">
      {changes.map(([before, after, title, description]) => (
        <div className="pair" key={title}>
          <div className="ph">
            <h4>{title}</h4>
            <p>{description}</p>
          </div>
          <figure>
            <span className="tagb">Before</span>
            <ZoomImage
              className="zoom"
              src={source(before)}
              alt={`${title}, before testing`}
              loading="lazy"
            />
          </figure>
          <span className="arr">→</span>
          <figure>
            <span className="tagb a">After</span>
            <ZoomImage
              className="zoom"
              src={source(after)}
              alt={`${title}, after testing`}
              loading="lazy"
            />
          </figure>
        </div>
      ))}
    </div>
  );
}

export function FnpCount({ value }: { value: number }) {
  const host = useRef<HTMLElement>(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const animate = (now: number) => {
          const progress = Math.min(1, (now - start) / 1100);
          setDisplay(Math.round(value * (1 - (1 - progress) ** 3)));
          if (progress < 1) frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.2 },
    );
    if (host.current) observer.observe(host.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <strong ref={host}>{display}%</strong>;
}
