"use client";

import { useRef, useState } from "react";
import type { Shot } from "@/lib/projects";
import { Window } from "@/components/ui";

type Win = { title: string; shot: Shot };

// Where the two extra windows sit around the main one. The wrapper handles
// placement; the inner div carries the drag offset.
const spots = [
  "absolute right-[-2%] bottom-[-26%] w-[58%] lg:right-0 lg:top-[7%] lg:bottom-auto lg:w-[40%]",
  "absolute hidden lg:block right-[9%] bottom-[-16%] w-[34%]",
];

/**
 * The cover plus a couple of extra shots as overlapping desktop windows.
 * Drag a window by its title bar; clicking one brings it to the front.
 */
export function Collage({ main, extras }: { main: Win; extras: Win[] }) {
  const wins = [main, ...extras.slice(0, spots.length)];
  const [z, setZ] = useState(() => wins.map((_, i) => i + 1));
  const [pos, setPos] = useState(() => wins.map(() => ({ x: 0, y: 0 })));
  const drag = useRef<{ i: number; sx: number; sy: number; ox: number; oy: number } | null>(null);

  const front = (i: number) =>
    setZ((zs) => {
      const top = Math.max(...zs);
      return zs[i] === top ? zs : zs.map((v, j) => (j === i ? top + 1 : v));
    });

  const bar = (i: number): React.HTMLAttributes<HTMLElement> => ({
    className: "cursor-grab touch-none select-none active:cursor-grabbing",
    onPointerDown: (e) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { i, sx: e.clientX, sy: e.clientY, ox: pos[i].x, oy: pos[i].y };
    },
    onPointerMove: (e) => {
      const d = drag.current;
      if (!d || d.i !== i) return;
      const x = d.ox + e.clientX - d.sx;
      const y = d.oy + e.clientY - d.sy;
      setPos((ps) => ps.map((p, j) => (j === i ? { x, y } : p)));
    },
    onPointerUp: () => {
      drag.current = null;
    },
  });

  return (
    <div className="relative mb-[30%] lg:mb-[12%]">
      {wins.map((w, i) => (
        <div
          key={w.shot.src}
          className={i === 0 ? "relative w-[92%] lg:w-[72%]" : spots[i - 1]}
          style={{ zIndex: z[i] }}
          onPointerDown={() => front(i)}
        >
          <div style={{ transform: `translate(${pos[i].x}px, ${pos[i].y}px)` }}>
            <Window
              title={w.title}
              shot={w.shot}
              priority={i === 0}
              sizes={i === 0 ? "(min-width: 1024px) 72vw, 92vw" : "(min-width: 1024px) 40vw, 58vw"}
              barProps={bar(i)}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
