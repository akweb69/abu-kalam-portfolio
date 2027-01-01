import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  PiggyBank,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  Target,
  Wallet,
  Sparkles,
  X,
  Calendar,
} from 'lucide-react';

function fmtMoney(amount) {
  return `৳${Number(amount || 0).toLocaleString()}`;
}

function fmtDateTime(iso) {
  if (!iso) return { date: '—', time: '' };
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { date: '—', time: '' };
  return {
    date: d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    time: d.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }),
  };
}

function getAccountStats(acc) {
  if (!acc) {
    return {
      target: 0,
      saved: 0,
      remaining: 0,
      totalCards: 0,
      completedCount: 0,
      remainingCards: 0,
      pct: 0,
    };
  }
  const cards = Array.isArray(acc.cards) ? acc.cards : [];
  const target = Number(acc.targetAmount) || cards.reduce((s, c) => s + (Number(c.amount) || 0), 0);
  const completedCards = cards.filter((c) => c.completed);
  const saved = completedCards.reduce((s, c) => s + (Number(c.amount) || 0), 0);
  const remaining = Math.max(0, target - saved);
  const totalCards = cards.length;
  const completedCount = completedCards.length;
  const remainingCards = Math.max(0, totalCards - completedCount);
  const pct = target > 0 ? Math.min(100, Math.round((saved / target) * 100)) : 0;

  return {
    target,
    saved,
    remaining,
    totalCards,
    completedCount,
    remainingCards,
    pct,
  };
}

export default function SavingsPage() {
  const [accounts, setAccounts] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [busyCardId, setBusyCardId] = useState(null);
  const [confirmCard, setConfirmCard] = useState(null);
  const [cardFilter, setCardFilter] = useState('all'); // 'all' | 'remaining' | 'completed'

  const [createForm, setCreateForm] = useState({
    name: 'মাটির ব্যাংক (Matir Bank)',
    durationDays: 30,
    targetAmount: 6000,
  });

  const loadAccounts = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/savings');
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setAccounts(data.data);
        setSelectedId((prev) => {
          if (prev && data.data.some((a) => a._id === prev)) return prev;
          return data.data[0]?._id || null;
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const activeAccount = useMemo(
    () => accounts.find((a) => a._id === selectedId) || accounts[0] || null,
    [accounts, selectedId]
  );

  const activeStats = useMemo(() => getAccountStats(activeAccount), [activeAccount]);

  const minAllowed = 50 * Math.max(1, Number(createForm.durationDays) || 1);
  const maxAllowed = 500 * Math.max(1, Number(createForm.durationDays) || 1);

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    if (!createForm.name.trim() || submitting) return;
    try {
      setSubmitting(true);
      const res = await fetch('/api/savings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(createForm),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setAccounts((prev) => [data.data, ...prev]);
        setSelectedId(data.data._id);
        setShowCreateModal(false);
        setCardFilter('all');
      } else {
        alert(data.message || 'সঞ্চয়ী হিসাব তৈরি করা যায়নি');
      }
    } catch {
      alert('Failed to connect to backend');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleCard = (card) => {
    if (!activeAccount || busyCardId) return;
    setConfirmCard(card);
  };

  const handleConfirmToggleCard = async () => {
    if (!activeAccount || !confirmCard || busyCardId) return;
    const card = confirmCard;
    try {
      setBusyCardId(card.id);
      const res = await fetch(`/api/savings/${activeAccount._id}/cards/${card.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !card.completed }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setAccounts((prev) => prev.map((a) => (a._id === data.data._id ? data.data : a)));
        setConfirmCard(null);
      }
    } catch {
      alert('Failed to update savings card');
    } finally {
      setBusyCardId(null);
    }
  };

  const handleDeleteAccount = async (id) => {
    if (!confirm('এই সঞ্চয়ী হিসাবটি সম্পূর্ণ মুছে ফেলতে চান?')) return;
    try {
      const res = await fetch(`/api/savings/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        const next = accounts.filter((a) => a._id !== id);
        setAccounts(next);
        setSelectedId(next[0]?._id || null);
      }
    } catch {
      alert('Delete failed');
    }
  };

  const visibleCards = useMemo(() => {
    const cards = Array.isArray(activeAccount?.cards) ? activeAccount.cards : [];
    if (cardFilter === 'remaining') return cards.filter((c) => !c.completed);
    if (cardFilter === 'completed') return cards.filter((c) => c.completed);
    return cards;
  }, [activeAccount, cardFilter]);

  const depositLogs = useMemo(() => {
    const cards = Array.isArray(activeAccount?.cards) ? activeAccount.cards : [];
    return cards
      .filter((c) => c.completed && c.completedAt)
      .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));
  }, [activeAccount]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2.5">
            <PiggyBank className="w-6 h-6 text-violet-600" />
            <span>সঞ্চয়ী হিসাব (Matir Bank &amp; Savings)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            লক্ষ্যমাত্রা ও দিন নির্ধারণ করে সঞ্চয়ী হিসাব তৈরি করুন—প্রতিটি দিনের জন্য ৳৫০–৳৫০০ র‍্যান্ডম কার্ড তৈরি হবে এবং সিলেক্ট করলেই অটো তারিখ ও সময়সহ জমা হবে।
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-[0_6px_18px_-4px_rgba(109,40,217,0.45)] transition cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>সঞ্চয়ী হিসাব যোগ করুন</span>
        </button>
      </div>

      {/* Inline Create Form when no savings accounts exist yet */}
      {!loading && accounts.length === 0 && (
        <form
          onSubmit={handleCreateAccount}
          className="max-w-xl mx-auto bg-white rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_-6px_rgba(15,23,42,0.08)] space-y-5"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
              <PiggyBank className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                নতুন সঞ্চয়ী হিসাব তৈরি করুন
              </h3>
              <p className="text-xs text-slate-500">
                হিসাবের নাম, মোট টাকা ও দিন সেট করলে অটোমেটিক র‍্যান্ডম গ্রিড কার্ড তৈরি হয়ে যাবে।
              </p>
            </div>
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                হিসাবের নাম *
              </label>
              <input
                type="text"
                required
                value={createForm.name}
                onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                placeholder="যেমন: মাটির ব্যাংক (Matir Bank)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-violet-500/30"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  কত দিনে সঞ্চয় করবেন (Days) *
                </label>
                <input
                  type="number"
                  min="1"
                  max="365"
                  required
                  value={createForm.durationDays}
                  onChange={(e) =>
                    setCreateForm({
                      ...createForm,
                      durationDays: Math.max(1, Number(e.target.value) || 1),
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 text-slate-900 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  মোট সঞ্চয়ের পরিমাণ (BDT) *
                </label>
                <input
                  type="number"
                  min={minAllowed}
                  max={maxAllowed}
                  required
                  value={createForm.targetAmount}
                  onChange={(e) =>
                    setCreateForm({ ...createForm, targetAmount: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 text-slate-900 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[15, 30, 45, 60, 90].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() =>
                    setCreateForm((f) => ({
                      ...f,
                      durationDays: d,
                      targetAmount: Math.min(500 * d, Math.max(50 * d, Number(f.targetAmount) || d * 200)),
                    }))
                  }
                  className={`px-3 py-1 rounded-lg text-[11px] font-mono font-semibold cursor-pointer transition ${
                    Number(createForm.durationDays) === d
                      ? 'bg-violet-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {d} দিন
                </button>
              ))}
            </div>

            <div className="px-3 py-2 rounded-xl bg-violet-50/70 text-[11px] text-violet-800">
              প্রতিটি কার্ড ৳৫০ থেকে ৳৫০০-এর মধ্যে র‍্যান্ডমলি তৈরি হবে। {createForm.durationDays} দিনের জন্য{' '}
              <span className="font-mono font-bold">
                {fmtMoney(minAllowed)} – {fmtMoney(maxAllowed)}
              </span>{' '}
              রেঞ্জে লক্ষ্য দিন।
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white text-xs font-semibold shadow-md transition cursor-pointer"
            >
              {submitting ? 'তৈরি হচ্ছে...' : 'হিসাব সেভ ও কার্ড তৈরি করুন'}
            </button>
          </div>
        </form>
      )}

      {/* Savings Account Selector Pills */}
      {accounts.length > 0 && (
        <div className="flex flex-wrap items-center gap-2.5">
          {accounts.map((acc) => {
            const st = getAccountStats(acc);
            const active = activeAccount?._id === acc._id;
            return (
              <button
                key={acc._id}
                type="button"
                onClick={() => setSelectedId(acc._id)}
                className={`px-4 py-2.5 rounded-xl text-left transition cursor-pointer flex items-center gap-3 ${
                  active
                    ? 'bg-slate-950 text-white shadow-[0_8px_24px_-6px_rgba(15,23,42,0.35)]'
                    : 'bg-white text-slate-800 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.06)] hover:shadow-md'
                }`}
              >
                <PiggyBank
                  className={`w-4 h-4 ${active ? 'text-violet-300' : 'text-violet-600'}`}
                />
                <div>
                  <div className="text-xs font-bold leading-tight">{acc.name}</div>
                  <div
                    className={`text-[10px] font-mono mt-0.5 ${
                      active ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    {fmtMoney(st.saved)} / {fmtMoney(st.target)} • {st.completedCount}/{st.totalCards}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Account Details */}
      {activeAccount && (
        <>
          {/* 4 Executive Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)]">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>মোট লক্ষ্যমাত্রা (Target)</span>
                <Target className="w-4 h-4 text-violet-600" />
              </div>
              <div className="text-2xl font-bold text-slate-900 tabular-nums">
                {fmtMoney(activeStats.target)}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                {activeStats.totalCards} দিনের র‍্যান্ডম কার্ড
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)]">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>মোট জমা হয়েছে ({activeStats.pct}%)</span>
                <Wallet className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl font-bold text-emerald-700 tabular-nums">
                {fmtMoney(activeStats.saved)}
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-100 mt-2 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${activeStats.pct}%` }}
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)]">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>পূরণ করতে বাকি আছে</span>
                <Clock className="w-4 h-4 text-amber-600" />
              </div>
              <div className="text-2xl font-bold text-amber-700 tabular-nums">
                {fmtMoney(activeStats.remaining)}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                আরো {activeStats.remainingCards}টি কার্ড বাকি
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)] flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>সম্পন্ন কার্ড (Progress)</span>
                <Sparkles className="w-4 h-4 text-sky-600" />
              </div>
              <div className="flex items-end justify-between gap-2">
                <div>
                  <div className="text-2xl font-bold text-sky-700 tabular-nums">
                    {activeStats.completedCount} / {activeStats.totalCards}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {activeStats.remaining === 0 ? 'লক্ষ্যমাত্রা পূরণ হয়েছে!' : 'যেকোনো কার্ডে ক্লিক করে জমা দিন'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteAccount(activeAccount._id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                  title="হিসাব মুছে ফেলুন"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Random Savings Cards Grid */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-[0_4px_24px_-4px_rgba(15,23,42,0.06)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  সঞ্চয়ী কার্ড গ্রিড ({activeStats.totalCards} দিন • ৳৫০–৳৫০০)
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  মাটির ব্যাংকে টাকা রেখে নিচের matching কার্ডটিতে ক্লিক করুন—তারিখ ও সময় অটো রেকর্ড হবে
                </p>
              </div>

              <div className="inline-flex rounded-xl bg-slate-100 p-0.5 text-xs">
                {[
                  { id: 'all', label: `All (${activeStats.totalCards})` },
                  { id: 'remaining', label: `বাকি (${activeStats.remainingCards})` },
                  { id: 'completed', label: `জমা (${activeStats.completedCount})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setCardFilter(f.id)}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
                      cardFilter === f.id
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3">
              {visibleCards.map((card) => {
                const dt = fmtDateTime(card.completedAt);
                const busy = busyCardId === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    disabled={busy}
                    onClick={() => handleToggleCard(card)}
                    className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer flex flex-col justify-between min-h-[104px] ${
                      card.completed
                        ? 'bg-gradient-to-br from-emerald-50 to-teal-50/70 shadow-[0_4px_16px_-4px_rgba(16,185,129,0.22)] ring-1 ring-emerald-400/40'
                        : 'bg-gradient-to-br from-slate-50 to-white shadow-[0_3px_14px_-3px_rgba(15,23,42,0.08)] hover:shadow-[0_8px_22px_-4px_rgba(109,40,217,0.18)] hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        #{String(card.dayNumber).padStart(2, '0')}
                      </span>
                      {card.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-violet-400/70" />
                      )}
                    </div>

                    <div
                      className={`text-lg font-black tabular-nums my-1 ${
                        card.completed ? 'text-emerald-700' : 'text-slate-900'
                      }`}
                    >
                      {fmtMoney(card.amount)}
                    </div>

                    {card.completed ? (
                      <div className="text-[9px] font-mono text-emerald-700 leading-tight">
                        <div>{dt.date}</div>
                        <div className="text-emerald-600/80">{dt.time}</div>
                      </div>
                    ) : (
                      <div className="text-[10px] font-semibold text-violet-600">
                        {busy ? 'Saving...' : 'জমা দিন →'}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Automatic Date & Time Deposit Log */}
          <div className="bg-white rounded-2xl shadow-[0_4px_24px_-4px_rgba(15,23,42,0.06)] overflow-hidden">
            <div className="px-5 py-4 flex items-center justify-between bg-slate-50/70">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                অটো তারিখ ও সময়সহ জমার ইতিহাস ({depositLogs.length})
              </h3>
              <span className="text-[11px] font-mono text-slate-400">
                {fmtMoney(activeStats.saved)} deposited
              </span>
            </div>

            {depositLogs.length === 0 ? (
              <p className="p-8 text-center text-xs text-slate-400">
                এখনো কোনো কার্ড সিলেক্ট করা হয়নি। ওপরের গ্রিড থেকে যেকোনো একটি টাকার কার্ডে ক্লিক করুন।
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {depositLogs.map((c) => {
                  const dt = fmtDateTime(c.completedAt);
                  return (
                    <div
                      key={c.id}
                      className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition"
                    >
                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-mono text-xs font-bold">
                          #{String(c.dayNumber).padStart(2, '0')}
                        </span>
                        <div>
                          <div className="text-sm font-bold text-emerald-700 tabular-nums">
                            +{fmtMoney(c.amount)}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            মাটির ব্যাংকে জমা হয়েছে
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-right">
                        <div className="font-mono text-[11px] text-slate-600">
                          <div className="flex items-center justify-end gap-1 font-semibold">
                            <Calendar className="w-3 h-3 text-violet-500" />
                            <span>{dt.date}</span>
                          </div>
                          <div className="text-slate-400">{dt.time}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}

      {/* Create Savings Account Modal */}
      {showCreateModal &&
        createPortal(
          <div
            onClick={() => setShowCreateModal(false)}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
          >
            <form
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleCreateAccount}
              className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-4 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-2">
                  <PiggyBank className="w-5 h-5 text-violet-600" />
                  <h3 className="text-sm font-bold text-slate-900">
                    নতুন সঞ্চয়ী হিসাব তৈরি করুন
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    হিসাবের নাম *
                  </label>
                  <input
                    type="text"
                    required
                    value={createForm.name}
                    onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                    placeholder="যেমন: মাটির ব্যাংক (Matir Bank)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      কত দিনে সঞ্চয় করবেন (Days) *
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="365"
                      required
                      value={createForm.durationDays}
                      onChange={(e) =>
                        setCreateForm({
                          ...createForm,
                          durationDays: Math.max(1, Number(e.target.value) || 1),
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 text-slate-900 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      মোট সঞ্চয়ের পরিমাণ (BDT) *
                    </label>
                    <input
                      type="number"
                      min={minAllowed}
                      max={maxAllowed}
                      required
                      value={createForm.targetAmount}
                      onChange={(e) =>
                        setCreateForm({ ...createForm, targetAmount: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 text-slate-900 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[15, 30, 45, 60, 90].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() =>
                        setCreateForm((f) => ({
                          ...f,
                          durationDays: d,
                          targetAmount: Math.min(
                            500 * d,
                            Math.max(50 * d, Number(f.targetAmount) || d * 200)
                          ),
                        }))
                      }
                      className={`px-3 py-1 rounded-lg font-mono font-semibold cursor-pointer transition ${
                        Number(createForm.durationDays) === d
                          ? 'bg-violet-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {d} দিন
                    </button>
                  ))}
                </div>

                <div className="px-3 py-2 rounded-xl bg-violet-50/70 text-[11px] text-violet-800">
                  প্রতিটি কার্ড ৳৫০ থেকে ৳৫০০-এর মধ্যে র‍্যান্ডমলি তৈরি হবে। {createForm.durationDays} দিনের জন্য{' '}
                  <span className="font-mono font-bold">
                    {fmtMoney(minAllowed)} – {fmtMoney(maxAllowed)}
                  </span>{' '}
                  রেঞ্জে লক্ষ্য দিন।
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold cursor-pointer"
                  >
                    বাতিল
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white font-semibold shadow-md cursor-pointer"
                  >
                    {submitting ? 'তৈরি হচ্ছে...' : 'হিসাব তৈরি করুন'}
                  </button>
                </div>
              </div>
            </form>
          </div>,
          document.body
        )}

      {/* Deposit / Undo Confirmation Modal */}
      {confirmCard &&
        createPortal(
          <div
            onClick={() => !busyCardId && setConfirmCard(null)}
            className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-4 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-2">
                  <PiggyBank className="w-5 h-5 text-violet-600" />
                  <h3 className="text-sm font-bold text-slate-900">
                    {confirmCard.completed ? 'জমা বাতিল নিশ্চিতকরণ' : 'সঞ্চয় জমা নিশ্চিতকরণ'}
                  </h3>
                </div>
                <button
                  type="button"
                  disabled={Boolean(busyCardId)}
                  onClick={() => setConfirmCard(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="p-4 rounded-2xl bg-slate-50 text-center space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    কার্ড #{String(confirmCard.dayNumber).padStart(2, '0')} • {activeAccount?.name}
                  </div>
                  <div
                    className={`text-3xl font-black tabular-nums ${
                      confirmCard.completed ? 'text-rose-600' : 'text-emerald-700'
                    }`}
                  >
                    {fmtMoney(confirmCard.amount)}
                  </div>
                  <p className="text-xs text-slate-600 pt-1">
                    {confirmCard.completed
                      ? `আপনি কি #${String(confirmCard.dayNumber).padStart(2, '0')} কার্ডের ${fmtMoney(confirmCard.amount)} জমাটি বাতিল করতে চান?`
                      : `আপনি কি মাটির ব্যাংকে ${fmtMoney(confirmCard.amount)} জমা নিশ্চিত করতে চান? নিশ্চিত করলে বর্তমান তারিখ ও সময় অটো রেকর্ড হবে।`}
                  </p>
                </div>

                <div className="flex justify-end gap-2.5">
                  <button
                    type="button"
                    disabled={Boolean(busyCardId)}
                    onClick={() => setConfirmCard(null)}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    বাতিল
                  </button>
                  <button
                    type="button"
                    disabled={Boolean(busyCardId)}
                    onClick={handleConfirmToggleCard}
                    className={`px-5 py-2.5 rounded-xl text-white text-xs font-semibold shadow-md cursor-pointer disabled:opacity-60 ${
                      confirmCard.completed
                        ? 'bg-rose-600 hover:bg-rose-700'
                        : 'bg-emerald-600 hover:bg-emerald-700'
                    }`}
                  >
                    {busyCardId
                      ? 'প্রসেসিং...'
                      : confirmCard.completed
                      ? 'হ্যাঁ, বাতিল করুন'
                      : 'হ্যাঁ, জমা নিশ্চিত করুন'}
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
