"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import "./project-visual.css";

export type ProjectVisualKind = "relay" | "groven" | "metups" | "shoeverse" | "hired";

const descriptions: Record<ProjectVisualKind, string> = {
  relay: "An isometric workflow console connecting triggers, actions, and completed tasks.",
  groven: "Three connected tenant servers with active data flowing between them.",
  metups: "Floating event and conversation cards connected across a shared platform.",
  shoeverse: "An architectural shoe display with a floating sneaker and product details.",
  hired: "An isometric city map with connected pickup and delivery locations.",
};

function Ground() {
  return (
    <g className="pv-ground" fill="none">
      <path d="m88 171 142-72 142 72-142 72Z" />
      <path d="m112 183 142-72M136 195l142-72M160 207l142-72M184 219l142-72M208 231l142-72" />
      <path d="m112 159 142 72M136 147l142 72M160 135l142 72M184 123l142 72M208 111l142 72" />
    </g>
  );
}

function Relay() {
  return (
    <>
      <Ground />
      <ellipse className="pv-shadow" cx="235" cy="202" rx="116" ry="18" />
      <g className="pv-float">
        <path className="pv-side" d="m124 165 199 34 22-15-199-34Z" />
        <path className="pv-side" d="m124 165 199 34v6l-199-34Z" />
        <path className="pv-surface" d="m124 165 22-15v6l-22 15Z" />
        <path className="pv-side" d="m139 49 7-5 190 33v112l-7 5Z" />
        <path className="pv-surface" d="m139 49 190 33v112l-190-33Z" />
        <path className="pv-line" d="m145 55 178 31v99l-178-31Z" />
        <g transform="matrix(1 .173 0 1 149 60)">
          <path className="pv-detail" d="M0 11h170" />
          <circle className="pv-dot" cx="5" cy="5" r="1.6" />
          <circle className="pv-dot" cx="12" cy="5" r="1.6" />
          <circle className="pv-dot" cx="19" cy="5" r="1.6" />
          <path className="pv-detail" d="M127 5h35" />
          <path className="pv-wire" d="M31 48h23V30h25M54 48v20h25M107 30h18v18h15M107 68h18V48" />
          <path className="pv-signal" d="M31 48h23V30h25M54 48v20h25M107 30h18v18h15M107 68h18V48" />
          <g className="pv-node">
            <rect className="pv-side" x="7" y="38" width="26" height="20" rx="1.5" />
            <rect className="pv-surface" x="5" y="36" width="26" height="20" rx="1.5" />
            <path className="pv-accent-line" d="m19 39-6 8h5l-2 6 7-9h-5Z" />
          </g>
          <g className="pv-node pv-delay-one">
            <rect className="pv-side" x="81" y="22" width="28" height="21" rx="1.5" />
            <rect className="pv-surface" x="79" y="20" width="28" height="21" rx="1.5" />
            <path className="pv-detail" d="m88 26-5 5 5 5m10-10 5 5-5 5m-4-12-3 14" />
          </g>
          <g className="pv-node pv-delay-two">
            <rect className="pv-side" x="81" y="60" width="28" height="21" rx="1.5" />
            <rect className="pv-surface" x="79" y="58" width="28" height="21" rx="1.5" />
            <path className="pv-detail" d="M85 65h16m-16 5h12m-12 5h7" />
          </g>
          <rect className="pv-side" x="142" y="40" width="24" height="20" rx="1.5" />
          <rect className="pv-surface pv-accent-border" x="140" y="38" width="24" height="20" rx="1.5" />
          <path className="pv-accent-line" d="m146 48 4 4 8-9" />
          <path className="pv-detail" d="M5 87h19m5 0h7m99 0h28" />
        </g>
        <path className="pv-detail" d="m180 175 7 1m8 2 7 1m8 1 7 1m8 2 7 1" />
        <circle className="pv-status" cx="305" cy="193" r="2" />
      </g>
      <g className="pv-float pv-delay-two">
        <path className="pv-side" d="m337 172 26 5v30l-26-5Z" />
        <path className="pv-surface" d="m327 178 26 5v30l-26-5Z" />
        <path className="pv-surface" d="m327 178 10-6 26 5-10 6Z" />
        <path className="pv-side" d="m353 183 10-6v30l-10 6Z" />
        <path className="pv-detail" d="m332 193 15 3m-15 3 15 3m-15 3 9 2" />
        <circle className="pv-status" cx="340" cy="188" r="1.7" />
      </g>
    </>
  );
}

function Server({ x, y, levels = 4 }: { x: number; y: number; levels?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="pv-side" d="m0 0 43 14 29-16-43-14Z" />
      <path className="pv-surface" d="m0 0 43 14v8L0 8Z" />
      <path className="pv-side" d="m43 14 29-16v8L43 22Z" />
      {Array.from({ length: levels }, (_, index) => {
        const top = -14 - index * 22;
        return (
          <g key={index} transform={`translate(3 ${top})`}>
            <path className="pv-surface" d="m0 0 38 12 25-14-38-12Z" />
            <path className={`pv-surface ${index === 1 ? "pv-accent-border" : ""}`} d="m0 0 38 12v17L0 17Z" />
            <path className="pv-side" d="m38 12 25-14v17L38 29Z" />
            <path className="pv-detail" d="m6 7 19 6m-19-2 19 6m19-6 13-7m-13 11 13-7" />
            <circle className={index === 1 ? "pv-status" : "pv-dot"} cx="31" cy="18" r="1.5" />
            {index === levels - 1 && <path className="pv-detail" d="m9-3 20 6M14-6l20 6M19-9l20 6M24-11l20 6" />}
          </g>
        );
      })}
    </g>
  );
}

function Groven() {
  return (
    <>
      <Ground />
      <ellipse className="pv-shadow" cx="229" cy="201" rx="100" ry="17" />
      <path className="pv-wire" d="m180 187 50 26 68-35m-68 35v-40" />
      <path className="pv-signal" d="m180 187 50 26 68-35m-68 35v-40" />
      <g className="pv-float pv-delay-one"><Server x={210} y={144} levels={4} /></g>
      <g className="pv-float"><Server x={139} y={174} levels={4} /></g>
      <g className="pv-float pv-delay-two"><Server x={226} y={186} levels={4} /></g>
      <g transform="translate(190 219)">
        <path className="pv-surface" d="m0 0 33 10 26-13-33-10Z" />
        <path className="pv-side" d="m0 0 33 10v5L0 5Zm33 10 26-13v5L33 15Z" />
        <path className="pv-accent-line" d="m14-2 17 5 13-6-17-5Z" />
        <circle className="pv-status" cx="27" cy="-1" r="2" />
      </g>
    </>
  );
}

function Metups() {
  return (
    <>
      <Ground />
      <ellipse className="pv-shadow" cx="232" cy="197" rx="106" ry="19" />
      <path className="pv-surface" d="m121 177 117-55 108 48-117 58Z" />
      <path className="pv-side" d="m121 177 108 51v6l-108-51Zm108 51 117-58v6l-117 58Z" />
      <path className="pv-wire" d="m159 172 62 29 77-39m-77 39v-59" />
      <path className="pv-signal" d="m159 172 62 29 77-39m-77 39v-59" />
      <g className="pv-float">
        <path className="pv-side" d="m188 56 6-4 83 18v105l-6 4Z" />
        <path className="pv-surface" d="m188 56 83 18v105l-83-18Z" />
        <g transform="matrix(1 .217 0 1 195 65)">
          <path className="pv-detail" d="M0 14h69" />
          <path className="pv-accent-line" d="M7 3h24M7 7h14" />
          <rect className="pv-tint" x="7" y="23" width="55" height="35" rx="2" />
          <path className="pv-detail" d="m14 50 11-13 9 8 11-15 11 20" />
          <circle className="pv-status" cx="18" cy="31" r="2" />
          <path className="pv-detail" d="M7 67h45M7 73h33" />
          <circle className="pv-surface" cx="12" cy="86" r="5" />
          <circle className="pv-surface" cx="20" cy="86" r="5" />
          <circle className="pv-surface" cx="28" cy="86" r="5" />
          <path className="pv-accent-line" d="M45 84h17m-17 4h10" />
        </g>
      </g>
      <g className="pv-float pv-delay-one">
        <path className="pv-side" d="m112 112 6-4 54 12v65l-6 4Z" />
        <path className="pv-surface" d="m112 112 54 12v65l-54-12Z" />
        <g transform="matrix(1 .222 0 1 119 124)">
          <circle className="pv-tint" cx="8" cy="6" r="6" />
          <path className="pv-detail" d="M20 3h20m-20 5h13M0 24h39M0 30h30M0 36h35" />
          <path className="pv-accent-line" d="M0 48h18" />
        </g>
      </g>
      <g className="pv-float pv-delay-two">
        <path className="pv-side" d="m292 115 5-3 49-23v61l-5 3Z" />
        <path className="pv-surface" d="m286 118 55-26v61l-55 26Z" />
        <g transform="matrix(1 -.47 0 1 293 123)">
          <path className="pv-detail" d="M0 9h40m-40 6h25M0 28h40m-40 6h33" />
          <path className="pv-accent-line" d="m29 44 4 4 9-10" />
          <circle className="pv-status" cx="5" cy="44" r="2" />
        </g>
      </g>
    </>
  );
}

function Shoeverse() {
  return (
    <>
      <Ground />
      <ellipse className="pv-shadow" cx="235" cy="200" rx="110" ry="18" />
      <path className="pv-surface" d="m119 170 110-48 115 51-110 49Z" />
      <path className="pv-side" d="m119 170 115 52v8l-115-52Zm115 52 110-49v8l-110 49Z" />
      <path className="pv-surface" d="m145 159 87-38 84 37-87 39Z" />
      <path className="pv-side" d="m145 159 84 38v13l-84-38Zm84 38 87-39v13l-87 39Z" />
      <g className="pv-float">
        <path className="pv-side" d="m160 132 7 13 69 27c15 6 24 6 40-2l22-11v-9l-34-13Z" />
        <path className="pv-surface" d="m160 126 13-33 25 11 11 21 40 9c11 2 12 9 30 10 10 1 20 6 19 13-1 7-19 15-31 15-15 0-24-3-39-9l-57-22c-10-4-13-7-11-15Z" />
        <path className="pv-side" d="m173 93 13-5 24 12 7 17-8 8-11-21Z" />
        <path className="pv-line" d="m165 132 63 25c17 7 32 12 49 4l17-8" />
        <path className="pv-detail" d="m171 104 20 9 10 20-12 10m14-25 8-1m-5 7 11-2m-7 8 13-3m-7 8 13-3m-1 2 6 19m26-13-8 13m-10-15 20 8m7-3 9 5" />
        <path className="pv-accent-line" d="m199 139 21 8 18-4m-35-1 17 7 10-3" />
        <path className="pv-detail" d="m170 144 1 4m7-1 1 4m7-1 1 4m7-1 1 4m7-1 1 4m7-1 1 4" />
      </g>
      <g className="pv-float pv-delay-two">
        <path className="pv-side" d="m301 85 5-3 32 10v56l-5 3Z" />
        <path className="pv-surface" d="m301 85 32 10v56l-32-10Z" />
        <path className="pv-detail" d="m307 96 19 6m-19 0 12 4m-12 10 19 6m-19 0 19 6m-19 0 10 3" />
        <path className="pv-accent-line" d="m309 131 4 5 9-7" />
      </g>
      <path className="pv-detail" strokeDasharray="2 5" d="m317 155 1 17-16 7" />
    </>
  );
}

function Hired() {
  return (
    <>
      <Ground />
      <ellipse className="pv-shadow" cx="230" cy="203" rx="115" ry="18" />
      <path className="pv-side" d="m106 160 126 61 128-62v10l-128 62-126-61Z" />
      <path className="pv-surface" d="m106 160 126-61 128 60-128 62Z" />
      <path className="pv-detail" d="m131 148 126 61m-101-74 127 62m-102-74 126 61m-101-73 126 61m-200 0 125-61m-100 73 125-61m-100 73 125-61m-100 73 125-61" />
      <path className="pv-route-underlay" d="m157 160 50 25 51-25-51-25 26-12 49 24 26-12" />
      <path className="pv-route" d="m157 160 50 25 51-25-51-25 26-12 49 24 26-12" />
      <path className="pv-signal" d="m157 160 50 25 51-25-51-25 26-12 49 24 26-12" />
      <g className="pv-float">
        <path className="pv-side" d="m140 120 18 8 17-8v30l-17 8-18-8Z" />
        <path className="pv-surface" d="m140 120 18 8v30l-18-8Z" />
        <path className="pv-surface" d="m140 120 17-8 18 8-17 8Z" />
        <path className="pv-detail" d="m145 132 8 4m-8 3 8 4m11-8 6-3m-6 10 6-3" />
        <path className="pv-accent-line" d="m150 143 7 3v10" />
      </g>
      <g className="pv-float pv-delay-two">
        <path className="pv-side" d="m285 104 19 9 18-9v27l-18 9-19-9Z" />
        <path className="pv-surface" d="m285 104 19 9v27l-19-9Z" />
        <path className="pv-surface" d="m285 104 18-9 19 9-18 9Z" />
        <path className="pv-detail" d="m291 116 7 3m-7 4 7 3m12-7 7-3m-7 10 7-3" />
      </g>
      <g className="pv-float pv-delay-one">
        <path className="pv-surface" d="M242 95c0-9-7-16-16-16s-16 7-16 16c0 12 16 27 16 27s16-15 16-27Z" />
        <circle className="pv-accent-border pv-tint" cx="226" cy="95" r="6" />
        <path className="pv-detail" strokeDasharray="2 4" d="M226 125v17" />
      </g>
      <g transform="translate(218 177)">
        <path className="pv-surface" d="m0 0 13-6 16 8-13 6Z" />
        <path className="pv-side" d="m0 0 16 8v9L0 9Zm16 8 13-6v9l-13 6Z" />
        <path className="pv-accent-line" d="m5 2 13 6v5" />
      </g>
    </>
  );
}

const scenes = { relay: Relay, groven: Groven, metups: Metups, shoeverse: Shoeverse, hired: Hired };

export function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const Scene = scenes[kind];

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => { container.dataset.active = String(entry.isIntersecting); },
      { rootMargin: "40px" },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--pv-rotate-x", `${-y * 7}deg`);
    event.currentTarget.style.setProperty("--pv-rotate-y", `${x * 9}deg`);
  }

  function resetTilt() {
    containerRef.current?.style.setProperty("--pv-rotate-x", "0deg");
    containerRef.current?.style.setProperty("--pv-rotate-y", "0deg");
  }

  return (
    <div
      ref={containerRef}
      className={`project-visual project-visual--${kind}`}
      data-active="false"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <svg className="project-visual-scene" viewBox="0 0 460 250" preserveAspectRatio="xMidYMid meet" fill="none" role="img" aria-label={descriptions[kind]}>
        <Scene />
      </svg>
    </div>
  );
}
