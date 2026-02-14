"use client";

import { useRef, useEffect } from "react";

const PRIORITIES = [
  { level: 1 as const, label: "Priority 1", color: "bg-red-500" },
  { level: 2 as const, label: "Priority 2", color: "bg-blue-500" },
  { level: 3 as const, label: "Priority 3", color: "bg-amber-400" },
  { level: 4 as const, label: "Priority 4", color: "bg-slate-200 border border-slate-300" },
] as const;

export type PriorityLevel = 1 | 2 | 3 | 4;

type PriorityPickerProps = {
  value: PriorityLevel | null;
  onChange: (level: PriorityLevel) => void;
  anchorRef: React.RefObject<HTMLButtonElement | null>;
  open: boolean;
  onClose: () => void;
};

export function PriorityPicker({
  value,
  onChange,
  anchorRef,
  open,
  onClose,
}: PriorityPickerProps) {
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e: MouseEvent) {
      const anchor = anchorRef.current;
      const popover = popoverRef.current;
      if (anchor?.contains(e.target as Node) || popover?.contains(e.target as Node)) return;
      onClose();
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, onClose, anchorRef]);

  if (!open) return null;

  const rect = anchorRef.current?.getBoundingClientRect();
  const style: React.CSSProperties = rect
    ? { position: "fixed", top: rect.bottom + 6, left: rect.left, zIndex: 50 }
    : {};

  return (
    <div
      ref={popoverRef}
      style={style}
      className="w-48 rounded-xl border border-slate-200 bg-white py-2 shadow-lg"
    >
      {PRIORITIES.map(({ level, label, color }) => (
        <button
          key={level}
          type="button"
          onClick={() => {
            onChange(level);
            onClose();
          }}
          className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
        >
          <span
            className={`h-3 w-3 shrink-0 rounded-full ${color}`}
            aria-hidden
          />
          <span>{label}</span>
          {value === level && (
            <span className="ml-auto text-teal-600" aria-hidden>✓</span>
          )}
        </button>
      ))}
    </div>
  );
}