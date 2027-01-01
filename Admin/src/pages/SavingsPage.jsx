import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  PiggyBank,
  Plus,
  Trash2,
  Calendar,
  TrendingUp,
  Target,
  Clock,
  ArrowDownLeft,
  ArrowUpRight,
  X,
  Wallet,
} from 'lucide-react';
import PremiumDatePicker from '../components/PremiumDatePicker';

function getLocalIsoDate(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function fmtMoney(amount) {
  return `৳${Number(amount || 0).toLocaleString()}`;
}

function getAccountStats(acc) {
  if (!acc) {
    return {
      saved: 0,
      target: 0,
      pct: 0,
      daysElapsed: 0,
      daysLeft: 0,
      durationDays: 30,
      dailyNeeded: 0,
    };
  }
  const entries = Array.isArray(acc.entries) ? acc.entries : [];
  const saved = entries.reduce((sum, e) => {
    const amt = Number(e.amount) || 0;
    return e.type === 'withdraw' ? sum - amt : sum + amt;
  }, 0);
  const target = Number(acc.targetAmount) || 0;
  const pct = target > 0 ? Math.min(100, Math.round((Math.max(0, saved) / target) * 100)) : 0;

  const durationDays = Math.max(1, Number(acc.durationDays) || 30);
  const startMs = acc.startDate ? new Date(`${acc.startDate}T00:00:00`).getTime() : Date.now();
  const nowMidnight = new Date(`${getLocalIsoDate()}T00:00:00`).getTime();
  const daysElapsed = Math.max(0, Math.min(durationDays, Math.floor((nowMidnight - startMs) / 86400000) + 1));
  const daysLeft = Math.max(0, durationDays - daysElapsed);
  const remaining = Math.max(0, target - saved);
  const dailyNeeded = daysLeft > 0 ? Math.ceil(remaining / daysLeft) : remaining;

  return {
    saved,
    target,
    pct,
    daysElapsed,
    daysLeft,
    durationDays,
    dailyNeeded,
  };
}

export default function SavingsPage() {
  const todayIso = getLocalIsoDate();
  const [accounts, setAccounts] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [createForm, setCreateForm] = useState({
    name: 'মাটির ব্যাংক (Matir Bank)',
    bankType: 'মাটির ব্যাংক',
    durationDays: 30,
    targetAmount: '',
    initialDeposit: '',
    startDate: todayIso,
    note: '',
  });

  const [entryForm, setEntryForm] = useState({
    type: 'deposit',
    amount: '',
    date: todayIso,
    note: '',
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

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    if (!createForm.name.trim()) return;
    try {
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
        setCreateForm({
          name: '',
          bankType: 'মাটির ব্যাংক',
          durationDays: 30,
          targetAmount: '',
          initialDeposit: '',
          startDate: todayIso,
          note: '',
        });
      } else {
        alert(data.message || 'Failed to create savings account');
      }
    } catch {
      alert('Failed to connect to backend');
    }
  };

  const handleAddEntry = async (e) => {
    e.preventDefault();
    if (!activeAccount || !entryForm.amount) return;
    try {
      const res = await fetch(`/api/savings/${activeAccount._id}/entries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entryForm),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setAccounts((prev) => prev.map((a) => (a._id === data.data._id ? data.data : a)));
        setEntryForm({ type: 'deposit', amount: '', date: todayIso, note: '' });
      } else {
        alert(data.message || 'Failed to save entry');
      }
    } catch {
      alert('Failed to save entry');
    }
  };

  const handleDeleteEntry = async (entryId) => {
    if (!activeAccount || !confirm('Delete this savings entry?')) return;
    try {
      const res = await fetch(`/api/savings/${activeAccount._id}/entries/${entryId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success && data.data) {
        setAccounts((prev) => prev.map((a) => (a._id === data.data._id ? data.data : a)));
      }
    } catch {
      alert('Delete failed');
    }
  };

  const handleDeleteAccount = async (id) => {
    if (!confirm('Delete this entire savings account?')) return;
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2.5">
            <PiggyBank className="w-6 h-6 text-violet-600" />
            <span>সঞ্চয়ী হিসাব (Savings &amp; Matir Bank)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            মাটির ব্যাংক বা যেকোনো সঞ্চয়ী হিসাব তৈরি করুন, ৩০ দিন বা কাস্টম সময়সীমা সেট করুন এবং প্রতিদিনের জমা হিসাব রাখুন।
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-[0_6px_18px_-4px_rgba(109,40,217,0.45)] transition cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>সঞ্চয়ী হিসাব তৈরি করুন</span>
        </button>
      </div>

      {/* Empty State */}
      {!loading && accounts.length === 0 && (
        <div className="bg-white rounded-2xl p-10 text-center shadow-[0_4px_24px_-4px_rgba(15,23,42,0.06)] space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center mx-auto">
            <PiggyBank className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              কোনো সঞ্চয়ী হিসাব তৈরি করা হয়নি
            </h3>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              আপনার মাটির ব্যাংক বা সঞ্চয়ের লক্ষ্যমাত্রা (যেমন ৩০ দিন বা ৯০ দিন) সেট করতে নিচের বাটনে ক্লিক করে প্রথম হিসাব তৈরি করুন।
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-md transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>সঞ্চয়ী হিসাব তৈরি করুন</span>
          </button>
        </div>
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
                    {fmtMoney(st.saved)} • {acc.durationDays} Days
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Savings Account Dashboard */}
      {activeAccount && (
        <>
          {/* 4 Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)]">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>মোট জমানো (Total Saved)</span>
                <Wallet className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl font-bold text-emerald-700 tabular-nums">
                {fmtMoney(activeStats.saved)}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                {activeAccount.bankType} • {(activeAccount.entries || []).length} লেনদেন
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)]">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>লক্ষ্যমাত্রা (Goal {activeStats.pct}%)</span>
                <Target className="w-4 h-4 text-violet-600" />
              </div>
              <div className="text-2xl font-bold text-slate-900 tabular-nums">
                {activeStats.target > 0 ? fmtMoney(activeStats.target) : 'Open Goal'}
              </div>
              {activeStats.target > 0 ? (
                <div className="h-1.5 w-full rounded-full bg-slate-100 mt-2 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-violet-600 transition-all"
                    style={{ width: `${activeStats.pct}%` }}
                  />
                </div>
              ) : (
                <div className="text-[11px] text-slate-400 mt-1">No fixed cap set</div>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)]">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>সময়সীমা (Duration)</span>
                <Clock className="w-4 h-4 text-sky-600" />
              </div>
              <div className="text-2xl font-bold text-sky-700 tabular-nums">
                {activeStats.daysLeft} Days Left
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                Day {activeStats.daysElapsed} of {activeStats.durationDays} ({activeAccount.startDate} → {activeAccount.endDate || '—'})
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)] flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>দৈনিক টার্গেট / গড়</span>
                <TrendingUp className="w-4 h-4 text-amber-600" />
              </div>
              <div className="flex items-end justify-between gap-2">
                <div>
                  <div className="text-2xl font-bold text-amber-700 tabular-nums">
                    {activeStats.target > 0
                      ? `${fmtMoney(activeStats.dailyNeeded)}/d`
                      : `${fmtMoney(
                          Math.round(activeStats.saved / Math.max(1, activeStats.daysElapsed))
                        )}/d`}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {activeStats.target > 0 ? 'Needed per day' : 'Avg saved per day'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteAccount(activeAccount._id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                  title="Delete Savings Account"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 2-Column Deposit Form & History */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Add Deposit / Withdraw */}
            <form
              onSubmit={handleAddEntry}
              className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-white shadow-[0_4px_24px_-4px_rgba(15,23,42,0.06)] space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">
                  টাকা জমা / উত্তোলন করুন
                </h3>
                <div className="inline-flex rounded-xl bg-slate-100 p-0.5">
                  {[
                    { id: 'deposit', label: 'জমা (Deposit)' },
                    { id: 'withdraw', label: 'উত্তোলন (Withdraw)' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setEntryForm({ ...entryForm, type: t.id })}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                        entryForm.type === t.id
                          ? t.id === 'deposit'
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-rose-600 text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Amount Presets */}
              <div className="flex flex-wrap gap-1.5">
                {[50, 100, 200, 500, 1000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setEntryForm({ ...entryForm, amount: String(amt) })}
                    className={`px-3 py-1 rounded-lg text-[11px] font-mono font-semibold cursor-pointer transition ${
                      Number(entryForm.amount) === amt
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
                    }`}
                  >
                    +৳{amt}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    পরিমাণ (BDT) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={entryForm.amount}
                    onChange={(e) => setEntryForm({ ...entryForm, amount: e.target.value })}
                    placeholder="500"
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    তারিখ (Date) *
                  </label>
                  <PremiumDatePicker
                    label="Select Savings Date"
                    value={entryForm.date}
                    onChange={(val) => setEntryForm({ ...entryForm, date: val })}
                    className="border-none shadow-2xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  নোট / বিবরণ (Optional)
                </label>
                <input
                  type="text"
                  value={entryForm.note}
                  onChange={(e) => setEntryForm({ ...entryForm, note: e.target.value })}
                  placeholder="যেমন: আজকের জমানো টাকা..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                />
              </div>

              <button
                type="submit"
                className={`w-full py-2.5 rounded-xl text-white text-xs font-semibold shadow-md transition cursor-pointer ${
                  entryForm.type === 'deposit'
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                {entryForm.type === 'deposit' ? '+ ব্যাংকে জমা করুন' : '- উত্তোলন রেকর্ড করুন'}
              </button>
            </form>

            {/* Right: Savings History */}
            <div className="lg:col-span-7 bg-white rounded-2xl shadow-[0_4px_24px_-4px_rgba(15,23,42,0.06)] overflow-hidden">
              <div className="px-5 py-4 flex items-center justify-between bg-slate-50/60">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  লেনদেনের ইতিহাস ({(activeAccount.entries || []).length})
                </h3>
                <span className="text-[11px] font-mono text-slate-400">
                  {activeAccount.name}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {(activeAccount.entries || []).length === 0 ? (
                  <p className="p-8 text-center text-xs text-slate-400">
                    এখনো কোনো টাকা জমা দেওয়া হয়নি। বাম পাশের ফর্ম থেকে জমা শুরু করুন।
                  </p>
                ) : (
                  [...(activeAccount.entries || [])].reverse().map((en) => (
                    <div
                      key={en.id}
                      className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            en.type === 'withdraw'
                              ? 'bg-rose-50 text-rose-600'
                              : 'bg-emerald-50 text-emerald-600'
                          }`}
                        >
                          {en.type === 'withdraw' ? (
                            <ArrowUpRight className="w-4 h-4" />
                          ) : (
                            <ArrowDownLeft className="w-4 h-4" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div
                            className={`text-sm font-bold tabular-nums ${
                              en.type === 'withdraw' ? 'text-rose-600' : 'text-emerald-700'
                            }`}
                          >
                            {en.type === 'withdraw' ? '-' : '+'}
                            {fmtMoney(en.amount)}
                          </div>
                          <div className="text-xs text-slate-600 truncate">
                            {en.note || (en.type === 'withdraw' ? 'Withdrawal' : 'Deposit')}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono text-[11px] text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          {en.date}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteEntry(en.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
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
                    সঞ্চয়ী হিসাব তৈরি করুন (Create Savings Account)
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      ধরন (Bank Type)
                    </label>
                    <select
                      value={createForm.bankType}
                      onChange={(e) => setCreateForm({ ...createForm, bankType: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 text-slate-900 cursor-pointer"
                    >
                      <option value="মাটির ব্যাংক">মাটির ব্যাংক (Clay Bank)</option>
                      <option value="Cash Box">Cash Box</option>
                      <option value="bKash / Nagad">bKash / Nagad</option>
                      <option value="Bank DPS">Bank DPS</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1.5">
                    সময়সীমা নির্ধারণ করুন (Duration in Days) *
                  </label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {[15, 30, 60, 90, 180, 365].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setCreateForm({ ...createForm, durationDays: d })}
                        className={`px-3 py-1.5 rounded-lg font-mono font-semibold cursor-pointer transition ${
                          Number(createForm.durationDays) === d
                            ? 'bg-violet-600 text-white shadow-sm'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {d} দিন
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    min="1"
                    required
                    value={createForm.durationDays}
                    onChange={(e) =>
                      setCreateForm({ ...createForm, durationDays: Number(e.target.value) || 1 })
                    }
                    placeholder="Custom days (e.g. 30)"
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 text-slate-900 font-mono"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      শুরুর তারিখ
                    </label>
                    <PremiumDatePicker
                      label="Savings Start Date"
                      value={createForm.startDate}
                      onChange={(val) => setCreateForm({ ...createForm, startDate: val })}
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      লক্ষ্যমাত্রা (BDT)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={createForm.targetAmount}
                      onChange={(e) =>
                        setCreateForm({ ...createForm, targetAmount: e.target.value })
                      }
                      placeholder="যেমন: 15000"
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      প্রথম জমা (BDT)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={createForm.initialDeposit}
                      onChange={(e) =>
                        setCreateForm({ ...createForm, initialDeposit: e.target.value })
                      }
                      placeholder="0"
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 text-slate-900"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 font-semibold cursor-pointer"
                  >
                    বাতিল
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-semibold shadow-md cursor-pointer"
                  >
                    হিসাব তৈরি করুন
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
