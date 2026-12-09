"use client";

import type { ReactNode } from "react";

export interface SelectableCardProps {
  label: string;
  selected: boolean;
  onClick: () => void;
  icon?: ReactNode;
}

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-3.5"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function SelectableCard({
  label,
  selected,
  onClick,
  icon,
}: SelectableCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex min-h-12 w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 ${
        selected
          ? "border-[#000000] bg-[#000000] text-[#ffffff]"
          : "border-neutral-200 bg-white text-black hover:border-black hover:bg-neutral-50"
      }`}
    >
      <span className="flex items-center gap-2.5 truncate">
        {icon && (
          <span aria-hidden="true" className="shrink-0">
            {icon}
          </span>
        )}
        <span className="truncate">{label}</span>
      </span>

      <span
        aria-hidden="true"
        className={`inline-flex size-5 shrink-0 items-center justify-center rounded-md border ${
          selected
            ? "border-white bg-white text-black"
            : "border-neutral-300 bg-white text-transparent"
        }`}
      >
        <CheckIcon />
      </span>
    </button>
  );
}

export default SelectableCard;
