import React, { useState, useEffect } from 'react';
import { Clock, CalendarDays } from 'lucide-react';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBnDigits(val) {
  return String(val).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

const BN_DAYS = [
  'রবিবার',
  'সোমবার',
  'মঙ্গলবার',
  'বুধবার',
  'বৃহস্পতিবার',
  'শুক্রবার',
  'শনিবার',
];

const EN_DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const BN_MONTHS = [
  { name: 'বৈশাখ', gMonth: 3, gDay: 14 }, // Apr 14
  { name: 'জ্যৈষ্ঠ', gMonth: 4, gDay: 15 }, // May 15
  { name: 'আষাঢ়', gMonth: 5, gDay: 15 }, // Jun 15
  { name: 'শ্রাবণ', gMonth: 6, gDay: 16 }, // Jul 16
  { name: 'ভাদ্র', gMonth: 7, gDay: 16 }, // Aug 16
  { name: 'আশ্বিন', gMonth: 8, gDay: 16 }, // Sep 16
  { name: 'কার্তিক', gMonth: 9, gDay: 17 }, // Oct 17
  { name: 'অগ্রহায়ণ', gMonth: 10, gDay: 16 }, // Nov 16
  { name: 'পৌষ', gMonth: 11, gDay: 16 }, // Dec 16
  { name: 'মাঘ', gMonth: 0, gDay: 15 }, // Jan 15
  { name: 'ফাল্গুন', gMonth: 1, gDay: 14 }, // Feb 14
  { name: 'চৈত্র', gMonth: 2, gDay: 15 }, // Mar 15
];

function getBanglaDate(now) {
  const y = now.getFullYear();
  const m = now.getMonth();
  const d = now.getDate();

  const isAfterBoishakh = m > 3 || (m === 3 && d >= 14);
  const bnYear = isAfterBoishakh ? y - 593 : y - 594;

  // Build ordered start dates for the current Bangla year
  const baseGYear = isAfterBoishakh ? y : y - 1;
  let chosen = BN_MONTHS[0];
  let chosenStart = new Date(baseGYear, 3, 14);

  for (let i = 0; i < BN_MONTHS.length; i++) {
    const item = BN_MONTHS[i];
    const gy = item.gMonth >= 3 ? baseGYear : baseGYear + 1;
    const start = new Date(gy, item.gMonth, item.gDay);
    const todayMidnight = new Date(y, m, d);
    if (todayMidnight >= start) {
      chosen = item;
      chosenStart = start;
    }
  }

  const todayMidnight = new Date(y, m, d);
  const bnDay = Math.floor((todayMidnight - chosenStart) / 86400000) + 1;
  return `${toBnDigits(bnDay)} ${chosen.name}, ${toBnDigits(bnYear)} বঙ্গাব্দ`;
}

function getHijriDate(now) {
  try {
    const enFmt = new Intl.DateTimeFormat('en-TN-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    return enFmt.format(now);
  } catch {
    try {
      return new Intl.DateTimeFormat('en-u-ca-islamic', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(now);
    } catch {
      return 'Hijri Calendar';
    }
  }
}

export default function DigitalIbadahClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let rafId;
    const tick = () => {
      setNow(new Date());
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const hours24 = now.getHours();
  const ampm = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = String(hours24 % 12 || 12).padStart(2, '0');
  const mins = String(now.getMinutes()).padStart(2, '0');
  const secs = String(now.getSeconds()).padStart(2, '0');
  const ms = String(now.getMilliseconds()).padStart(3, '0');

  const dayIdx = now.getDay();
  const dayNameEn = EN_DAYS[dayIdx];
  const dayNameBn = BN_DAYS[dayIdx];

  const englishDate = now.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const banglaDate = getBanglaDate(now);
  const hijriDate = getHijriDate(now);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950 text-white p-5 sm:p-7 border border-slate-800/80 shadow-xl">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-violet-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-sky-500/15 blur-3xl"
      />

      <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        {/* Left: Digital Clock (HH : MM : SS . mmm) */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-violet-300">
            <Clock className="w-3.5 h-3.5" />
            <span>Live Digital Clock • Dhaka (BD)</span>
          </div>

          <div className="flex items-baseline flex-wrap gap-2 sm:gap-3 font-mono tabular-nums">
            <div className="flex items-baseline gap-1.5 sm:gap-2">
              <span className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
                {hours12}
              </span>
              <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-violet-400">
                :
              </span>
              <span className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
                {mins}
              </span>
              <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-violet-400">
                :
              </span>
              <span className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-emerald-300">
                {secs}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-violet-300/90 bg-white/10 border border-white/10 px-2.5 py-1 rounded-xl">
                .{ms}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-violet-600/80 border border-violet-400/40 text-xs sm:text-sm font-bold tracking-wider text-white">
                {ampm}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 pt-0.5">
            <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10 font-semibold text-white">
              {dayNameEn} • {dayNameBn}
            </span>
            <span className="text-slate-400 font-mono text-[11px]">
              HH : MM : SS . MS
            </span>
          </div>
        </div>

        {/* Right: Tri-Calendar Date Showcase (English, Bangla, Arabic/Hijri) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 xl:min-w-[540px]">
          <div className="p-3.5 rounded-xl bg-white/[0.06] border border-white/10 backdrop-blur-sm">
            <div className="text-[10px] font-mono uppercase tracking-wider text-sky-300 flex items-center gap-1.5 mb-1">
              <CalendarDays className="w-3 h-3" />
              <span>English Date</span>
            </div>
            <div className="text-sm font-bold text-white leading-snug">
              {englishDate}
            </div>
            <div className="text-[11px] text-slate-300 mt-0.5">{dayNameEn}</div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/[0.06] border border-white/10 backdrop-blur-sm">
            <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 flex items-center gap-1.5 mb-1">
              <CalendarDays className="w-3 h-3" />
              <span>বাংলা তারিখ</span>
            </div>
            <div className="text-sm font-bold text-white leading-snug">
              {banglaDate}
            </div>
            <div className="text-[11px] text-slate-300 mt-0.5">{dayNameBn}</div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/[0.06] border border-white/10 backdrop-blur-sm">
            <div className="text-[10px] font-mono uppercase tracking-wider text-amber-300 flex items-center gap-1.5 mb-1">
              <CalendarDays className="w-3 h-3" />
              <span>আরবি / হিজরি</span>
            </div>
            <div className="text-sm font-bold text-white leading-snug">
              {hijriDate}
            </div>
            <div className="text-[11px] text-slate-300 mt-0.5">Islamic Hijri</div>
          </div>
        </div>
      </div>
    </div>
  );
}
