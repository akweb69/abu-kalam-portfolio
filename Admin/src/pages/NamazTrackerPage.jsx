import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import {
  MoonStar,
  BookOpen,
  ScrollText,
  CheckCircle2,
  Users,
  User,
  AlertTriangle,
  Clock,
  Sparkles,
  Plus,
  Minus,
  Check,
  X,
  Filter,
  Calendar,
} from 'lucide-react';
import PremiumDatePicker from '../components/PremiumDatePicker';
import DigitalIbadahClock from '../components/DigitalIbadahClock';

const WAQTS = [
  { id: 'fajr', label: 'Fajr', bn: 'ফজর', window: 'Dawn' },
  { id: 'dhuhr', label: 'Dhuhr', bn: 'যোহর', window: 'Midday' },
  { id: 'asr', label: 'Asr', bn: 'আসর', window: 'Afternoon' },
  { id: 'maghrib', label: 'Maghrib', bn: 'মাগরিব', window: 'Sunset' },
  { id: 'isha', label: 'Isha', bn: 'ইশা', window: 'Night' },
];

const STATUS_META = {
  unlogged: { label: 'Upcoming', badge: 'bg-slate-100 text-slate-600 border-slate-200' },
  active: { label: 'Active Now', badge: 'bg-violet-50 text-violet-700 border-violet-300' },
  jamaat: { label: 'Jamaat', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  alone: { label: 'Alone', badge: 'bg-sky-50 text-sky-700 border-sky-200' },
  qaza: { label: 'Qaza', badge: 'bg-rose-50 text-rose-700 border-rose-200' },
};

const FALLBACK_TIMINGS = {
  Fajr: '05:18',
  Sunrise: '06:40',
  Dhuhr: '12:04',
  Asr: '15:46',
  Maghrib: '17:22',
  Isha: '18:40',
};

function cleanTime24(str) {
  const m = /(\d{1,2}:\d{2})/.exec(String(str || ''));
  return m ? m[1].padStart(5, '0') : '00:00';
}

function fmt12Hour(hhmm) {
  const [hStr, mStr] = cleanTime24(hhmm).split(':');
  let h = Number(hStr);
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${mStr} ${ampm}`;
}

function fmtCountdown(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function parseDateTimeMs(dateStr, hhmm, addDays = 0) {
  const [y, mo, d] = dateStr.split('-').map(Number);
  const [hh, mm] = cleanTime24(hhmm).split(':').map(Number);
  return new Date(y, mo - 1, d + addDays, hh, mm, 0, 0).getTime();
}

function splitCountdown(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  return {
    h: String(Math.floor(totalSec / 3600)).padStart(2, '0'),
    m: String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0'),
    s: String(totalSec % 60).padStart(2, '0'),
  };
}

function getWaqtTimingInfo(waqtId, dateStr, timings, nowMs) {
  const t = timings || FALLBACK_TIMINGS;
  let startStr = t.Fajr;
  let endStr = t.Sunrise;
  let endNextDay = 0;

  if (waqtId === 'fajr') {
    startStr = t.Fajr;
    endStr = t.Sunrise;
  } else if (waqtId === 'dhuhr') {
    startStr = t.Dhuhr;
    endStr = t.Asr;
  } else if (waqtId === 'asr') {
    startStr = t.Asr;
    endStr = t.Maghrib;
  } else if (waqtId === 'maghrib') {
    startStr = t.Maghrib;
    endStr = t.Isha;
  } else if (waqtId === 'isha') {
    startStr = t.Isha;
    endStr = t.Fajr;
    endNextDay = 1;
  }

  const startMs = parseDateTimeMs(dateStr, startStr, 0);
  const endMs = parseDateTimeMs(dateStr, endStr, endNextDay);

  if (nowMs < startMs) {
    return {
      phase: 'upcoming',
      startLabel: fmt12Hour(startStr),
      endLabel: fmt12Hour(endStr),
      parts: splitCountdown(startMs - nowMs),
      progressPct: 0,
    };
  }
  if (nowMs < endMs) {
    const span = Math.max(1, endMs - startMs);
    const elapsed = Math.max(0, nowMs - startMs);
    return {
      phase: 'active',
      startLabel: fmt12Hour(startStr),
      endLabel: fmt12Hour(endStr),
      parts: splitCountdown(endMs - nowMs),
      progressPct: Math.min(100, Math.round((elapsed / span) * 100)),
    };
  }
  return {
    phase: 'ended',
    startLabel: fmt12Hour(startStr),
    endLabel: fmt12Hour(endStr),
    parts: { h: '00', m: '00', s: '00' },
    progressPct: 100,
  };
}

const WAQT_GRADIENTS = {
  fajr: 'bg-gradient-to-br from-indigo-50/95 via-sky-50/80 to-white',
  dhuhr: 'bg-gradient-to-br from-amber-50/95 via-yellow-50/60 to-white',
  asr: 'bg-gradient-to-br from-orange-50/95 via-amber-50/70 to-white',
  maghrib: 'bg-gradient-to-br from-rose-50/95 via-fuchsia-50/60 to-white',
  isha: 'bg-gradient-to-br from-slate-100/95 via-indigo-50/80 to-white',
};

function getLocalIsoDate(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const EMPTY_PRAYERS = () => ({
  fajr: { status: 'unlogged', qazaMadeUp: false, qazaDetails: { date: '', time: '', note: '' }, note: '' },
  dhuhr: { status: 'unlogged', qazaMadeUp: false, qazaDetails: { date: '', time: '', note: '' }, note: '' },
  asr: { status: 'unlogged', qazaMadeUp: false, qazaDetails: { date: '', time: '', note: '' }, note: '' },
  maghrib: { status: 'unlogged', qazaMadeUp: false, qazaDetails: { date: '', time: '', note: '' }, note: '' },
  isha: { status: 'unlogged', qazaMadeUp: false, qazaDetails: { date: '', time: '', note: '' }, note: '' },
});

export default function NamazTrackerPage() {
  const todayIso = getLocalIsoDate();
  const [selectedDate, setSelectedDate] = useState(todayIso);
  const [selectedYear, setSelectedYear] = useState(todayIso.slice(0, 4));
  const [logs, setLogs] = useState([]);
  const [yearlyStats, setYearlyStats] = useState({
    year: todayIso.slice(0, 4),
    jamaat: 0,
    alone: 0,
    onTime: 0,
    qaza: 0,
    qazaMadeUp: 0,
    qazaPending: 0,
    quranMinutes: 0,
    hadithTotal: 0,
    hadithGoalDays: 0,
    loggedDays: 0,
  });
  const [pendingQaza, setPendingQaza] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingMsg, setSavingMsg] = useState('');
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [timings, setTimings] = useState(FALLBACK_TIMINGS);

  // Day form states
  const [prayers, setPrayers] = useState(EMPTY_PRAYERS);
  const [quranForm, setQuranForm] = useState({
    minutes: 0,
    timeOfDay: 'After Fajr',
    surahOrJuz: '',
    note: '',
  });
  const [hadithForm, setHadithForm] = useState({
    count: 0,
    booksOrTopic: '',
    note: '',
  });

  // Qaza Make-up Modal
  const [qazaModal, setQazaModal] = useState(null); // { date, waqt }
  const [qazaForm, setQazaForm] = useState({
    date: todayIso,
    time: '',
    note: '',
  });

  // History Filters
  const [historyFilter, setHistoryFilter] = useState('all'); // all | pending_qaza | qaza_made_up | jamaat | alone | quran | hadith_goal
  const [searchText, setSearchText] = useState('');

  const loadAll = async (yr = selectedYear) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/namaz?year=${yr}`);
      const data = await res.json();
      if (data.success && data.data) {
        setLogs(data.data.logs || []);
        setYearlyStats(data.data.yearlyStats || {});
        setPendingQaza(data.data.pendingQaza || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll(selectedYear);
  }, [selectedYear]);

  useEffect(() => {
    const timer = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const waqtGridRef = useRef(null);

  useEffect(() => {
    if (!waqtGridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.waqt-card',
        { y: 14, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, waqtGridRef);
    return () => ctx.revert();
  }, [selectedDate]);

  useEffect(() => {
    if (!waqtGridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.waqt-sec-tick',
        { y: -3, opacity: 0.7 },
        { y: 0, opacity: 1, duration: 0.25, ease: 'power2.out' }
      );
    }, waqtGridRef);
    return () => ctx.revert();
  }, [nowMs]);

  useEffect(() => {
    let cancelled = false;
    async function loadPrayerTimes() {
      try {
        const [y, m, d] = selectedDate.split('-');
        const res = await fetch(
          `https://api.aladhan.com/v1/timingsByCity/${d}-${m}-${y}?city=Dhaka&country=Bangladesh&method=1`
        );
        const json = await res.json();
        if (!cancelled && json?.code === 200 && json?.data?.timings) {
          const t = json.data.timings;
          setTimings({
            Fajr: cleanTime24(t.Fajr),
            Sunrise: cleanTime24(t.Sunrise),
            Dhuhr: cleanTime24(t.Dhuhr),
            Asr: cleanTime24(t.Asr),
            Maghrib: cleanTime24(t.Maghrib),
            Isha: cleanTime24(t.Isha),
          });
        }
      } catch {
        // keep fallback Dhaka timings
      }
    }
    loadPrayerTimes();
    return () => {
      cancelled = true;
    };
  }, [selectedDate]);

  // Sync day form whenever selectedDate or logs change
  useEffect(() => {
    const found = logs.find((l) => l.date === selectedDate);
    if (found) {
      setPrayers({ ...EMPTY_PRAYERS(), ...(found.prayers || {}) });
      setQuranForm({
        minutes: found.quran?.minutes ?? 0,
        timeOfDay: found.quran?.timeOfDay || 'After Fajr',
        surahOrJuz: found.quran?.surahOrJuz || '',
        note: found.quran?.note || '',
      });
      setHadithForm({
        count: found.hadith?.count ?? 0,
        booksOrTopic: found.hadith?.booksOrTopic || '',
        note: found.hadith?.note || '',
      });
    } else {
      setPrayers(EMPTY_PRAYERS());
      setQuranForm({ minutes: 0, timeOfDay: 'After Fajr', surahOrJuz: '', note: '' });
      setHadithForm({ count: 0, booksOrTopic: '', note: '' });
    }
  }, [selectedDate, logs]);

  const flashSaved = (msg = 'Saved') => {
    setSavingMsg(msg);
    setTimeout(() => setSavingMsg(''), 2000);
  };

  const persistDay = async (nextPrayers = prayers, nextQuran = quranForm, nextHadith = hadithForm) => {
    try {
      // Ensure upcoming/active un-prayed Waqts are never persisted as 'qaza'
      const sanitizedPrayers = { ...nextPrayers };
      for (const w of WAQTS) {
        const tInfo = getWaqtTimingInfo(w.id, selectedDate, timings, nowMs);
        const cur = sanitizedPrayers[w.id] || { status: 'unlogged' };
        if (tInfo.phase !== 'ended' && cur.status === 'qaza' && !cur.qazaMadeUp) {
          sanitizedPrayers[w.id] = { ...cur, status: 'unlogged' };
        }
      }

      const res = await fetch(`/api/namaz/${selectedDate}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prayers: sanitizedPrayers,
          quran: nextQuran,
          hadith: nextHadith,
        }),
      });
      const data = await res.json();
      if (data.success) {
        await loadAll(selectedYear);
        flashSaved('Synced to Ledger');
      }
    } catch {
      alert('Failed to save Ibadah log');
    }
  };

  const handleSetWaqtStatus = async (waqtId, status) => {
    const current = prayers[waqtId] || {};
    const nextPrayers = {
      ...prayers,
      [waqtId]: {
        ...current,
        status,
        qazaMadeUp: status === 'qaza' ? Boolean(current.qazaMadeUp) : false,
      },
    };
    setPrayers(nextPrayers);
    await persistDay(nextPrayers, quranForm, hadithForm);
  };

  const openQazaModal = (date, waqt) => {
    setQazaModal({ date, waqt });
    setQazaForm({
      date: todayIso,
      time: new Date().toTimeString().slice(0, 5),
      note: '',
    });
  };

  const handleSubmitQazaMakeUp = async (e) => {
    e.preventDefault();
    if (!qazaModal) return;
    try {
      const res = await fetch(`/api/namaz/${qazaModal.date}/qaza/${qazaModal.waqt}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(qazaForm),
      });
      const data = await res.json();
      if (data.success) {
        setQazaModal(null);
        await loadAll(selectedYear);
        flashSaved('Qaza Marked as Made Up');
      } else {
        alert(data.message || 'Failed to update Qaza');
      }
    } catch {
      alert('Failed to update Qaza');
    }
  };

  const filteredLogs = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return logs.filter((log) => {
      if (q) {
        const hay = [
          log.date,
          log.quran?.surahOrJuz,
          log.quran?.note,
          log.hadith?.booksOrTopic,
          log.hadith?.note,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      const pList = WAQTS.map((w) => log.prayers?.[w.id]).filter(Boolean);
      if (historyFilter === 'pending_qaza') {
        return pList.some((p) => p.status === 'qaza' && !p.qazaMadeUp);
      }
      if (historyFilter === 'qaza_made_up') {
        return pList.some((p) => p.status === 'qaza' && p.qazaMadeUp);
      }
      if (historyFilter === 'jamaat') {
        return pList.some((p) => p.status === 'jamaat');
      }
      if (historyFilter === 'alone') {
        return pList.some((p) => p.status === 'alone');
      }
      if (historyFilter === 'quran') {
        return (Number(log.quran?.minutes) || 0) > 0;
      }
      if (historyFilter === 'hadith_goal') {
        return (Number(log.hadith?.count) || 0) >= 3;
      }
      return true;
    });
  }, [logs, historyFilter, searchText]);

  const computedStats = useMemo(() => {
    const stats = {
      jamaat: 0,
      alone: 0,
      onTime: 0,
      qaza: 0,
      qazaMadeUp: 0,
      qazaPending: 0,
      quranMinutes: 0,
      hadithTotal: 0,
      hadithGoalDays: 0,
    };
    const pendingList = [];

    for (const log of logs) {
      const inYear = String(log.date || '').startsWith(`${selectedYear}-`);
      if (inYear) {
        stats.quranMinutes += Number(log.quran?.minutes) || 0;
        const hc = Number(log.hadith?.count) || 0;
        stats.hadithTotal += hc;
        if (hc >= 3) stats.hadithGoalDays += 1;
      }

      for (const w of WAQTS) {
        const rawP = log.prayers?.[w.id] || { status: 'unlogged' };
        const tInfo = getWaqtTimingInfo(w.id, log.date, timings, nowMs);
        const rawStatus = ['jamaat', 'alone', 'qaza', 'unlogged'].includes(rawP.status)
          ? rawP.status
          : 'unlogged';
        const effectiveStatus =
          tInfo.phase !== 'ended'
            ? rawStatus === 'jamaat' || rawStatus === 'alone'
              ? rawStatus
              : 'unlogged'
            : rawStatus === 'unlogged'
            ? 'qaza'
            : rawStatus;

        if (inYear) {
          if (effectiveStatus === 'jamaat') {
            stats.jamaat += 1;
            stats.onTime += 1;
          } else if (effectiveStatus === 'alone') {
            stats.alone += 1;
            stats.onTime += 1;
          } else if (effectiveStatus === 'qaza') {
            stats.qaza += 1;
            if (rawP.qazaMadeUp) stats.qazaMadeUp += 1;
            else stats.qazaPending += 1;
          }
        }

        if (effectiveStatus === 'qaza' && !rawP.qazaMadeUp) {
          pendingList.push({
            date: log.date,
            waqt: w.id,
            note: rawP.note || '',
          });
        }
      }
    }

    return { stats, pendingList };
  }, [logs, selectedYear, timings, nowMs]);

  const effectiveStats = computedStats.stats;
  const effectivePendingQaza = computedStats.pendingList;

  const totalLoggedWaqts = effectiveStats.onTime + effectiveStats.qaza;
  const onTimePct =
    totalLoggedWaqts > 0 ? Math.round((effectiveStats.onTime / totalLoggedWaqts) * 100) : 0;
  const hadithGoalMetToday = (Number(hadithForm.count) || 0) >= 3;
  const hadithPctToday = Math.min(100, Math.round(((Number(hadithForm.count) || 0) / 3) * 100));

  return (
    <div className="space-y-6">
      {/* Live Digital Clock (HH:MM:SS.mmm) & Tri-Calendar Date Showcase */}
      <DigitalIbadahClock />

      {/* Header & Date Selector */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Namaz, Quran &amp; Hadith Tracker
            </h2>
            {savingMsg && (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold inline-flex items-center gap-1">
                <Check className="w-3 h-3" />
                {savingMsg}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Track 5 daily prayers (Jamaat, Alone, Qaza &amp; Make-Up logs), Quran recitation minutes, and daily 3-Hadith goal.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="w-44">
            <PremiumDatePicker
              label="Select Ibadah Date"
              value={selectedDate}
              onChange={(val) => {
                setSelectedDate(val);
                if (val) setSelectedYear(val.slice(0, 4));
              }}
              className="bg-white"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedDate(todayIso);
              setSelectedYear(todayIso.slice(0, 4));
            }}
            className="px-3.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition cursor-pointer"
          >
            Today
          </button>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-3 py-2 rounded-lg bg-white shadow-[0_2px_10px_-2px_rgba(15,23,42,0.08)] text-xs font-mono font-bold text-slate-800 cursor-pointer focus:outline-none"
          >
            {['2025', '2026', '2027', '2028'].map((yr) => (
              <option key={yr} value={yr}>
                Year: {yr}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Smart Alerts Banner */}
      {(effectivePendingQaza.length > 0 || !hadithGoalMetToday) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          {effectivePendingQaza.length > 0 && (
            <div className="p-4 rounded-2xl bg-rose-50/90 shadow-[0_4px_20px_-4px_rgba(225,29,72,0.12)] flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-rose-900">
                    Pending Qaza Alert ({effectivePendingQaza.length} Prayer{effectivePendingQaza.length > 1 ? 's' : ''})
                  </div>
                  <p className="text-[11px] text-rose-700 mt-0.5">
                    You have unfulfilled Qaza prayers. Make them up and log the date &amp; time.
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {effectivePendingQaza.slice(0, 4).map((item) => (
                      <button
                        key={`${item.date}-${item.waqt}`}
                        type="button"
                        onClick={() => openQazaModal(item.date, item.waqt)}
                        className="px-2.5 py-1 rounded-lg bg-white shadow-sm hover:shadow text-[11px] font-semibold text-rose-800 cursor-pointer transition"
                      >
                        {WAQTS.find((w) => w.id === item.waqt)?.label} ({item.date}) • Make Up
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {!hadithGoalMetToday && (
            <div className="p-4 rounded-2xl bg-amber-50/90 shadow-[0_4px_20px_-4px_rgba(217,119,6,0.12)] flex items-start gap-2.5">
              <ScrollText className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-amber-900">
                  Daily Hadith Reminder ({hadithForm.count || 0} / 3 Today)
                </div>
                <p className="text-[11px] text-amber-700 mt-0.5">
                  Read at least {Math.max(0, 3 - (Number(hadithForm.count) || 0))} more Hadith(s) for{' '}
                  <span className="font-mono font-semibold">{selectedDate}</span> to complete today&apos;s minimum target.
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 6 Yearly Executive Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_26px_-6px_rgba(15,23,42,0.1)] transition">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>On-Time ({selectedYear})</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 tabular-nums">
            {loading ? '—' : effectiveStats.onTime}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {onTimePct}% of logged Waqts
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_26px_-6px_rgba(15,23,42,0.1)] transition">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>In Jamaat</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-emerald-700 tabular-nums">
            {loading ? '—' : effectiveStats.jamaat}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            জামাতে আদায় ({selectedYear})
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_26px_-6px_rgba(15,23,42,0.1)] transition">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Prayed Alone</span>
            <User className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-2xl font-bold text-sky-700 tabular-nums">
            {loading ? '—' : effectiveStats.alone}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            একাকী আদায় ({selectedYear})
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_26px_-6px_rgba(15,23,42,0.1)] transition">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Total Qaza</span>
            <Clock className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-bold text-rose-600 tabular-nums">
            {loading ? '—' : effectiveStats.qaza}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {effectiveStats.qazaMadeUp} made up • {effectiveStats.qazaPending} pending
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_26px_-6px_rgba(15,23,42,0.1)] transition">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Quran ({selectedYear})</span>
            <BookOpen className="w-4 h-4 text-violet-600" />
          </div>
          <div className="text-2xl font-bold text-violet-700 tabular-nums">
            {loading ? '—' : `${effectiveStats.quranMinutes}m`}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {((effectiveStats.quranMinutes || 0) / 60).toFixed(1)} hrs total recitation
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_26px_-6px_rgba(15,23,42,0.1)] transition">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Hadith ({selectedYear})</span>
            <Sparkles className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-amber-700 tabular-nums">
            {loading ? '—' : effectiveStats.hadithTotal}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {effectiveStats.hadithGoalDays} day(s) met 3/day goal
          </div>
        </div>
      </div>

      {/* 5-Waqt Daily Prayer Tracker */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-[0_4px_24px_-4px_rgba(15,23,42,0.06)] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MoonStar className="w-4 h-4 text-violet-600" />
            <h3 className="text-sm font-bold text-slate-900">
              5 Daily Prayers — <span className="font-mono text-violet-700">{selectedDate}</span>
            </h3>
          </div>
          <span className="text-[11px] text-slate-400">
            Select Jamaat, Alone, or Qaza for each Waqt
          </span>
        </div>

        <div ref={waqtGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {WAQTS.map((w) => {
            const rawP = prayers[w.id] || { status: 'unlogged' };
            const timing = getWaqtTimingInfo(w.id, selectedDate, timings, nowMs);
            const rawStatus = ['jamaat', 'alone', 'qaza', 'unlogged'].includes(rawP.status)
              ? rawP.status
              : 'unlogged';
            // Only become Qaza after Waqt time has completely ended; while upcoming/active, never show Qaza by default
            const effectiveStatus =
              timing.phase !== 'ended'
                ? rawStatus === 'jamaat' || rawStatus === 'alone'
                  ? rawStatus
                  : 'unlogged'
                : rawStatus === 'unlogged'
                ? 'qaza'
                : rawStatus;
            const p = { ...rawP, status: effectiveStatus };
            const badgeKey =
              effectiveStatus === 'unlogged' && timing.phase === 'active'
                ? 'active'
                : effectiveStatus;
            const meta = STATUS_META[badgeKey] || STATUS_META.unlogged;
            const isActiveWaqt = timing.phase === 'active';
            const gradientCls = WAQT_GRADIENTS[w.id] || 'bg-white border-slate-200';

            return (
              <div
                key={w.id}
                className={`waqt-card p-4 rounded-2xl flex flex-col justify-between space-y-3.5 transition-all ${gradientCls} ${
                  isActiveWaqt
                    ? 'shadow-[0_10px_30px_-6px_rgba(109,40,217,0.22)] ring-1 ring-violet-400/40'
                    : 'shadow-[0_4px_18px_-4px_rgba(15,23,42,0.07)] hover:shadow-[0_8px_24px_-6px_rgba(15,23,42,0.12)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      {w.label} <span className="text-slate-400 font-normal text-xs">({w.bn})</span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 mt-0.5">
                      {timing.startLabel} – {timing.endLabel}
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold shrink-0 shadow-2xs ${meta.badge}`}
                  >
                    {meta.label}
                  </span>
                </div>

                {/* Clean Segmented Live Waqt Countdown (Numbers Only, No Progress Bar) */}
                {timing.phase === 'ended' ? (
                  <div className="px-3.5 py-3 rounded-xl bg-white/80 shadow-[0_2px_10px_-3px_rgba(15,23,42,0.06)] flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Waqt Ended</span>
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Closed
                    </span>
                  </div>
                ) : (
                  <div
                    className={`p-3 rounded-xl space-y-2 ${
                      timing.phase === 'active'
                        ? 'bg-slate-950 text-white shadow-[0_8px_22px_-6px_rgba(15,23,42,0.45)]'
                        : 'bg-white/90 text-slate-900 shadow-[0_2px_12px_-3px_rgba(15,23,42,0.07)]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-widest">
                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold ${
                          timing.phase === 'active' ? 'text-violet-300' : 'text-slate-500'
                        }`}
                      >
                        {timing.phase === 'active' && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        )}
                        <span>{timing.phase === 'active' ? 'Ends In' : 'Starts In'}</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-center gap-1.5 text-center font-mono">
                      {[
                        { key: 'h', val: timing.parts.h },
                        { key: 'm', val: timing.parts.m },
                        { key: 's', val: timing.parts.s },
                      ].map((seg, idx) => (
                        <React.Fragment key={seg.key}>
                          <div
                            className={`flex-1 py-2.5 rounded-xl flex items-center justify-center ${
                              timing.phase === 'active'
                                ? 'bg-white/10'
                                : 'bg-slate-50/90'
                            }`}
                          >
                            <span
                              className={`text-xl sm:text-2xl font-black tabular-nums leading-none tracking-tight ${
                                seg.key === 's' ? 'waqt-sec-tick ' : ''
                              }${
                                timing.phase === 'active'
                                  ? seg.key === 's'
                                    ? 'text-emerald-300'
                                    : 'text-white'
                                  : 'text-slate-900'
                              }`}
                            >
                              {seg.val}
                            </span>
                          </div>
                          {idx < 2 && (
                            <span
                              className={`text-lg font-black leading-none ${
                                timing.phase === 'active' ? 'text-violet-400' : 'text-slate-300'
                              }`}
                            >
                              :
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3 Prayer Options */}
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'jamaat', label: 'Jamaat', activeCls: 'bg-emerald-600 text-white shadow-sm' },
                    { id: 'alone', label: 'Alone', activeCls: 'bg-sky-600 text-white shadow-sm' },
                    { id: 'qaza', label: 'Qaza', activeCls: 'bg-rose-600 text-white shadow-sm' },
                  ].map((opt) => {
                    const active = p.status === opt.id;
                    const isUpcoming = timing.phase === 'upcoming';
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isUpcoming}
                        title={isUpcoming ? 'Waqt has not started yet' : `Mark as ${opt.label}`}
                        onClick={() => {
                          if (!isUpcoming) handleSetWaqtStatus(w.id, opt.id);
                        }}
                        className={`py-2 px-1 rounded-xl text-[11px] font-semibold transition ${
                          isUpcoming
                            ? 'bg-white/60 text-slate-400 opacity-55 cursor-not-allowed'
                            : active
                            ? `${opt.activeCls} cursor-pointer`
                            : 'bg-white/90 text-slate-700 shadow-2xs hover:bg-white hover:shadow-sm cursor-pointer'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {/* Qaza Make-Up Action or Fulfilled Badge */}
                {p.status === 'qaza' && (
                  <div className="pt-1 border-t border-slate-200/70">
                    {p.qazaMadeUp ? (
                      <div className="text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-2 space-y-0.5">
                        <div className="font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Qaza Made Up</span>
                        </div>
                        <div className="font-mono text-[10px] text-emerald-800">
                          {p.qazaDetails?.date}
                          {p.qazaDetails?.time ? ` • ${p.qazaDetails.time}` : ''}
                        </div>
                        {p.qazaDetails?.note && (
                          <div className="text-[10px] text-emerald-700 break-words">
                            {p.qazaDetails.note}
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openQazaModal(selectedDate, w.id)}
                        className="w-full py-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 text-[11px] font-semibold transition cursor-pointer"
                      >
                        Mark Qaza Made Up
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Quran Recitation & Hadith Reading Trackers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Quran Recitation Tracker */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            persistDay(prayers, quranForm, hadithForm);
          }}
          className="p-5 sm:p-6 rounded-2xl bg-white shadow-[0_4px_24px_-4px_rgba(15,23,42,0.06)] space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-violet-600" />
              <span>Quran Recitation ({selectedDate})</span>
            </h3>
            <span className="px-2.5 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200 text-[11px] font-mono font-semibold">
              {quranForm.minutes || 0} min
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Duration (Minutes)
              </label>
              <input
                type="number"
                min="0"
                value={quranForm.minutes}
                onChange={(e) =>
                  setQuranForm({ ...quranForm, minutes: Number(e.target.value) || 0 })
                }
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                When Recited (কখন পড়া হলো)
              </label>
              <select
                value={quranForm.timeOfDay}
                onChange={(e) =>
                  setQuranForm({ ...quranForm, timeOfDay: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 cursor-pointer"
              >
                <option value="After Fajr">After Fajr</option>
                <option value="After Dhuhr">After Dhuhr</option>
                <option value="After Asr">After Asr</option>
                <option value="After Maghrib">After Maghrib</option>
                <option value="After Isha">After Isha</option>
                <option value="Tahajjud / Night">Tahajjud / Night</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[10, 15, 20, 30, 45, 60].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setQuranForm({ ...quranForm, minutes: m })}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold border cursor-pointer ${
                  Number(quranForm.minutes) === m
                    ? 'bg-violet-600 text-white border-violet-600'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {m}m
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Surah / Para / Ayah
              </label>
              <input
                type="text"
                value={quranForm.surahOrJuz}
                onChange={(e) =>
                  setQuranForm({ ...quranForm, surahOrJuz: e.target.value })
                }
                placeholder="e.g. Surah Kahf / Para 15"
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Note (Optional)
              </label>
              <input
                type="text"
                value={quranForm.note}
                onChange={(e) => setQuranForm({ ...quranForm, note: e.target.value })}
                placeholder="With translation / tafsir..."
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition cursor-pointer"
          >
            Save Quran Log
          </button>
        </form>

        {/* Hadith Reading Tracker (Min 3/day) */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            persistDay(prayers, quranForm, hadithForm);
          }}
          className="p-5 sm:p-6 rounded-2xl bg-white shadow-[0_4px_24px_-4px_rgba(15,23,42,0.06)] space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <ScrollText className="w-4 h-4 text-amber-600" />
              <span>Hadith Reading (Min 3 / Day)</span>
            </h3>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                hadithGoalMetToday
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}
            >
              {hadithForm.count || 0} / 3 {hadithGoalMetToday ? '• Goal Met' : '• Pending'}
            </span>
          </div>

          <div className="space-y-2">
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  hadithGoalMetToday ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
                style={{ width: `${hadithPctToday}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setHadithForm((f) => ({ ...f, count: Math.max(0, (Number(f.count) || 0) - 1) }))
                  }
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-xl font-bold text-slate-900 tabular-nums w-12 text-center">
                  {hadithForm.count || 0}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setHadithForm((f) => ({ ...f, count: (Number(f.count) || 0) + 1 }))
                  }
                  className="p-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setHadithForm((f) => ({ ...f, count: Math.max(3, Number(f.count) || 0) }))}
                className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold cursor-pointer"
              >
                Mark 3+ Completed
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Book / Chapter
              </label>
              <input
                type="text"
                value={hadithForm.booksOrTopic}
                onChange={(e) =>
                  setHadithForm({ ...hadithForm, booksOrTopic: e.target.value })
                }
                placeholder="e.g. Sahih Bukhari / Riyad us-Saliheen"
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Key Lesson / Note
              </label>
              <input
                type="text"
                value={hadithForm.note}
                onChange={(e) => setHadithForm({ ...hadithForm, note: e.target.value })}
                placeholder="Summary or hadith numbers..."
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition cursor-pointer"
          >
            Save Hadith Log
          </button>
        </form>
      </div>

      {/* Filterable History & Qaza Ledger */}
      <div className="bg-white rounded-2xl shadow-[0_4px_24px_-4px_rgba(15,23,42,0.06)] overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400 mr-1" />
            {[
              { id: 'all', label: `All Days (${logs.length})` },
              { id: 'pending_qaza', label: `Pending Qaza (${effectivePendingQaza.length})` },
              { id: 'qaza_made_up', label: 'Qaza Made Up' },
              { id: 'jamaat', label: 'Jamaat' },
              { id: 'alone', label: 'Alone' },
              { id: 'quran', label: 'Quran Logged' },
              { id: 'hadith_goal', label: 'Hadith 3+ Met' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setHistoryFilter(f.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                  historyFilter === f.id
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search date, surah, or book..."
            className="w-full lg:w-64 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-violet-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-mono text-[10px] tracking-wider">
              <tr>
                <th className="px-5 py-3">Date</th>
                <th className="px-4 py-3">5 Daily Prayers</th>
                <th className="px-4 py-3">Quran</th>
                <th className="px-4 py-3">Hadith</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-slate-400">
                    No Ibadah logs match this filter.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.date} className="hover:bg-slate-50/70 transition">
                    <td className="px-5 py-3.5 font-mono font-bold text-slate-900 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-violet-500" />
                        <span>{log.date}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        {WAQTS.map((w) => {
                          const rawP = log.prayers?.[w.id] || { status: 'qaza' };
                          const p = {
                            ...rawP,
                            status: ['jamaat', 'alone', 'qaza'].includes(rawP.status)
                              ? rawP.status
                              : 'qaza',
                          };
                          const meta = STATUS_META[p.status] || STATUS_META.qaza;
                          return (
                            <span
                              key={w.id}
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-semibold ${meta.badge}`}
                            >
                              <span>{w.label}:</span>
                              <span>{meta.label}</span>
                              {p.status === 'qaza' && p.qazaMadeUp && (
                                <span className="text-emerald-700 font-bold">✓ Made Up</span>
                              )}
                            </span>
                          );
                        })}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="font-mono font-semibold text-violet-700">
                        {log.quran?.minutes || 0}m
                      </span>
                      {log.quran?.surahOrJuz && (
                        <div className="text-[10px] text-slate-500">{log.quran.surahOrJuz}</div>
                      )}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span
                        className={`font-mono font-semibold ${
                          (log.hadith?.count || 0) >= 3 ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {log.hadith?.count || 0}/3
                      </span>
                      {log.hadith?.booksOrTopic && (
                        <div className="text-[10px] text-slate-500">{log.hadith.booksOrTopic}</div>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedDate(log.date)}
                        className="px-2.5 py-1 rounded-md bg-violet-50 hover:bg-violet-100 text-violet-700 text-[11px] font-semibold cursor-pointer"
                      >
                        Open Day
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Qaza Make-Up Modal */}
      {qazaModal &&
        createPortal(
          <div
            onClick={() => setQazaModal(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
          >
            <form
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSubmitQazaMakeUp}
              className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Make Up Qaza Prayer
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {WAQTS.find((w) => w.id === qazaModal.waqt)?.label} of{' '}
                    <span className="font-mono font-semibold">{qazaModal.date}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setQazaModal(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Date Made Up *
                    </label>
                    <PremiumDatePicker
                      label="Date Qaza Made Up"
                      value={qazaForm.date}
                      onChange={(val) => setQazaForm({ ...qazaForm, date: val })}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Time Made Up
                    </label>
                    <input
                      type="time"
                      value={qazaForm.time}
                      onChange={(e) => setQazaForm({ ...qazaForm, time: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Details / Note (কখন ও কিভাবে আদায় হলো)
                  </label>
                  <textarea
                    rows={3}
                    value={qazaForm.note}
                    onChange={(e) => setQazaForm({ ...qazaForm, note: e.target.value })}
                    placeholder="e.g. Prayed Qaza right after Dhuhr in mosque..."
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setQazaModal(null)}
                    className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    Confirm Qaza Made Up
                  </button>
                </div>
              </div>
            </form>
          </div>,
          document.body
        )}
    </div>
  );
}
