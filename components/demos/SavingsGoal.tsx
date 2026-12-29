"use client";

import { useId, useState } from "react";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

const goals = [
  { name: "Flight", title: "Flight ticket", saved: 12000, target: 30000 },
  { name: "Laptop", title: "New laptop", saved: 26000, target: 65000 },
  { name: "Safety net", title: "Emergency fund", saved: 15000, target: 100000 },
];

const formatDuration = (months: number) => {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [];
  if (years) parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  if (rest) parts.push(`${rest} ${rest === 1 ? "month" : "months"}`);
  return parts.join(" ");
};

const SavingsGoal = () => {
  const sliderId = useId();
  const [goal, setGoal] = useState(goals[0]);
  const [monthly, setMonthly] = useState(2000);

  const progress = Math.round((goal.saved / goal.target) * 100);
  const months = Math.ceil((goal.target - goal.saved) / monthly);

  return (
    <div className="w-full max-w-[309px] rounded-3xl border border-[#DEE9E3] bg-white p-5 shadow-[0_12px_30px_#1C3A2A1A]">
      <div role="group" aria-label="Choose a goal" className="flex flex-wrap gap-1.5">
        {goals.map((g) => (
          <button
            key={g.name}
            type="button"
            aria-pressed={goal === g}
            onClick={() => setGoal(g)}
            className={cn(
              "cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition active:scale-90",
              goal === g
                ? "bg-primary text-white"
                : "bg-[#EDF4F0] hover:bg-[#DCEBE3]"
            )}
          >
            {g.name}
          </button>
        ))}
      </div>

      <p className="mt-4 text-lg font-semibold">{goal.title}</p>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#E3EDE7]">
        <div
          className="h-full rounded-full bg-[#34BC68] transition-[width] duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-2 flex justify-between text-sm tabular-nums">
        <span>{formatNumber(goal.saved)} etb saved</span>
        <span className="text-foreground-muted">
          of {formatNumber(goal.target)}
        </span>
      </p>

      <label
        htmlFor={sliderId}
        className="mt-5 flex justify-between text-sm text-foreground-muted"
      >
        Save each month
        <span className="font-semibold tabular-nums text-foreground">
          {formatNumber(monthly)} etb
        </span>
      </label>
      <input
        id={sliderId}
        type="range"
        min={500}
        max={10000}
        step={500}
        value={monthly}
        aria-valuetext={`${formatNumber(monthly)} etb a month`}
        onChange={(e) => setMonthly(Number(e.target.value))}
        className="mt-1 h-8 w-full cursor-pointer accent-primary"
      />

      <p aria-live="polite" className="mt-2 rounded-2xl bg-[#EDF4F0] p-3 text-sm">
        You’ll get there in{" "}
        <span
          key={months}
          className="inline-block font-semibold animate-in fade-in zoom-in-90 duration-200"
        >
          {formatDuration(months)}
        </span>
      </p>
    </div>
  );
};

export default SavingsGoal;
