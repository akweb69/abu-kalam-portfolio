import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function parseIsoDate(str) {
  if (!str || typeof str !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]) - 1;
  const d = Number(m[3]);
  const dt = new Date(y, mo, d);
  if (Number.isNaN(dt.getTime())) return null;
  return { year: y, month: mo, day: d };
}

function toIsoDate(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function formatDisplayDate(str) {
  const parsed = parseIsoDate(str);
  if (!parsed) return str || '';
  return `${String(parsed.day).padStart(2, '0')} ${MONTHS[parsed.month].slice(0, 3)} ${parsed.year}`;
}

export default function PremiumDatePicker({
  value,
  onChange,
  label = 'Select Date',
  placeholder = 'Select date...',
  allowClear = false,
  className = '',
}) {
  const [open, setOpen] = useState(false);

  const today = new Date();
  const todayIso = toIsoDate(today.getFullYear(), today.getMonth(), today.getDate());
  const parsed = parseIsoDate(value);

  const [viewYear, setViewYear] = useState(parsed ? parsed.year : today.getFullYear());
  const [viewMonth, setViewMonth] = useState(parsed ? parsed.month : today.getMonth());

  useEffect(() => {
    if (open) {
      const p = parseIsoDate(value);
      setViewYear(p ? p.year : today.getFullYear());
      setViewMonth(p ? p.month : today.getMonth());
    }
  }, [open, value]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

  const cells = [];
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const d = daysInPrevMonth - i;
    const m = viewMonth === 0 ? 11 : viewMonth - 1;
    const y = viewMonth === 0 ? viewYear - 1 : viewYear;
    cells.push({ day: d, month: m, year: y, inCurrentMonth: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, month: viewMonth, year: viewYear, inCurrentMonth: true });
  }
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    const m = viewMonth === 11 ? 0 : viewMonth + 1;
    const y = viewMonth === 11 ? viewYear + 1 : viewYear;
    cells.push({ day: d, month: m, year: y, inCurrentMonth: false });
  }

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDay = (cell) => {
    onChange(toIsoDate(cell.year, cell.month, cell.day));
    setOpen(false);
  };

  const yearOptions = [];
  for (let y = today.getFullYear() - 5; y <= today.getFullYear() + 10; y++) {
    yearOptions.push(y);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 hover:border-violet-400 text-xs text-left flex items-center justify-between gap-2 transition cursor-pointer ${className}`}
      >
        <span className={value ? 'font-medium text-slate-900' : 'text-slate-400'}>
          {value ? formatDisplayDate(value) : placeholder}
        </span>
        <CalendarIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
      </button>

      {open &&
        createPortal(
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-8 bg-slate-950/60 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Top Gradient Accent */}
              <div className="h-1.5 w-full bg-gradient-to-r from-slate-950 via-violet-600 to-indigo-600" />

              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4 bg-slate-50/70">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-violet-600 font-semibold">
                    Premium Date Picker
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">
                    {label}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  {value && (
                    <span className="px-3 py-1 rounded-full bg-violet-50 border border-violet-200 text-xs font-mono font-semibold text-violet-700">
                      {formatDisplayDate(value)}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-200/60 transition cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Calendar Controls */}
              <div className="px-6 pt-5 pb-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <select
                    value={viewMonth}
                    onChange={(e) => setViewMonth(Number(e.target.value))}
                    className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-900 cursor-pointer focus:outline-none focus:border-violet-500"
                  >
                    {MONTHS.map((m, idx) => (
                      <option key={m} value={idx}>
                        {m}
                      </option>
                    ))}
                  </select>

                  <select
                    value={viewYear}
                    onChange={(e) => setViewYear(Number(e.target.value))}
                    className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono font-bold text-slate-900 cursor-pointer focus:outline-none focus:border-violet-500"
                  >
                    {yearOptions.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onChange(todayIso);
                      setOpen(false);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-semibold border border-violet-200/80 transition cursor-pointer"
                  >
                    Today
                  </button>
                  {allowClear && value && (
                    <button
                      type="button"
                      onClick={() => {
                        onChange('');
                        setOpen(false);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold border border-rose-200/80 transition cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                  <div className="flex items-center gap-1 ml-1">
                    <button
                      type="button"
                      onClick={prevMonth}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
                      title="Previous Month"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextMonth}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
                      title="Next Month"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Weekday Headers */}
              <div className="px-6 grid grid-cols-7 gap-2 text-center pb-2">
                {WEEKDAYS.map((wd) => (
                  <div
                    key={wd}
                    className="text-[11px] font-mono uppercase tracking-wider font-semibold text-slate-400 py-1"
                  >
                    {wd}
                  </div>
                ))}
              </div>

              {/* Days Grid */}
              <div className="px-6 pb-6 grid grid-cols-7 gap-2">
                {cells.map((cell, idx) => {
                  const iso = toIsoDate(cell.year, cell.month, cell.day);
                  const isSelected = value === iso;
                  const isToday = todayIso === iso;
                  return (
                    <button
                      key={`${iso}-${idx}`}
                      type="button"
                      onClick={() => handleSelectDay(cell)}
                      className={`h-11 sm:h-12 rounded-xl text-sm font-semibold transition flex flex-col items-center justify-center relative cursor-pointer ${
                        isSelected
                          ? 'bg-violet-600 text-white shadow-md shadow-violet-600/25'
                          : cell.inCurrentMonth
                          ? isToday
                            ? 'bg-violet-50 text-violet-700 border border-violet-300 hover:bg-violet-100'
                            : 'bg-slate-50/70 text-slate-900 hover:bg-slate-100 border border-slate-200/60'
                          : 'text-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span className="tabular-nums">{cell.day}</span>
                      {isToday && !isSelected && (
                        <span className="w-1 h-1 rounded-full bg-violet-600 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
