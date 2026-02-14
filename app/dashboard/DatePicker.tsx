"use client";

import { useRef, useEffect, useState } from "react";

function formatDisplayDate(d: Date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dNorm = new Date(d);
  dNorm.setHours(0, 0, 0, 0);
  if (dNorm.getTime() === today.getTime()) return "Today";
  if (dNorm.getTime() === tomorrow.getTime()) return "Tomorrow";
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function getMonthDays(year: number, month: number) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startPad = first.getDay();
  const daysInMonth = last.getDate();
  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  const prevLast = new Date(prevYear, prevMonth + 1, 0).getDate();
  const grid: { date: Date; isCurrentMonth: boolean }[] = [];
  for (let i = startPad - 1; i >= 0; i--) {
    grid.push({
      date: new Date(prevYear, prevMonth, prevLast - i),
      isCurrentMonth: false,
    });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    grid.push({
      date: new Date(year, month, d),
      isCurrentMonth: true,
    });
  }
  const remaining = 42 - grid.length;
  for (let d = 1; d <= remaining; d++) {
    grid.push({
      date: new Date(year, month + 1, d),
      isCurrentMonth: false,
    });
  }
  return grid;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

type DatePickerProps = {
  value: Date | null;
  onChange: (date: Date) => void;
  anchorRef: React.RefObject<HTMLButtonElement | null>;
  open: boolean;
  onClose: () => void;
};

export function DatePicker({
  value,
  onChange,
  anchorRef,
  open,
  onClose,
}: DatePickerProps) {
  const popoverRef = useRef<HTMLDivElement>(null);
  const today = new Date();
  const [viewDate, setViewDate] = useState(() => value ?? today);
  const viewYear = viewDate.getFullYear();
  const viewMonth = viewDate.getMonth();
  const days = getMonthDays(viewYear, viewMonth);

  useEffect(() => {
    if (!open) return;
    setViewDate((prev) => value ?? prev ?? today);
  }, [open, value]);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e: MouseEvent) {
      const anchor = anchorRef.current;
      const popover = popoverRef.current;
      if (
        anchor?.contains(e.target as Node) ||
        popover?.contains(e.target as Node)
      )
        return;
      onClose();
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, onClose, anchorRef]);

  if (!open) return null;

  const anchor = anchorRef.current;
  const rect = anchor?.getBoundingClientRect();
  const style: React.CSSProperties = rect
    ? {
        position: "fixed",
        top: rect.bottom + 6,
        left: rect.left,
        zIndex: 50,
      }
    : {};

  const setToday = () => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    onChange(d);
    onClose();
  };

  const setTomorrow = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(0, 0, 0, 0);
    onChange(d);
    onClose();
  };

  const pickDay = (date: Date) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    onChange(d);
    onClose();
  };

  const isSelected = (d: Date) => {
    if (!value) return false;
    const a = new Date(d);
    const b = new Date(value);
    a.setHours(0, 0, 0, 0);
    b.setHours(0, 0, 0, 0);
    return a.getTime() === b.getTime();
  };

  const isToday = (d: Date) => {
    const a = new Date(d);
    const b = new Date();
    a.setHours(0, 0, 0, 0);
    b.setHours(0, 0, 0, 0);
    return a.getTime() === b.getTime();
  };

  const prevMonth = () => setViewDate(new Date(viewYear, viewMonth - 1));
  const nextMonth = () => setViewDate(new Date(viewYear, viewMonth + 1));

  return (
    <div
      ref={popoverRef}
      style={style}
      className="w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-lg"
    >
      <div className="flex gap-2 mb-3">
        <button
          type="button"
          onClick={setToday}
          className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Today
        </button>
        <button
          type="button"
          onClick={setTomorrow}
          className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Tomorrow
        </button>
      </div>

      <div className="flex items-center justify-between mb-2">
        <button
          type="button"
          onClick={prevMonth}
          className="rounded p-1.5 text-slate-500 hover:bg-slate-100"
          aria-label="Previous month"
        >
          ‹
        </button>
        <span className="text-sm font-semibold text-slate-800">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          className="rounded p-1.5 text-slate-500 hover:bg-slate-100"
          aria-label="Next month"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-0.5 text-center">
        {WEEKDAYS.map((day) => (
          <div key={day} className="py-1 text-xs font-medium text-slate-500">
            {day}
          </div>
        ))}
        {days.map(({ date, isCurrentMonth }, i) => (
          <button
            key={i}
            type="button"
            onClick={() => pickDay(date)}
            className={`
              rounded-lg py-1.5 text-sm
              ${!isCurrentMonth ? "text-slate-300" : "text-slate-700 hover:bg-slate-100"}
              ${isSelected(date) ? "bg-teal-600 text-white hover:bg-teal-700" : ""}
              ${!isSelected(date) && isToday(date) ? "font-semibold ring-1 ring-teal-500/50" : ""}
            `}
          >
            {date.getDate()}
          </button>
        ))}
      </div>
    </div>
  );
}

export { formatDisplayDate };