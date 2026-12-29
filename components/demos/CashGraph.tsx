"use client";

import { useId, useState } from "react";
import { TrendingUp } from "lucide-react";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

type Range = "1D" | "1W" | "1M" | "6M";

/** Money received at each point, as [label, etb]. */
const series: Record<Range, [string, number][]> = {
  "1D": [["6 am", 0], ["9 am", 850], ["12 pm", 2400], ["3 pm", 1600], ["6 pm", 3110], ["9 pm", 1200]],
  "1W": [["Mon", 3200], ["Tue", 5400], ["Wed", 4300], ["Thu", 6100], ["Fri", 9800], ["Sat", 5600], ["Sun", 3900]],
  "1M": [["Week 1", 14200], ["Week 2", 11800], ["Week 3", 25342], ["Week 4", 17600]],
  "6M": [["Jan", 38000], ["Feb", 41500], ["Mar", 36800], ["Apr", 52400], ["May", 47900], ["Jun", 61200]],
};
const ranges = Object.keys(series) as Range[];

const WIDTH = 300;
const HEIGHT = 170;
const TOP = 48; // room for the value label
const PAD = 8;

const peakIndex = (range: Range) => {
  const values = series[range].map(([, value]) => value);
  return values.indexOf(Math.max(...values));
};

const CashGraph = () => {
  const gradientId = useId();
  const [range, setRange] = useState<Range>("1W");
  const [index, setIndex] = useState(() => peakIndex("1W"));

  const data = series[range];
  const max = Math.max(...data.map(([, value]) => value));
  const points = data.map(([, value], i) => ({
    x: PAD + (i / (data.length - 1)) * (WIDTH - PAD * 2),
    y: HEIGHT - (value / max) * (HEIGHT - TOP),
  }));
  const line = points.reduce((path, p, i) => {
    if (i === 0) return `M${p.x},${p.y}`;
    const prev = points[i - 1];
    const mid = (prev.x + p.x) / 2;
    return `${path} C${mid},${prev.y} ${mid},${p.y} ${p.x},${p.y}`;
  }, "");
  const point = points[index];
  const [label, value] = data[index];

  const changeRange = (next: Range) => {
    setRange(next);
    setIndex(peakIndex(next));
  };

  const pickNearest = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * WIDTH;
    const step = (WIDTH - PAD * 2) / (data.length - 1);
    const nearest = Math.round((x - PAD) / step);
    setIndex(Math.min(data.length - 1, Math.max(0, nearest)));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const target = {
      ArrowLeft: index - 1,
      ArrowDown: index - 1,
      ArrowRight: index + 1,
      ArrowUp: index + 1,
      Home: 0,
      End: data.length - 1,
    }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    setIndex(Math.min(data.length - 1, Math.max(0, target)));
  };

  return (
    <div className="w-full max-w-[340px] pb-6">
      <div
        role="slider"
        tabIndex={0}
        aria-label="Money in, by time"
        aria-valuemin={0}
        aria-valuemax={data.length - 1}
        aria-valuenow={index}
        aria-valuetext={`${label}: ${formatNumber(value)} etb`}
        onKeyDown={onKeyDown}
        onPointerMove={pickNearest}
        onPointerDown={pickNearest}
        className="relative cursor-crosshair touch-pan-y rounded-xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary"
      >
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          aria-hidden
          className="block w-full"
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#34BC68" stopOpacity="0.4" />
              <stop offset="1" stopColor="#34BC68" stopOpacity="0.03" />
            </linearGradient>
          </defs>
          <path
            key={`area-${range}`}
            className="animate-in fade-in duration-500"
            d={`${line} L${WIDTH - PAD},${HEIGHT} L${PAD},${HEIGHT} Z`}
            fill={`url(#${gradientId})`}
          />
          <path
            key={`line-${range}`}
            d={line}
            fill="none"
            stroke="#2FA866"
            strokeWidth="2"
            pathLength={1}
            className="draw-line"
          />
          <line
            y1={TOP - 14}
            y2={HEIGHT}
            style={{ transform: `translateX(${point.x}px)` }}
            className="transition-transform duration-200 ease-out"
            stroke="#2FA866"
            strokeWidth="1"
          />
          <circle
            r="5"
            style={{ transform: `translate(${point.x}px, ${point.y}px)` }}
            className="transition-transform duration-200 ease-out"
            fill="white"
            stroke="#2FA866"
            strokeWidth="2.5"
          />
        </svg>
        <div
          className="pointer-events-none absolute top-0 flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#DEE9E3] bg-white px-3 py-1.5 text-sm shadow-md transition-[left,transform] duration-200 ease-out"
          style={{
            // Slides from left- to right-aligned so it never leaves the card
            left: `${(point.x / WIDTH) * 100}%`,
            transform: `translateX(-${(point.x / WIDTH) * 100}%)`,
          }}
        >
          <TrendingUp size={14} className="text-primary" aria-hidden />
          <span className="font-semibold tabular-nums">
            {formatNumber(value)} <span className="font-normal">etb</span>
          </span>
          <span className="text-xs text-foreground-muted">{label}</span>
        </div>
      </div>

      <div
        role="group"
        aria-label="Time range"
        className="mt-3 flex justify-between"
      >
        {ranges.map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={range === r}
            onClick={() => changeRange(r)}
            className={cn(
              "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition active:scale-90",
              range === r
                ? "bg-[#DCEBE3]"
                : "text-foreground-muted hover:bg-[#EDF4F0]"
            )}
          >
            {r}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CashGraph;
