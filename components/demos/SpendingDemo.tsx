"use client";

import { useState } from "react";
import {
  Briefcase,
  Car,
  House,
  Laptop,
  type LucideIcon,
  Percent,
  ReceiptText,
  ShoppingCart,
  Utensils,
} from "lucide-react";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

interface Category {
  name: string;
  amount: number;
  color: string;
  Icon: LucideIcon;
}

type View = "Expense" | "Income";

// Neighbouring colors are chosen to stay distinct for color-blind visitors,
// so keep this order when editing.
const data: Record<View, Category[]> = {
  Expense: [
    { name: "Transport", amount: 1400, color: "#0E9AA7", Icon: Car },
    { name: "Shopping", amount: 900, color: "#E0453A", Icon: ShoppingCart },
    { name: "Bills", amount: 2750, color: "#6D5BD0", Icon: ReceiptText },
    { name: "Food & Drink", amount: 1100, color: "#2FA866", Icon: Utensils },
    { name: "Housing", amount: 4000, color: "#D98A00", Icon: House },
  ],
  Income: [
    { name: "Salary", amount: 23110, color: "#2FA866", Icon: Briefcase },
    { name: "Freelance", amount: 8500, color: "#6D5BD0", Icon: Laptop },
    { name: "Interest", amount: 3110, color: "#D98A00", Icon: Percent },
  ],
};

const views: View[] = ["Expense", "Income"];
const GAP = 1.2; // percent of the ring left empty between segments

const SpendingDemo = () => {
  const [view, setView] = useState<View>("Expense");
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const categories = data[view];
  const total = categories.reduce((sum, c) => sum + c.amount, 0);
  const share = (amount: number) => (amount / total) * 100;
  const activeName = hovered ?? selected;
  const active = categories.find((c) => c.name === activeName);

  const segments = categories.map((category, i) => ({
    ...category,
    start: categories
      .slice(0, i)
      .reduce((sum, c) => sum + share(c.amount), 0),
  }));

  const changeView = (next: View) => {
    setView(next);
    setSelected(null);
    setHovered(null);
  };
  const toggle = (name: string) =>
    setSelected((current) => (current === name ? null : name));

  return (
    <div className="flex w-full flex-col items-center gap-6 lg:flex-row lg:items-stretch lg:justify-end lg:gap-8">
      {/* Phone with the donut */}
      <div className="w-full max-w-[309px] shrink-0 rounded-[40px] border-[10px] border-[#1C1F1D] bg-white px-4 pb-6 pt-4 shadow-[0_18px_40px_#1C3A2A26] lg:w-[280px] xl:w-[309px]">
        <div
          aria-hidden
          className="mx-auto mb-5 h-5 w-20 rounded-full bg-[#1C1F1D]"
        />
        <div
          role="group"
          aria-label="Show expense or income"
          className="mx-auto mb-5 flex w-fit rounded-full bg-[#EDF2EF] p-1 text-sm font-medium"
        >
          {views.map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => changeView(v)}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 transition-colors",
                view === v ? "bg-white shadow-sm" : "text-foreground-muted"
              )}
            >
              {v}
            </button>
          ))}
        </div>

        <div className="relative">
          {/* The list beside it carries the same data for keyboard and screen readers */}
          <svg viewBox="0 0 100 100" aria-hidden className="w-full -rotate-90">
            {segments.map((s) => (
              <circle
                key={`${view}-${s.name}`}
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke={s.color}
                strokeWidth={active?.name === s.name ? 13 : 10}
                pathLength={100}
                strokeDasharray={`${share(s.amount) - GAP} 100`}
                strokeDashoffset={-(s.start + GAP / 2)}
                opacity={active && active.name !== s.name ? 0.3 : 1}
                className="cursor-pointer transition-[stroke-width,opacity] duration-200"
                onClick={() => toggle(s.name)}
                onPointerEnter={(e) =>
                  e.pointerType === "mouse" && setHovered(s.name)
                }
                onPointerLeave={() => setHovered(null)}
              />
            ))}
          </svg>
          <div
            aria-live="polite"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
          >
            <span className="text-xs text-foreground-muted">
              {active
                ? active.name
                : view === "Expense"
                  ? "Spent this month"
                  : "Earned this month"}
            </span>
            <span
              key={`${view}-${active?.name}`}
              className="text-2xl font-semibold animate-in fade-in zoom-in-90 duration-200"
            >
              {formatNumber(active?.amount ?? total)}{" "}
              <span className="text-xs font-normal">etb</span>
            </span>
            {active && (
              <span className="text-xs text-foreground-muted">
                {Math.round(share(active.amount))}% of total
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Category list */}
      <ul className="flex w-full max-w-[309px] flex-col justify-center gap-1 md:min-w-0 lg:flex-1">
        {categories.map(({ name, amount, color, Icon }) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={selected === name}
              onClick={() => toggle(name)}
              onPointerEnter={(e) =>
                e.pointerType === "mouse" && setHovered(name)
              }
              onPointerLeave={() => setHovered(null)}
              className={cn(
                "flex w-full cursor-pointer items-center gap-3 rounded-2xl p-2.5 text-left transition active:scale-[0.98]",
                activeName === name && "bg-[#EDF4F0]"
              )}
            >
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-200",
                  activeName === name && "scale-110"
                )}
                style={{ backgroundColor: color }}
              >
                <Icon size={18} aria-hidden />
              </span>
              <span className="flex-1 font-medium">{name}</span>
              <span className="text-right">
                <span className="block font-semibold tabular-nums">
                  {formatNumber(amount)}{" "}
                  <span className="text-xs font-normal">etb</span>
                </span>
                <span className="block text-xs text-foreground-muted">
                  {Math.round(share(amount))}%
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SpendingDemo;
