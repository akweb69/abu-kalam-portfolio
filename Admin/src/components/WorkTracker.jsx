import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  Wallet,
  Calendar,
  CheckSquare,
  Square,
  Trash2,
  X,
  Clock,
  FolderKanban,
  ArrowUpRight,
  CheckCircle2,
  Receipt,
  TrendingUp,
} from 'lucide-react';
import PremiumDatePicker from './PremiumDatePicker';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Review', 'Completed', 'On Hold'];

const STATUS_STYLES = {
  Pending: 'bg-slate-100 text-slate-700 border-slate-200',
  'In Progress': 'bg-violet-50 text-violet-700 border-violet-200',
  Review: 'bg-amber-50 text-amber-700 border-amber-200',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'On Hold': 'bg-rose-50 text-rose-700 border-rose-200',
};

const CURRENCY_SYMBOLS = {
  BDT: '৳',
  USD: '$',
};

function fmtMoney(amount, currency = 'BDT') {
  const sym = CURRENCY_SYMBOLS[currency] || '৳';
  return `${sym}${Number(amount || 0).toLocaleString()}`;
}

function getPaidAmount(proj) {
  if (!Array.isArray(proj?.payments)) return 0;
  return proj.payments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
}

function getDeadlineCountdown(startDate, deadline, status, nowMs) {
  if (status === 'Completed') {
    return { state: 'completed', label: 'Completed', pct: 100, days: 0, hours: 0, mins: 0, secs: 0 };
  }
  if (!deadline) {
    return { state: 'unset', label: 'No deadline', pct: 0, days: 0, hours: 0, mins: 0, secs: 0 };
  }

  const endMs = new Date(`${deadline}T23:59:59`).getTime();
  const startMs = startDate ? new Date(`${startDate}T00:00:00`).getTime() : endMs - 7 * 86400000;
  if (Number.isNaN(endMs)) {
    return { state: 'unset', label: 'Invalid date', pct: 0, days: 0, hours: 0, mins: 0, secs: 0 };
  }

  const totalSpan = Math.max(1, endMs - startMs);
  const elapsed = Math.max(0, nowMs - startMs);
  const pct = Math.min(100, Math.round((elapsed / totalSpan) * 100));
  const diff = endMs - nowMs;

  if (diff <= 0) {
    const over = Math.abs(diff);
    const d = Math.floor(over / 86400000);
    const h = Math.floor((over % 86400000) / 3600000);
    return { state: 'overdue', label: `Overdue ${d}d ${h}h`, pct: 100, days: d, hours: h, mins: 0, secs: 0 };
  }

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  const urgent = diff < 48 * 3600000;

  return {
    state: urgent ? 'urgent' : 'active',
    label: `${days}d ${String(hours).padStart(2, '0')}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`,
    pct,
    days,
    hours,
    mins,
    secs,
  };
}

const EMPTY_NEW_PROJECT = {
  projectName: '',
  clientName: '',
  clientContact: '',
  status: 'In Progress',
  currency: 'BDT',
  totalAmount: '',
  initialPayment: '',
  paymentMethod: 'bKash',
  startDate: new Date().toISOString().slice(0, 10),
  deadline: '',
  requirementsText: '',
  notes: '',
};

export default function WorkTracker() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [nowMs, setNowMs] = useState(() => Date.now());

  // Create Modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newForm, setNewForm] = useState(EMPTY_NEW_PROJECT);
  const [savingNew, setSavingNew] = useState(false);

  // Active Ledger Modal
  const [activeId, setActiveId] = useState(null);
  const [ledgerTab, setLedgerTab] = useState('overview'); // 'overview' | 'payments' | 'updates'
  const [newReqText, setNewReqText] = useState('');
  const [payForm, setPayForm] = useState({
    title: '',
    amount: '',
    date: new Date().toISOString().slice(0, 10),
    time: '',
    method: 'bKash',
    paymentNumber: '',
    note: '',
  });
  const [updateForm, setUpdateForm] = useState({
    title: '',
    date: new Date().toISOString().slice(0, 10),
    note: '',
  });

  const loadTracker = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/tracker');
      const data = await res.json();
      if (data.success) {
        setItems(data.data || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTracker();
    const timer = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const activeProject = useMemo(
    () => items.find((p) => p._id === activeId) || null,
    [items, activeId]
  );

  // Summary Stats (BDT & USD separated or unified by primary currency)
  const summary = useMemo(() => {
    const activeCount = items.filter(
      (p) => p.status === 'In Progress' || p.status === 'Review'
    ).length;
    const completedCount = items.filter((p) => p.status === 'Completed').length;

    let totalContract = 0;
    let totalPaid = 0;
    let totalExpenses = 0;
    let totalPaymentsCount = 0;
    let totalExpensesCount = 0;
    let dueProjectsCount = 0;

    for (const p of items) {
      const budget = Number(p.totalAmount) || 0;
      const paid = getPaidAmount(p);
      const exps = Array.isArray(p.expenses) ? p.expenses : [];
      const expSum = exps.reduce((s, e) => s + (Number(e.amount) || 0), 0);

      totalContract += budget;
      totalPaid += paid;
      totalExpenses += expSum;
      totalPaymentsCount += Array.isArray(p.payments) ? p.payments.length : 0;
      totalExpensesCount += exps.length;
      if (budget - paid > 0) dueProjectsCount += 1;
    }
    const totalDue = Math.max(0, totalContract - totalPaid);
    const netProfit = totalContract - totalExpenses;
    const collectionPct =
      totalContract > 0 ? Math.min(100, Math.round((totalPaid / totalContract) * 100)) : 0;
    const marginPct =
      totalContract > 0 ? Math.round((netProfit / totalContract) * 100) : 0;

    return {
      total: items.length,
      activeCount,
      completedCount,
      totalContract,
      totalPaid,
      totalDue,
      totalExpenses,
      netProfit,
      collectionPct,
      marginPct,
      totalPaymentsCount,
      totalExpensesCount,
      dueProjectsCount,
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((p) => {
      if (statusFilter !== 'All' && p.status !== statusFilter) return false;
      if (!q) return true;
      return (
        p.projectName?.toLowerCase().includes(q) ||
        p.clientName?.toLowerCase().includes(q) ||
        p.clientContact?.toLowerCase().includes(q)
      );
    });
  }, [items, statusFilter, searchQuery]);

  const replaceItem = (updated) => {
    setItems((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      setSavingNew(true);
      const reqs = newForm.requirementsText
        .split(/\n|,/)
        .map((t) => t.trim())
        .filter(Boolean);

      const res = await fetch('/api/tracker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newForm,
          requirements: reqs,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setItems((prev) => [data.data, ...prev]);
        setShowCreateModal(false);
        setNewForm(EMPTY_NEW_PROJECT);
      } else {
        alert(data.message || 'Failed to create project');
      }
    } catch {
      alert('Failed to connect to backend');
    } finally {
      setSavingNew(false);
    }
  };

  const handleUpdateProject = async (id, patch) => {
    try {
      const res = await fetch(`/api/tracker/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (data.success) replaceItem(data.data);
    } catch {
      alert('Update failed');
    }
  };

  const handleDeleteProject = async (id) => {
    if (!confirm('Delete this project ledger permanently?')) return;
    try {
      const res = await fetch(`/api/tracker/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setItems((prev) => prev.filter((p) => p._id !== id));
        if (activeId === id) setActiveId(null);
      }
    } catch {
      alert('Delete failed');
    }
  };

  const handleToggleRequirement = (reqId) => {
    if (!activeProject) return;
    const nextReqs = (activeProject.requirements || []).map((r) =>
      r.id === reqId ? { ...r, done: !r.done } : r
    );
    handleUpdateProject(activeProject._id, { requirements: nextReqs });
  };

  const handleAddRequirement = (e) => {
    e.preventDefault();
    if (!activeProject || !newReqText.trim()) return;
    const nextReqs = [
      ...(activeProject.requirements || []),
      { id: `req-${Date.now()}`, text: newReqText.trim(), done: false },
    ];
    setNewReqText('');
    handleUpdateProject(activeProject._id, { requirements: nextReqs });
  };

  const handleRemoveRequirement = (reqId) => {
    if (!activeProject) return;
    const nextReqs = (activeProject.requirements || []).filter(
      (r) => r.id !== reqId
    );
    handleUpdateProject(activeProject._id, { requirements: nextReqs });
  };

  const handleAddPayment = async (e) => {
    e.preventDefault();
    if (!activeProject || !payForm.amount) return;
    try {
      const res = await fetch(`/api/tracker/${activeProject._id}/payments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payForm),
      });
      const data = await res.json();
      if (data.success) {
        replaceItem(data.data);
        setPayForm({
          title: '',
          amount: '',
          date: new Date().toISOString().slice(0, 10),
          time: '',
          method: 'bKash',
          paymentNumber: '',
          note: '',
        });
      } else {
        alert(data.message);
      }
    } catch {
      alert('Failed to log payment');
    }
  };

  const handleDeletePayment = async (paymentId) => {
    if (!activeProject || !confirm('Remove this payment record?')) return;
    try {
      const res = await fetch(
        `/api/tracker/${activeProject._id}/payments/${paymentId}`,
        { method: 'DELETE' }
      );
      const data = await res.json();
      if (data.success) replaceItem(data.data);
    } catch {
      alert('Failed to delete payment');
    }
  };

  const handleAddUpdate = async (e) => {
    e.preventDefault();
    if (!activeProject || !updateForm.title.trim()) return;
    try {
      const res = await fetch(`/api/tracker/${activeProject._id}/updates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateForm),
      });
      const data = await res.json();
      if (data.success) {
        replaceItem(data.data);
        setUpdateForm({
          title: '',
          date: new Date().toISOString().slice(0, 10),
          note: '',
        });
      }
    } catch {
      alert('Failed to add update');
    }
  };

  const handleDeleteUpdate = async (updateId) => {
    if (!activeProject) return;
    try {
      const res = await fetch(
        `/api/tracker/${activeProject._id}/updates/${updateId}`,
        { method: 'DELETE' }
      );
      const data = await res.json();
      if (data.success) replaceItem(data.data);
    } catch {
      alert('Failed to remove update');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Client Work &amp; Accounts Ledger
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Track active client projects, deadlines, payments, remaining dues, requirements, and delivery updates.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Client Project</span>
        </button>
      </div>

      {/* 6-Card Executive Financial, Expenses, Profit & Work Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Active Projects</span>
            <FolderKanban className="w-4 h-4 text-violet-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 tabular-nums">
            {summary.activeCount}{' '}
            <span className="text-xs font-normal text-slate-400">
              / {summary.total} total
            </span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {summary.completedCount} completed
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Total Contract Value</span>
            <Wallet className="w-4 h-4 text-slate-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 tabular-nums">
            ৳{summary.totalContract.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Across {summary.total} client ledger(s)
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Total Received ({summary.collectionPct}%)</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-emerald-700 tabular-nums">
            ৳{summary.totalPaid.toLocaleString()}
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-100 mt-2 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{ width: `${summary.collectionPct}%` }}
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Remaining Due</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-amber-700 tabular-nums">
            ৳{summary.totalDue.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {summary.dueProjectsCount} project(s) pending balance
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Total Expenses</span>
            <Receipt className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-bold text-rose-600 tabular-nums">
            -৳{summary.totalExpenses.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {summary.totalExpensesCount} expense(s) logged
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Net Profit</span>
            <TrendingUp
              className={`w-4 h-4 ${
                summary.netProfit >= 0 ? 'text-violet-600' : 'text-rose-600'
              }`}
            />
          </div>
          <div
            className={`text-2xl font-bold tabular-nums ${
              summary.netProfit >= 0 ? 'text-violet-700' : 'text-rose-700'
            }`}
          >
            ৳{summary.netProfit.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Net margin: {summary.marginPct}%
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white border border-slate-200/80 p-3.5 rounded-xl">
        <div className="flex flex-wrap items-center gap-1.5">
          {['All', ...STATUS_OPTIONS].map((st) => {
            const count =
              st === 'All'
                ? items.length
                : items.filter((p) => p.status === st).length;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                  statusFilter === st
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {st} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search project or client..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {/* Projects Ledger Table */}
      <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden">
        {loading ? (
          <div className="py-14 text-center text-xs text-slate-400">
            Loading client project ledger...
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="py-14 text-center space-y-2">
            <p className="text-sm font-medium text-slate-600">
              No client projects tracked yet
            </p>
            <p className="text-xs text-slate-400">
              Click &ldquo;New Client Project&rdquo; above to track payments, deadlines, requirements &amp; updates.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-50 border-b border-slate-200/80">
                <tr className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3">Project &amp; Client</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Start &rarr; Deadline</th>
                  <th className="px-5 py-3">Paid / Total / Due</th>
                  <th className="px-5 py-3">Tasks</th>
                  <th className="px-5 py-3 text-right">Ledger</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredItems.map((proj) => {
                  const paid = getPaidAmount(proj);
                  const total = Number(proj.totalAmount) || 0;
                  const due = Math.max(0, total - paid);
                  const pct = total > 0 ? Math.min(100, Math.round((paid / total) * 100)) : 0;
                  const reqs = proj.requirements || [];
                  const doneReqs = reqs.filter((r) => r.done).length;

                  return (
                    <tr key={proj._id} className="hover:bg-slate-50/70 transition">
                      <td className="px-5 py-3.5">
                        <div className="font-semibold text-slate-900 text-xs sm:text-sm">
                          {proj.projectName}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {proj.clientName}
                          {proj.clientContact ? ` • ${proj.clientContact}` : ''}
                        </div>
                      </td>

                      <td className="px-5 py-3.5">
                        <select
                          value={proj.status || 'In Progress'}
                          onChange={(e) =>
                            handleUpdateProject(proj._id, { status: e.target.value })
                          }
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer focus:outline-none ${
                            STATUS_STYLES[proj.status] || STATUS_STYLES['In Progress']
                          }`}
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="px-5 py-3.5 text-xs font-mono text-slate-600 whitespace-nowrap min-w-[175px]">
                        <div>Start: {proj.startDate || '—'}</div>
                        <div className="text-slate-900 font-semibold mt-0.5">
                          Due: {proj.deadline || 'Not set'}
                        </div>
                        {(() => {
                          const cd = getDeadlineCountdown(
                            proj.startDate,
                            proj.deadline,
                            proj.status,
                            nowMs
                          );
                          const badgeCls =
                            cd.state === 'completed'
                              ? 'bg-emerald-50 text-emerald-700'
                              : cd.state === 'overdue'
                              ? 'bg-rose-50 text-rose-700'
                              : cd.state === 'urgent'
                              ? 'bg-amber-50 text-amber-700'
                              : cd.state === 'active'
                              ? 'bg-violet-50 text-violet-700'
                              : 'bg-slate-100 text-slate-500';
                          return (
                            <div className="mt-1.5 space-y-1">
                              <span
                                className={`inline-block px-2 py-0.5 rounded text-[10.5px] font-semibold tabular-nums ${badgeCls}`}
                              >
                                {cd.label}
                              </span>
                              {proj.deadline && cd.state !== 'completed' && (
                                <div className="h-1 w-full rounded-full bg-slate-100 overflow-hidden">
                                  <div
                                    className={`h-full rounded-full transition-all ${
                                      cd.state === 'overdue'
                                        ? 'bg-rose-500'
                                        : cd.state === 'urgent'
                                        ? 'bg-amber-500'
                                        : 'bg-violet-500'
                                    }`}
                                    style={{ width: `${cd.pct}%` }}
                                  />
                                </div>
                              )}
                            </div>
                          );
                        })()}
                      </td>

                      <td className="px-5 py-3.5 min-w-[190px]">
                        <div className="flex items-center justify-between text-xs tabular-nums mb-1">
                          <span className="font-semibold text-emerald-700">
                            {fmtMoney(paid, proj.currency)}
                          </span>
                          <span className="text-slate-400">
                            / {fmtMoney(total, proj.currency)}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-emerald-500 transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <div className="text-[11px] font-mono text-amber-700 mt-1 tabular-nums">
                          Due: {fmtMoney(due, proj.currency)}
                        </div>
                      </td>

                      <td className="px-5 py-3.5 text-xs font-mono text-slate-600 tabular-nums">
                        {reqs.length > 0 ? `${doneReqs}/${reqs.length} done` : '—'}
                      </td>

                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => navigate(`/work-accounts/${proj._id}`)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-semibold transition cursor-pointer mr-1.5"
                        >
                          <span>Open</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(proj._id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                          title="Delete project"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* =====================================================================
          CREATE NEW CLIENT PROJECT MODAL (Portaled to document.body)
      ===================================================================== */}
      {showCreateModal &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl p-6 shadow-xl my-auto max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
              <h3 className="font-bold text-lg text-slate-900">
                Add Client Project &amp; Account
              </h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newForm.projectName}
                    onChange={(e) =>
                      setNewForm({ ...newForm, projectName: e.target.value })
                    }
                    placeholder="e.g. Custom E-Commerce Platform"
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newForm.clientName}
                    onChange={(e) =>
                      setNewForm({ ...newForm, clientName: e.target.value })
                    }
                    placeholder="e.g. Rahim Ahmed"
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={newForm.clientContact}
                    onChange={(e) =>
                      setNewForm({ ...newForm, clientContact: e.target.value })
                    }
                    placeholder="+880 1XXX-XXXXXX"
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Start Date (Taken On)
                  </label>
                  <PremiumDatePicker
                    label="Start Date (Taken On)"
                    value={newForm.startDate}
                    onChange={(val) =>
                      setNewForm({ ...newForm, startDate: val })
                    }
                    allowClear
                    className="py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Deadline
                  </label>
                  <PremiumDatePicker
                    label="Project Deadline"
                    value={newForm.deadline}
                    onChange={(val) =>
                      setNewForm({ ...newForm, deadline: val })
                    }
                    allowClear
                    className="py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Currency
                  </label>
                  <select
                    value={newForm.currency}
                    onChange={(e) =>
                      setNewForm({ ...newForm, currency: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-500"
                  >
                    <option value="BDT">BDT (৳)</option>
                    <option value="USD">USD ($)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Total Budget *
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={newForm.totalAmount}
                    onChange={(e) =>
                      setNewForm({ ...newForm, totalAmount: e.target.value })
                    }
                    placeholder="50000"
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Advance Paid
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={newForm.initialPayment}
                    onChange={(e) =>
                      setNewForm({ ...newForm, initialPayment: e.target.value })
                    }
                    placeholder="20000"
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Method
                  </label>
                  <input
                    type="text"
                    value={newForm.paymentMethod}
                    onChange={(e) =>
                      setNewForm({ ...newForm, paymentMethod: e.target.value })
                    }
                    placeholder="bKash / Bank"
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Client Requirements (comma or line separated)
                </label>
                <textarea
                  rows="3"
                  value={newForm.requirementsText}
                  onChange={(e) =>
                    setNewForm({ ...newForm, requirementsText: e.target.value })
                  }
                  placeholder="One-page checkout, Steadfast courier API, Admin dashboard, Facebook CAPI"
                  className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingNew}
                  className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold disabled:opacity-50 cursor-pointer"
                >
                  {savingNew ? 'Creating...' : 'Create Project Ledger'}
                </button>
              </div>
            </form>
          </div>
        </div>,
          document.body
        )}

      {/* =====================================================================
          INTERACTIVE PROJECT LEDGER MODAL (Portaled to document.body)
      ===================================================================== */}
      {activeProject &&
        createPortal(
          <div
            onClick={() => setActiveId(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-slate-950/55 backdrop-blur-sm"
          >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-2xl w-full max-w-[1480px] h-[92vh] flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4 shrink-0">
              <div>
                <h3 className="font-bold text-lg text-slate-900">
                  {activeProject.projectName}
                </h3>
                <p className="text-xs text-slate-500">
                  {activeProject.clientName}
                  {activeProject.clientContact ? ` • ${activeProject.clientContact}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="px-6 pt-3 border-b border-slate-100 flex items-center gap-4 shrink-0">
              {[
                { id: 'overview', label: 'Overview & Requirements' },
                { id: 'payments', label: 'Payments & Accounts' },
                { id: 'updates', label: 'Work Updates Log' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLedgerTab(t.id)}
                  className={`pb-3 text-xs font-semibold border-b-2 transition cursor-pointer ${
                    ledgerTab === t.id
                      ? 'border-violet-600 text-violet-700'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Modal Body (Full-Width 2-Column Layout) */}
            <div className="p-6 overflow-y-auto flex-1">
              {ledgerTab === 'overview' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left Column: Status, Dates & Budget */}
                  <div className="lg:col-span-5 space-y-4 p-5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Project Schedule &amp; Status
                    </h4>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Status
                      </label>
                      <select
                        value={activeProject.status}
                        onChange={(e) =>
                          handleUpdateProject(activeProject._id, {
                            status: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800"
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Start Date
                        </label>
                        <PremiumDatePicker
                          label="Start Date"
                          value={activeProject.startDate || ''}
                          onChange={(val) =>
                            handleUpdateProject(activeProject._id, {
                              startDate: val,
                            })
                          }
                          allowClear
                          className="bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Deadline
                        </label>
                        <PremiumDatePicker
                          label="Deadline"
                          value={activeProject.deadline || ''}
                          onChange={(val) =>
                            handleUpdateProject(activeProject._id, {
                              deadline: val,
                            })
                          }
                          allowClear
                          className="bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Contract Budget ({activeProject.currency || 'BDT'})
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={activeProject.totalAmount ?? 0}
                        onChange={(e) =>
                          handleUpdateProject(activeProject._id, {
                            totalAmount: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-900"
                      />
                    </div>

                    {/* Live Deadline Countdown Card */}
                    {(() => {
                      const cd = getDeadlineCountdown(
                        activeProject.startDate,
                        activeProject.deadline,
                        activeProject.status,
                        nowMs
                      );
                      return (
                        <div className="p-4 rounded-xl bg-white border border-slate-200/80 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                              Timeline Countdown
                            </span>
                            <span
                              className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                                cd.state === 'completed'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : cd.state === 'overdue'
                                  ? 'bg-rose-50 text-rose-700'
                                  : cd.state === 'urgent'
                                  ? 'bg-amber-50 text-amber-700'
                                  : cd.state === 'active'
                                  ? 'bg-violet-50 text-violet-700'
                                  : 'bg-slate-100 text-slate-500'
                              }`}
                            >
                              {cd.state === 'active'
                                ? `${cd.pct}% elapsed`
                                : cd.label}
                            </span>
                          </div>

                          {cd.state === 'active' || cd.state === 'urgent' ? (
                            <>
                              <div className="grid grid-cols-4 gap-2 text-center">
                                {[
                                  ['Days', cd.days],
                                  ['Hours', cd.hours],
                                  ['Mins', cd.mins],
                                  ['Secs', cd.secs],
                                ].map(([lbl, val]) => (
                                  <div
                                    key={lbl}
                                    className="p-2 rounded-lg bg-slate-50 border border-slate-200/70"
                                  >
                                    <div className="text-base font-bold text-slate-900 tabular-nums">
                                      {String(val).padStart(2, '0')}
                                    </div>
                                    <div className="text-[10px] font-mono uppercase text-slate-400">
                                      {lbl}
                                    </div>
                                  </div>
                                ))}
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                                <div
                                  className={`h-full rounded-full transition-all ${
                                    cd.state === 'urgent' ? 'bg-amber-500' : 'bg-violet-600'
                                  }`}
                                  style={{ width: `${cd.pct}%` }}
                                />
                              </div>
                            </>
                          ) : (
                            <p className="text-xs text-slate-500">
                              {cd.state === 'unset'
                                ? 'Set a Deadline date above to start the live countdown.'
                                : cd.state === 'completed'
                                ? 'Project has been delivered and marked Completed.'
                                : `${cd.label} past deadline (${activeProject.deadline}).`}
                            </p>
                          )}
                        </div>
                      );
                    })()}
                  </div>

                  {/* Right Column: Requirements Checklist */}
                  <div className="lg:col-span-7">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                      Client Requirements Checklist
                    </h4>

                    <form onSubmit={handleAddRequirement} className="flex gap-2 mb-3">
                      <input
                        type="text"
                        value={newReqText}
                        onChange={(e) => setNewReqText(e.target.value)}
                        placeholder="Add new requirement..."
                        className="flex-1 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-violet-600 text-white text-xs font-semibold hover:bg-violet-700 cursor-pointer"
                      >
                        Add
                      </button>
                    </form>

                    <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                      {(activeProject.requirements || []).length === 0 ? (
                        <p className="text-xs text-slate-400 py-3">
                          No requirements added yet.
                        </p>
                      ) : (
                        activeProject.requirements.map((req) => (
                          <div
                            key={req.id}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200/70"
                          >
                            <button
                              type="button"
                              onClick={() => handleToggleRequirement(req.id)}
                              className="flex items-center gap-2.5 text-left flex-1 cursor-pointer"
                            >
                              {req.done ? (
                                <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                              ) : (
                                <Square className="w-4 h-4 text-slate-400 shrink-0" />
                              )}
                              <span
                                className={`text-xs sm:text-sm ${
                                  req.done
                                    ? 'line-through text-slate-400'
                                    : 'text-slate-800'
                                }`}
                              >
                                {req.text}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveRequirement(req.id)}
                              className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}

              {ledgerTab === 'payments' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left Column: Summary + Record Payment Form */}
                  <div className="lg:col-span-5 space-y-4">
                    {(() => {
                      const paid = getPaidAmount(activeProject);
                      const total = Number(activeProject.totalAmount) || 0;
                      const due = Math.max(0, total - paid);
                      return (
                        <div className="grid grid-cols-3 gap-2.5">
                          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                            <div className="text-[10.5px] text-slate-500">Contract</div>
                            <div className="text-base font-bold text-slate-900 tabular-nums mt-0.5">
                              {fmtMoney(total, activeProject.currency)}
                            </div>
                          </div>
                          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200/70">
                            <div className="text-[10.5px] text-emerald-700">Paid</div>
                            <div className="text-base font-bold text-emerald-700 tabular-nums mt-0.5">
                              {fmtMoney(paid, activeProject.currency)}
                            </div>
                          </div>
                          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200/70">
                            <div className="text-[10.5px] text-amber-700">Due</div>
                            <div className="text-base font-bold text-amber-700 tabular-nums mt-0.5">
                              {fmtMoney(due, activeProject.currency)}
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    <form
                      onSubmit={handleAddPayment}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3"
                    >
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Record New Payment
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Payment Title *
                          </label>
                          <input
                            type="text"
                            required
                            value={payForm.title}
                            onChange={(e) =>
                              setPayForm({ ...payForm, title: e.target.value })
                            }
                            placeholder="e.g. 2nd Installment"
                            className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Amount *
                          </label>
                          <input
                            type="number"
                            min="1"
                            required
                            value={payForm.amount}
                            onChange={(e) =>
                              setPayForm({ ...payForm, amount: e.target.value })
                            }
                            placeholder="5000"
                            className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Date
                          </label>
                          <PremiumDatePicker
                            label="Payment Date"
                            value={payForm.date}
                            onChange={(val) =>
                              setPayForm({ ...payForm, date: val })
                            }
                            className="bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Time (Optional)
                          </label>
                          <input
                            type="time"
                            value={payForm.time}
                            onChange={(e) =>
                              setPayForm({ ...payForm, time: e.target.value })
                            }
                            className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Method
                          </label>
                          <input
                            type="text"
                            list="payment-methods-list"
                            value={payForm.method}
                            onChange={(e) =>
                              setPayForm({ ...payForm, method: e.target.value })
                            }
                            placeholder="bKash / Nagad"
                            className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
                          />
                          <datalist id="payment-methods-list">
                            <option value="bKash" />
                            <option value="Nagad" />
                            <option value="Rocket" />
                            <option value="Bank Transfer" />
                            <option value="Cash" />
                            <option value="Stripe" />
                          </datalist>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Payment Number
                          </label>
                          <input
                            type="text"
                            value={payForm.paymentNumber}
                            onChange={(e) =>
                              setPayForm({ ...payForm, paymentNumber: e.target.value })
                            }
                            placeholder="017XXXXXXXX"
                            className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Note (Optional)
                        </label>
                        <input
                          type="text"
                          value={payForm.note}
                          onChange={(e) =>
                            setPayForm({ ...payForm, note: e.target.value })
                          }
                          placeholder="Transaction ID or remarks..."
                          className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        + Record Payment
                      </button>
                    </form>
                  </div>

                  {/* Right Column: Payment History */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Payment History ({(activeProject.payments || []).length})
                      </h4>
                    </div>

                    <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-xl overflow-hidden max-h-[500px] overflow-y-auto">
                      {(activeProject.payments || []).length === 0 ? (
                        <p className="p-8 text-center text-xs text-slate-400">
                          No payments recorded yet.
                        </p>
                      ) : (
                        [...activeProject.payments].reverse().map((p) => (
                          <div
                            key={p.id}
                            className="px-4 py-3.5 flex items-center justify-between gap-4 bg-white hover:bg-slate-50/60 transition"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-emerald-700 tabular-nums">
                                  +{fmtMoney(p.amount, activeProject.currency)}
                                </span>
                                {p.title && (
                                  <span className="text-xs font-semibold text-slate-900">
                                    • {p.title}
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-1 flex flex-wrap items-center gap-1.5">
                                <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                                  {p.method}
                                </span>
                                {p.paymentNumber && (
                                  <span className="font-mono text-slate-600">
                                    From: {p.paymentNumber}
                                  </span>
                                )}
                                {p.note ? <span>• {p.note}</span> : null}
                              </div>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <div className="text-right font-mono text-[11px] text-slate-500">
                                <div>{p.date}</div>
                                {p.time && <div className="text-slate-400">{p.time}</div>}
                              </div>
                              <button
                                type="button"
                                onClick={() => handleDeletePayment(p.id)}
                                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md cursor-pointer"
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
              )}

              {ledgerTab === 'updates' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left Column: Add Work Update Form */}
                  <form
                    onSubmit={handleAddUpdate}
                    className="lg:col-span-5 p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3"
                  >
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Log New Work Update
                    </h4>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Update Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={updateForm.title}
                        onChange={(e) =>
                          setUpdateForm({ ...updateForm, title: e.target.value })
                        }
                        placeholder="e.g. Delivered Checkout & Courier API"
                        className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Date
                      </label>
                      <PremiumDatePicker
                        label="Work Update Date"
                        value={updateForm.date}
                        onChange={(val) =>
                          setUpdateForm({ ...updateForm, date: val })
                        }
                        className="bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Details / Note
                      </label>
                      <textarea
                        rows="3"
                        value={updateForm.note}
                        onChange={(e) =>
                          setUpdateForm({ ...updateForm, note: e.target.value })
                        }
                        placeholder="Details of what was delivered or reviewed..."
                        className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      Log Update
                    </button>
                  </form>

                  {/* Right Column: Updates Timeline */}
                  <div className="lg:col-span-7 space-y-3 max-h-[500px] overflow-y-auto pr-1">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Delivery &amp; Update Timeline ({(activeProject.updates || []).length})
                    </h4>
                    {[...(activeProject.updates || [])].reverse().map((u) => (
                      <div
                        key={u.id}
                        className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex items-start justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-violet-600" />
                            <span className="font-mono text-[11px] text-violet-700 font-semibold">
                              {u.date}
                            </span>
                          </div>
                          <h5 className="text-sm font-semibold text-slate-900 mt-1">
                            {u.title}
                          </h5>
                          {u.note && (
                            <p className="text-xs text-slate-600 mt-1">{u.note}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteUpdate(u.id)}
                          className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>,
          document.body
        )}
    </div>
  );
}
