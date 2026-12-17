import Image from "next/image";
import type { Project } from "@/types/portfolio";

export function WorkDiagram({ performance }: { performance: boolean }) {
  return (
    <figure
      className="diagram"
      data-performance={performance}
      aria-hidden="true"
    >
      <svg viewBox="0 0 480 380" fill="none">
        {Array.from({ length: 22 }, (_, i) => (
          <rect
            key={i}
            x="-99"
            y="-99"
            width="198"
            height="198"
            rx="8"
            stroke={i % 7 === 0 ? "#f6f5f0" : "currentColor"}
            vectorEffect="non-scaling-stroke"
            strokeWidth={i % 7 === 0 ? 1.8 : 1.25}
            style={{
              transform: performance
                ? `translate(${47 + i * 18}px, ${195 + Math.sin(i * 0.36) * 51}px) scale(.05, ${0.22 + i * 0.042})`
                : `translate(240px, ${90 + i * 9.5}px) scale(1.3,.52) rotate(45deg)`,
              transitionDelay: i * 12 + "ms",
            }}
          />
        ))}
      </svg>
      <figcaption>
        {performance
          ? "Web performance / Core Web Vitals"
          : "Component architecture / Micro-frontends"}
      </figcaption>
    </figure>
  );
}

function Tomato() {
  return (
    <svg viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
      <path
        fill="#21221b"
        d="M3 9h2V7h3V6H6V4h4v1h2V2h3v3h4v2h-2v1h3v2h2v3h1v5h-2v2h-3v2H7v-1H4v-2H2v-3H1v-5h2z"
      />
      <path
        fill="#f3411b"
        d="M4 10h2V8h12v1h1v2h2v2h1v4h-2v2h-3v2H8v-1H5v-2H3v-3H2v-3h2z"
      />
      <path
        fill="#b52d12"
        d="M20 13h2v4h-2v2h-3v2H8v-1H5v-2h3v1h7v-1h3v-2h2z"
      />
      <path fill="#fff5c3" d="M5 12h2v-1h2v2H7v2H5z" />
      <path
        fill="#7bad40"
        d="M7 5h2v1h4V3h1v3h4v1h-3v1h2v1h-4v2h-2V9H7V8h3V7H8V6H7z"
      />
    </svg>
  );
}
function Ledger() {
  return (
    <svg viewBox="0 0 600 460" fill="none" aria-hidden="true">
      {Array.from({ length: 39 }, (_, i) => {
        const start = 110 + i * 8,
          end = 60 + Math.floor(i / 13) * 128 + (i % 13) * 5;
        return (
          <path
            key={i}
            d={`M-5 ${start}H110 C290 ${start} 310 ${end} 490 ${end}H605`}
            stroke={i < 13 ? "#dce4e0" : i < 26 ? "#ff6436" : "#8c9ca2"}
            strokeWidth="1.8"
            style={{ "--wave-row": (i - 19) / 19 } as React.CSSProperties}
          />
        );
      })}
    </svg>
  );
}

export function ProjectPoster({ project: p }: { project: Project }) {
  return (
    <div aria-hidden="true" className={"poster " + p.id}>
      {p.id === "numa" ? (
        <>
          <b>NUMA</b>
          {[1, 2].map((n) => (
            <div key={n} className="device">
              <Image
                src={"/numa" + n + ".webp"}
                alt=""
                width={314}
                height={680}
              />
            </div>
          ))}
        </>
      ) : p.id === "whos-in-the-fridge" ? (
        <>
          <div className="pixel">
            <Tomato />
          </div>
          <span>
            Who’s in
            <br />
            the Fridge?
          </span>
        </>
      ) : p.id === "bankshift-ai" ? (
        <>
          <Ledger />
          <span>
            BankShift <sup>AI</sup>
          </span>
          <small>IFRS 18</small>
        </>
      ) : (
        <span>{p.title}</span>
      )}
    </div>
  );
}
