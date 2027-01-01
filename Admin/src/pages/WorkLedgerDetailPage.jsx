import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useParams, useNavigate } from 'react-router-dom';
import { generateInvoicePdf } from '../utils/invoicePdf';
import {
  ArrowLeft,
  Calendar,
  CheckSquare,
  Square,
  Trash2,
  Wallet,
  Clock,
  CheckCircle2,
  FileText,
  Download,
  X,
  Pencil,
  Globe,
  Server,
  Eye,
  EyeOff,
  Copy,
  Check,
  ExternalLink,
  Landmark,
  Receipt,
  TrendingUp,
} from 'lucide-react';
import PremiumDatePicker from '../components/PremiumDatePicker';

const PAYMENT_METHODS = ['bKash', 'Nagad', 'Cash', 'Bank Payment'];

function PaymentMethodLogo({ method, className = 'h-4' }) {
  const m = (method || '').toLowerCase();
  if (m === 'bkash') {
    return (
      <img
        src="/logos/bkash.svg"
        alt="bKash"
        className={`${className} w-auto object-contain shrink-0`}
      />
    );
  }
  if (m === 'nagad') {
    return (
      <img
        src="/logos/nagad.svg"
        alt="Nagad"
        className={`${className} w-auto object-contain shrink-0`}
      />
    );
  }
  if (m === 'cash') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-4 h-4 shrink-0 text-emerald-700"
        aria-label="Taka Cash"
      >
        <circle cx="12" cy="12" r="10" fill="#ecfdf5" stroke="currentColor" strokeWidth="1.75" />
        <text
          x="12"
          y="16.2"
          textAnchor="middle"
          fontSize="13"
          fontWeight="800"
          fill="currentColor"
          fontFamily="sans-serif"
        >
          ৳
        </text>
      </svg>
    );
  }
  if (m.includes('bank')) {
    return <Landmark className="w-3.5 h-3.5 text-sky-700 shrink-0" />;
  }
  return <Wallet className="w-3.5 h-3.5 text-slate-500 shrink-0" />;
}

function PaymentMethodBadge({ method }) {
  const label = method || 'Unspecified';
  const m = label.toLowerCase();
  const style =
    m === 'bkash'
      ? 'bg-pink-50/80 text-pink-800 border-pink-200/80'
      : m === 'nagad'
      ? 'bg-orange-50/80 text-orange-800 border-orange-200/80'
      : m === 'cash'
      ? 'bg-emerald-50/80 text-emerald-800 border-emerald-200/80'
      : m.includes('bank')
      ? 'bg-sky-50/80 text-sky-800 border-sky-200/80'
      : 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[11px] font-semibold whitespace-nowrap ${style}`}
    >
      <PaymentMethodLogo method={label} className="h-3.5" />
      <span>{label}</span>
    </span>
  );
}

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Review', 'Completed', 'On Hold'];

const STATUS_STYLES = {
  Pending: 'bg-slate-100 text-slate-700 border-slate-200',
  'In Progress': 'bg-violet-50 text-violet-700 border-violet-200',
  Review: 'bg-amber-50 text-amber-700 border-amber-200',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'On Hold': 'bg-rose-50 text-rose-700 border-rose-200',
};

const CURRENCY_SYMBOLS = { BDT: '৳', USD: '$' };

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
    return { state: 'unset', label: 'No deadline set', pct: 0, days: 0, hours: 0, mins: 0, secs: 0 };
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

export default function WorkLedgerDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'payments' | 'updates'
  const [showInvoice, setShowInvoice] = useState(false);
  const [invoiceNote, setInvoiceNote] = useState(
    'Thank you for your business! Please settle any remaining balance via bKash, Nagad, or Bank Transfer.'
  );
  const [nowMs, setNowMs] = useState(() => Date.now());

  const [newReqText, setNewReqText] = useState('');
  const [budgetForm, setBudgetForm] = useState({
    amount: '',
    reason: '',
    date: new Date().toISOString().slice(0, 10),
  });
  const [editingPaymentId, setEditingPaymentId] = useState(null);
  const [editPayForm, setEditPayForm] = useState({});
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
  const [expenseForm, setExpenseForm] = useState({
    title: '',
    amount: '',
    date: new Date().toISOString().slice(0, 10),
    category: 'Domain',
    note: '',
  });
  const [hostingForm, setHostingForm] = useState({
    managedBy: 'agency', // 'agency' | 'client'
    domainName: '',
    registrar: '',
    hostingProvider: '',
    accountOwner: '',
    accountEmail: '',
    expiryDate: '',
    cpanelUrl: '',
    cpanelUsername: '',
    cpanelPassword: '',
    notes: '',
  });
  const [showCpanelPass, setShowCpanelPass] = useState(false);
  const [hostingSaved, setHostingSaved] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  useEffect(() => {
    async function loadOne() {
      try {
        setLoading(true);
        const res = await fetch('/api/tracker');
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          const found = data.data.find((p) => p._id === id) || null;
          setProject(found);
          if (found?.hostingDetails) {
            setHostingForm((prev) => ({ ...prev, ...found.hostingDetails }));
          }
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadOne();
    const timer = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [id]);

  const handleUpdate = async (patch) => {
    if (!project) return;
    try {
      const res = await fetch(`/api/tracker/${project._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (data.success) setProject(data.data);
    } catch {
      alert('Failed to update project');
    }
  };

  const handleDeleteProject = async () => {
    if (!project || !confirm('Delete this project ledger permanently?')) return;
    try {
      const res = await fetch(`/api/tracker/${project._id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) navigate('/work-accounts');
    } catch {
      alert('Delete failed');
    }
  };

  const handleToggleRequirement = (reqId) => {
    const nextReqs = (project.requirements || []).map((r) =>
      r.id === reqId ? { ...r, done: !r.done } : r
    );
    handleUpdate({ requirements: nextReqs });
  };

  const handleAddRequirement = (e) => {
    e.preventDefault();
    if (!newReqText.trim()) return;
    const nextReqs = [
      ...(project.requirements || []),
      { id: `req-${Date.now()}`, text: newReqText.trim(), done: false },
    ];
    setNewReqText('');
    handleUpdate({ requirements: nextReqs });
  };

  const handleRemoveRequirement = (reqId) => {
    const nextReqs = (project.requirements || []).filter((r) => r.id !== reqId);
    handleUpdate({ requirements: nextReqs });
  };

  const handleAddPayment = async (e) => {
    e.preventDefault();
    if (!payForm.amount) return;
    try {
      const res = await fetch(`/api/tracker/${project._id}/payments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payForm),
      });
      const data = await res.json();
      if (data.success) {
        setProject(data.data);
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
      alert('Failed to record payment');
    }
  };

  const handleDeletePayment = async (paymentId) => {
    if (!confirm('Remove this payment record?')) return;
    try {
      const res = await fetch(`/api/tracker/${project._id}/payments/${paymentId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) setProject(data.data);
    } catch {
      alert('Delete failed');
    }
  };

  const startEditPayment = (p) => {
    setEditingPaymentId(p.id);
    setEditPayForm({
      title: p.title || '',
      amount: p.amount ?? '',
      date: p.date || '',
      time: p.time || '',
      method: p.method || 'bKash',
      paymentNumber: p.paymentNumber || '',
      note: p.note || '',
    });
  };

  const handleSavePaymentEdit = async (e) => {
    e.preventDefault();
    if (!editingPaymentId) return;
    try {
      const res = await fetch(
        `/api/tracker/${project._id}/payments/${editingPaymentId}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editPayForm),
        }
      );
      const data = await res.json();
      if (data.success) {
        setProject(data.data);
        setEditingPaymentId(null);
      } else {
        alert(data.message);
      }
    } catch {
      alert('Failed to update payment');
    }
  };

  const handleAddUpdate = async (e) => {
    e.preventDefault();
    if (!updateForm.title.trim()) return;
    try {
      const res = await fetch(`/api/tracker/${project._id}/updates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateForm),
      });
      const data = await res.json();
      if (data.success) {
        setProject(data.data);
        setUpdateForm({
          title: '',
          date: new Date().toISOString().slice(0, 10),
          note: '',
        });
      }
    } catch {
      alert('Failed to log update');
    }
  };

  const handleDeleteUpdate = async (updateId) => {
    try {
      const res = await fetch(`/api/tracker/${project._id}/updates/${updateId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) setProject(data.data);
    } catch {
      alert('Delete failed');
    }
  };

  const handleAddBudgetAddition = async (e) => {
    e.preventDefault();
    if (!budgetForm.amount || !budgetForm.reason.trim()) return;
    try {
      const res = await fetch(`/api/tracker/${project._id}/budget`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(budgetForm),
      });
      const data = await res.json();
      if (data.success) {
        setProject(data.data);
        setBudgetForm({
          amount: '',
          reason: '',
          date: new Date().toISOString().slice(0, 10),
        });
      } else {
        alert(data.message);
      }
    } catch {
      alert('Failed to add extra budget');
    }
  };

  const handleDeleteBudgetAddition = async (additionId) => {
    if (!confirm('Remove this additional budget entry?')) return;
    try {
      const res = await fetch(`/api/tracker/${project._id}/budget/${additionId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) setProject(data.data);
    } catch {
      alert('Delete failed');
    }
  };

  const handleCopyValue = (key, val) => {
    if (!val) return;
    navigator.clipboard.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  const handleSaveHosting = async (e) => {
    e.preventDefault();
    await handleUpdate({ hostingDetails: hostingForm });
    setHostingSaved(true);
    setTimeout(() => setHostingSaved(false), 2200);
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!expenseForm.title.trim() || !expenseForm.amount) return;
    try {
      const res = await fetch(`/api/tracker/${project._id}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expenseForm),
      });
      const data = await res.json();
      if (data.success) {
        setProject(data.data);
        setExpenseForm({
          title: '',
          amount: '',
          date: new Date().toISOString().slice(0, 10),
          category: 'Domain',
          note: '',
        });
      } else {
        alert(data.message);
      }
    } catch {
      alert('Failed to record expense');
    }
  };

  const handleDeleteExpense = async (expenseId) => {
    if (!confirm('Remove this expense entry?')) return;
    try {
      const res = await fetch(`/api/tracker/${project._id}/expenses/${expenseId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) setProject(data.data);
    } catch {
      alert('Delete failed');
    }
  };

  const handleDownloadPdf = async () => {
    if (!project || downloadingPdf) return;
    try {
      setDownloadingPdf(true);
      await generateInvoicePdf({
        project,
        initialBudget,
        addedBudget,
        total,
        paid,
        due,
        paidPct,
        invoiceNote,
      });
    } catch (err) {
      console.error('PDF generation failed:', err);
      alert('Failed to generate PDF');
    } finally {
      setDownloadingPdf(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-sm text-slate-400">
        Loading project ledger...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="py-20 text-center space-y-3">
        <p className="text-base font-semibold text-slate-700">Project not found</p>
        <button
          type="button"
          onClick={() => navigate('/work-accounts')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 text-white text-xs font-semibold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Work &amp; Accounts</span>
        </button>
      </div>
    );
  }

  const paid = getPaidAmount(project);
  const total = Number(project.totalAmount) || 0;
  const budgetAdditions = Array.isArray(project.budgetAdditions) ? project.budgetAdditions : [];
  const addedBudget = budgetAdditions.reduce((s, b) => s + (Number(b.amount) || 0), 0);
  const initialBudget = Math.max(0, total - addedBudget);
  const due = Math.max(0, total - paid);
  const expenses = Array.isArray(project.expenses) ? project.expenses : [];
  const totalExpenses = expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const netProfit = total - totalExpenses;
  const paidPct = total > 0 ? Math.min(100, Math.round((paid / total) * 100)) : 0;
  const cd = getDeadlineCountdown(project.startDate, project.deadline, project.status, nowMs);

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => navigate('/work-accounts')}
            className="mt-0.5 p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition cursor-pointer"
            title="Back to Work & Accounts"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {project.projectName}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Client: <span className="font-medium text-slate-700">{project.clientName}</span>
              {project.clientContact ? ` • ${project.clientContact}` : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setShowInvoice(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Generate Invoice</span>
          </button>

          <select
            value={project.status || 'In Progress'}
            onChange={(e) => handleUpdate({ status: e.target.value })}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer focus:outline-none ${
              STATUS_STYLES[project.status] || STATUS_STYLES['In Progress']
            }`}
          >
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleDeleteProject}
            className="p-2 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200 transition cursor-pointer"
            title="Delete Project"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 6-Card Executive Financial, Expenses, Profit & Countdown Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Contract Budget</span>
            <Wallet className="w-4 h-4 text-slate-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 tabular-nums">
            {fmtMoney(total, project.currency)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {addedBudget > 0 ? (
              <span>
                Initial: {fmtMoney(initialBudget, project.currency)} + Extra:{' '}
                <span className="text-violet-600 font-semibold">
                  {fmtMoney(addedBudget, project.currency)}
                </span>
              </span>
            ) : (
              <>Started: {project.startDate || '—'}</>
            )}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Total Paid ({paidPct}%)</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-emerald-700 tabular-nums">
            {fmtMoney(paid, project.currency)}
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-100 mt-2 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{ width: `${paidPct}%` }}
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Remaining Due</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-amber-700 tabular-nums">
            {fmtMoney(due, project.currency)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {(project.payments || []).length} payment(s) logged
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Deadline Countdown</span>
            <Calendar className="w-4 h-4 text-violet-600" />
          </div>
          <div
            className={`text-lg font-bold tabular-nums font-mono ${
              cd.state === 'completed'
                ? 'text-emerald-700'
                : cd.state === 'overdue'
                ? 'text-rose-600'
                : cd.state === 'urgent'
                ? 'text-amber-600'
                : 'text-violet-700'
            }`}
          >
            {cd.label}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Deadline: {project.deadline || 'Not set'}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Total Expenses</span>
            <Receipt className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-bold text-rose-600 tabular-nums">
            -{fmtMoney(totalExpenses, project.currency)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {expenses.length} expense(s) logged
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Net Profit</span>
            <TrendingUp
              className={`w-4 h-4 ${
                netProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'
              }`}
            />
          </div>
          <div
            className={`text-2xl font-bold tabular-nums ${
              netProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {fmtMoney(netProfit, project.currency)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Margin: {total > 0 ? Math.round((netProfit / total) * 100) : 0}%
          </div>
        </div>
      </div>

      {/* Page Section Tabs */}
      <div className="border-b border-slate-200 flex items-center gap-6">
        {[
          { id: 'overview', label: 'Overview & Requirements' },
          { id: 'payments', label: `Payments & Accounts (${(project.payments || []).length})` },
          { id: 'updates', label: `Work Updates Log (${(project.updates || []).length})` },
          { id: 'hosting', label: 'Domain & Hosting' },
          { id: 'expenses', label: `Expenses & Profit (${expenses.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition cursor-pointer ${
              activeTab === t.id
                ? 'border-violet-600 text-violet-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Full-Width 2-Column Tab Workspaces */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Schedule, Budget & Live Countdown Blocks */}
          <div className="lg:col-span-5 space-y-4 p-5 rounded-xl bg-white border border-slate-200/80">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Schedule, Budget &amp; Countdown
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Start Date
                </label>
                <PremiumDatePicker
                  label="Project Start Date"
                  value={project.startDate || ''}
                  onChange={(val) => handleUpdate({ startDate: val })}
                  allowClear
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Deadline
                </label>
                <PremiumDatePicker
                  label="Project Deadline"
                  value={project.deadline || ''}
                  onChange={(val) => handleUpdate({ deadline: val })}
                  allowClear
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Contract Budget ({project.currency || 'BDT'})
              </label>
              <input
                type="number"
                min="0"
                value={project.totalAmount ?? 0}
                onChange={(e) => handleUpdate({ totalAmount: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900"
              />
            </div>

            {(cd.state === 'active' || cd.state === 'urgent') && (
              <div className="pt-2 space-y-2.5">
                <div className="grid grid-cols-4 gap-2 text-center">
                  {[
                    ['Days', cd.days],
                    ['Hours', cd.hours],
                    ['Mins', cd.mins],
                    ['Secs', cd.secs],
                  ].map(([lbl, val]) => (
                    <div
                      key={lbl}
                      className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70"
                    >
                      <div className="text-lg font-bold text-slate-900 tabular-nums">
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
              </div>
            )}

            {/* Additional Budget Revisions */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <h5 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Additional Budget Revisions
                </h5>
                {addedBudget > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-violet-50 text-violet-700 border border-violet-200">
                    +{fmtMoney(addedBudget, project.currency)}
                  </span>
                )}
              </div>

              <form onSubmit={handleAddBudgetAddition} className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Extra Amount ({project.currency || 'BDT'}) *
                    </label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={budgetForm.amount}
                      onChange={(e) => setBudgetForm({ ...budgetForm, amount: e.target.value })}
                      placeholder="e.g. 3000"
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Date *
                    </label>
                    <PremiumDatePicker
                      label="Budget Revision Date"
                      value={budgetForm.date}
                      onChange={(val) => setBudgetForm({ ...budgetForm, date: val })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Reason / Details *
                  </label>
                  <input
                    type="text"
                    required
                    value={budgetForm.reason}
                    onChange={(e) => setBudgetForm({ ...budgetForm, reason: e.target.value })}
                    placeholder="Why was this extra budget added?"
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition cursor-pointer"
                >
                  Add Extra Budget
                </button>
              </form>

              {budgetAdditions.length > 0 && (
                <div className="space-y-2 pt-1">
                  {[...budgetAdditions].reverse().map((b) => (
                    <div
                      key={b.id}
                      className="px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-200/80 flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-violet-700 tabular-nums">
                            +{fmtMoney(b.amount, project.currency)}
                          </span>
                          <span className="text-[11px] font-mono text-slate-400">
                            {b.date}
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 mt-0.5 break-words">{b.reason}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteBudgetAddition(b.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 rounded cursor-pointer shrink-0"
                        title="Remove budget addition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Requirements Checklist */}
          <div className="lg:col-span-7 p-5 rounded-xl bg-white border border-slate-200/80">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Client Requirements Checklist
            </h4>

            <form onSubmit={handleAddRequirement} className="flex gap-2 mb-4">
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

            <div className="space-y-2">
              {(project.requirements || []).length === 0 ? (
                <p className="text-xs text-slate-400 py-4 text-center">
                  No requirements added yet.
                </p>
              ) : (
                project.requirements.map((req) => (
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
                          req.done ? 'line-through text-slate-400' : 'text-slate-800'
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

      {activeTab === 'payments' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Record New Payment */}
          <form
            onSubmit={handleAddPayment}
            className="lg:col-span-5 p-5 rounded-xl bg-white border border-slate-200/80 space-y-3"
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
                  onChange={(e) => setPayForm({ ...payForm, title: e.target.value })}
                  placeholder="e.g. 2nd Installment"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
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
                  onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })}
                  placeholder="5000"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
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
                  onChange={(val) => setPayForm({ ...payForm, date: val })}
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Time (Optional)
                </label>
                <input
                  type="time"
                  value={payForm.time}
                  onChange={(e) => setPayForm({ ...payForm, time: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1.5">
                Method *
              </label>
              <div className="grid grid-cols-2 gap-2">
                {PAYMENT_METHODS.map((m) => {
                  const active = payForm.method === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPayForm({ ...payForm, method: m })}
                      className={`px-3 py-2 rounded-lg border text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
                        active
                          ? 'bg-violet-50 border-violet-500 text-violet-900 ring-1 ring-violet-500/30'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white'
                      }`}
                    >
                      <PaymentMethodLogo method={m} className="h-4" />
                      <span>{m}</span>
                    </button>
                  );
                })}
              </div>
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
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Note (Optional)
              </label>
              <input
                type="text"
                value={payForm.note}
                onChange={(e) => setPayForm({ ...payForm, note: e.target.value })}
                placeholder="Transaction ID or remarks..."
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold cursor-pointer"
            >
              + Record Payment
            </button>
          </form>

          {/* Right Column: Payment History */}
          <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-100">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Payment History ({(project.payments || []).length})
              </h4>
            </div>
            <div className="divide-y divide-slate-100">
              {(project.payments || []).length === 0 ? (
                <p className="p-8 text-center text-xs text-slate-400">
                  No payments recorded yet.
                </p>
              ) : (
                [...project.payments].reverse().map((p) =>
                  editingPaymentId === p.id ? (
                    <form
                      key={p.id}
                      onSubmit={handleSavePaymentEdit}
                      className="p-4 bg-violet-50/40 space-y-2.5"
                    >
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <input
                          type="text"
                          value={editPayForm.title}
                          onChange={(e) =>
                            setEditPayForm({ ...editPayForm, title: e.target.value })
                          }
                          placeholder="Title"
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                        />
                        <input
                          type="number"
                          min="1"
                          required
                          value={editPayForm.amount}
                          onChange={(e) =>
                            setEditPayForm({ ...editPayForm, amount: e.target.value })
                          }
                          placeholder="Amount"
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                        />
                        <div className="flex flex-wrap gap-1.5 sm:col-span-2">
                          {PAYMENT_METHODS.map((m) => {
                            const active = editPayForm.method === m;
                            return (
                              <button
                                key={m}
                                type="button"
                                onClick={() =>
                                  setEditPayForm({ ...editPayForm, method: m })
                                }
                                className={`px-2 py-1 rounded-md border text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                                  active
                                    ? 'bg-violet-600 border-violet-600 text-white'
                                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                <PaymentMethodLogo method={m} className="h-3.5" />
                                <span>{m}</span>
                              </button>
                            );
                          })}
                        </div>
                        <input
                          type="text"
                          value={editPayForm.paymentNumber}
                          onChange={(e) =>
                            setEditPayForm({
                              ...editPayForm,
                              paymentNumber: e.target.value,
                            })
                          }
                          placeholder="Payment Number"
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                        />
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <PremiumDatePicker
                          label="Edit Payment Date"
                          value={editPayForm.date}
                          onChange={(val) =>
                            setEditPayForm({ ...editPayForm, date: val })
                          }
                          className="bg-white py-1.5"
                        />
                        <input
                          type="time"
                          value={editPayForm.time}
                          onChange={(e) =>
                            setEditPayForm({ ...editPayForm, time: e.target.value })
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                        />
                        <input
                          type="text"
                          value={editPayForm.note}
                          onChange={(e) =>
                            setEditPayForm({ ...editPayForm, note: e.target.value })
                          }
                          placeholder="Note / Txn ID"
                          className="sm:col-span-2 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                        />
                      </div>
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingPaymentId(null)}
                          className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-3.5 py-1.5 rounded-lg bg-violet-600 text-white text-xs font-semibold hover:bg-violet-700 cursor-pointer"
                        >
                          Save Changes
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div
                      key={p.id}
                      className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/60 transition"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-emerald-700 tabular-nums">
                            +{fmtMoney(p.amount, project.currency)}
                          </span>
                          {p.title && (
                            <span className="text-xs font-semibold text-slate-900">
                              • {p.title}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-1 flex flex-wrap items-center gap-1.5">
                          <PaymentMethodBadge method={p.method} />
                          {p.paymentNumber && (
                            <span className="font-mono text-slate-600">
                              From: {p.paymentNumber}
                            </span>
                          )}
                          {p.note ? <span>• {p.note}</span> : null}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="text-right font-mono text-[11px] text-slate-500 mr-1">
                          <div>{p.date}</div>
                          {p.time && <div className="text-slate-400">{p.time}</div>}
                        </div>
                        <button
                          type="button"
                          onClick={() => startEditPayment(p)}
                          className="p-1.5 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-md cursor-pointer"
                          title="Edit payment"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePayment(p.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md cursor-pointer"
                          title="Delete payment"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )
                )
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'updates' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Log Work Update */}
          <form
            onSubmit={handleAddUpdate}
            className="lg:col-span-5 p-5 rounded-xl bg-white border border-slate-200/80 space-y-3"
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
                onChange={(e) => setUpdateForm({ ...updateForm, title: e.target.value })}
                placeholder="e.g. Delivered Checkout & Courier API"
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Date
              </label>
              <PremiumDatePicker
                label="Work Update Date"
                value={updateForm.date}
                onChange={(val) => setUpdateForm({ ...updateForm, date: val })}
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Details / Note
              </label>
              <textarea
                rows="3"
                value={updateForm.note}
                onChange={(e) => setUpdateForm({ ...updateForm, note: e.target.value })}
                placeholder="Details of what was delivered or reviewed..."
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 resize-none"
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
          <div className="lg:col-span-7 space-y-3">
            {[...(project.updates || [])].reverse().map((u) => (
              <div
                key={u.id}
                className="p-4 rounded-xl bg-white border border-slate-200/80 flex items-start justify-between gap-4"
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
                  {u.note && <p className="text-xs text-slate-600 mt-1">{u.note}</p>}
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

      {activeTab === 'hosting' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Domain & Hosting Form */}
          <form
            onSubmit={handleSaveHosting}
            className="lg:col-span-7 p-5 rounded-xl bg-white border border-slate-200/80 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Server className="w-4 h-4 text-violet-600" />
                <span>Domain, Hosting &amp; cPanel Details</span>
              </h4>
              {hostingSaved && (
                <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>Saved</span>
                </span>
              )}
            </div>

            {/* Ownership / Management Mode */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <div className="text-xs font-semibold text-slate-800">
                  Domain &amp; Hosting Management
                </div>
                <div className="text-[11px] text-slate-500">
                  Select whether you manage hosting or the client owns &amp; manages it themselves.
                </div>
              </div>
              <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5 shrink-0">
                {[
                  { id: 'agency', label: 'Managed by Me' },
                  { id: 'client', label: 'Client-Managed' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setHostingForm((prev) => ({ ...prev, managedBy: opt.id }))
                    }
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                      (hostingForm.managedBy || 'agency') === opt.id
                        ? opt.id === 'client'
                          ? 'bg-amber-500 text-white shadow-2xs'
                          : 'bg-violet-600 text-white shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Domain Name
                </label>
                <input
                  type="text"
                  value={hostingForm.domainName}
                  onChange={(e) =>
                    setHostingForm({ ...hostingForm, domainName: e.target.value })
                  }
                  placeholder="e.g. unicdropex.com"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Domain Registrar
                </label>
                <input
                  type="text"
                  value={hostingForm.registrar}
                  onChange={(e) =>
                    setHostingForm({ ...hostingForm, registrar: e.target.value })
                  }
                  placeholder="e.g. Namecheap / GoDaddy / Cloudflare"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Hosting Provider / Platform
                </label>
                <input
                  type="text"
                  value={hostingForm.hostingProvider}
                  onChange={(e) =>
                    setHostingForm({ ...hostingForm, hostingProvider: e.target.value })
                  }
                  placeholder="e.g. Hostinger, Namecheap, Vercel, VPS"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Account Owner (Hosted Under)
                </label>
                <input
                  type="text"
                  value={hostingForm.accountOwner}
                  onChange={(e) =>
                    setHostingForm({ ...hostingForm, accountOwner: e.target.value })
                  }
                  placeholder="e.g. Client Account / Abu Kalam Account"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Account Email / Login ID
                </label>
                <input
                  type="text"
                  value={hostingForm.accountEmail}
                  onChange={(e) =>
                    setHostingForm({ ...hostingForm, accountEmail: e.target.value })
                  }
                  placeholder="account@email.com"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Renewal / Expiry Date
                </label>
                <PremiumDatePicker
                  label="Domain / Hosting Renewal Date"
                  value={hostingForm.expiryDate}
                  onChange={(val) =>
                    setHostingForm({ ...hostingForm, expiryDate: val })
                  }
                  allowClear
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                cPanel / Hosting Panel URL
              </label>
              <input
                type="text"
                value={hostingForm.cpanelUrl}
                onChange={(e) =>
                  setHostingForm({ ...hostingForm, cpanelUrl: e.target.value })
                }
                placeholder="https://cpanel.example.com:2083"
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:border-violet-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  cPanel User ID / Username
                </label>
                <input
                  type="text"
                  value={hostingForm.cpanelUsername}
                  onChange={(e) =>
                    setHostingForm({ ...hostingForm, cpanelUsername: e.target.value })
                  }
                  placeholder="cpanel_user"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:border-violet-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  cPanel Password
                </label>
                <div className="relative">
                  <input
                    type={showCpanelPass ? 'text' : 'password'}
                    value={hostingForm.cpanelPassword}
                    onChange={(e) =>
                      setHostingForm({ ...hostingForm, cpanelPassword: e.target.value })
                    }
                    placeholder="••••••••••••"
                    className="w-full pl-3 pr-9 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:border-violet-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCpanelPass((v) => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    title={showCpanelPass ? 'Hide password' : 'Show password'}
                  >
                    {showCpanelPass ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Extra Infra Notes (Nameservers, FTP, Database, Env)
              </label>
              <textarea
                rows={3}
                value={hostingForm.notes}
                onChange={(e) =>
                  setHostingForm({ ...hostingForm, notes: e.target.value })
                }
                placeholder="Nameservers, MongoDB / SMTP / FTP or deployment notes..."
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition cursor-pointer"
            >
              Save Domain &amp; Hosting Details
            </button>
          </form>

          {/* Right Column: Quick Credentials Vault */}
          <div className="lg:col-span-5 p-5 rounded-xl bg-white border border-slate-200/80 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Globe className="w-4 h-4 text-violet-600" />
                <span>Credentials Quick Vault</span>
              </h4>
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                    hostingForm.managedBy === 'client'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-violet-50 text-violet-700 border-violet-200'
                  }`}
                >
                  {hostingForm.managedBy === 'client'
                    ? 'Client-Managed'
                    : 'Managed by Me'}
                </span>
                {hostingForm.expiryDate && (
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-mono font-semibold">
                    Exp: {hostingForm.expiryDate}
                  </span>
                )}
              </div>
            </div>

            {hostingForm.managedBy === 'client' && (
              <div className="px-3.5 py-2.5 rounded-lg bg-amber-50/70 border border-amber-200/80 text-xs text-amber-800">
                Client purchased &amp; manages their own domain and hosting. Credentials below are optional.
              </div>
            )}

            <div className="space-y-2.5 text-xs">
              {[
                { key: 'domain', label: 'Domain', value: hostingForm.domainName, mono: true },
                {
                  key: 'provider',
                  label: 'Hosting / Registrar',
                  value: [hostingForm.hostingProvider, hostingForm.registrar]
                    .filter(Boolean)
                    .join(' • '),
                },
                {
                  key: 'owner',
                  label: 'Account Owner',
                  value: [hostingForm.accountOwner, hostingForm.accountEmail]
                    .filter(Boolean)
                    .join(' • '),
                },
                {
                  key: 'cpanelUrl',
                  label: 'cPanel / Panel URL',
                  value: hostingForm.cpanelUrl,
                  mono: true,
                  isUrl: true,
                },
                {
                  key: 'cpanelUser',
                  label: 'cPanel User ID',
                  value: hostingForm.cpanelUsername,
                  mono: true,
                },
                {
                  key: 'cpanelPass',
                  label: 'cPanel Password',
                  value: hostingForm.cpanelPassword,
                  mono: true,
                  isSecret: true,
                },
              ].map((item) => (
                <div
                  key={item.key}
                  className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200/70 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      {item.label}
                    </div>
                    <div
                      className={`mt-0.5 text-slate-900 font-medium truncate ${
                        item.mono ? 'font-mono' : ''
                      }`}
                    >
                      {item.value
                        ? item.isSecret && !showCpanelPass
                          ? '••••••••••••'
                          : item.value
                        : '—'}
                    </div>
                  </div>
                  {item.value && (
                    <div className="flex items-center gap-1 shrink-0">
                      {item.isUrl && (
                        <a
                          href={
                            item.value.startsWith('http')
                              ? item.value
                              : `https://${item.value}`
                          }
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-md text-slate-400 hover:text-violet-600 hover:bg-violet-50"
                          title="Open Panel"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => handleCopyValue(item.key, item.value)}
                        className="p-1.5 rounded-md text-slate-400 hover:text-violet-600 hover:bg-violet-50 cursor-pointer"
                        title="Copy"
                      >
                        {copiedKey === item.key ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              ))}

              {hostingForm.notes && (
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/70">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                    Extra Infra Notes
                  </div>
                  <p className="text-xs text-slate-700 whitespace-pre-wrap break-words">
                    {hostingForm.notes}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {activeTab === 'expenses' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Record Expense Form */}
          <form
            onSubmit={handleAddExpense}
            className="lg:col-span-5 p-5 rounded-xl bg-white border border-slate-200/80 space-y-3"
          >
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Receipt className="w-4 h-4 text-violet-600" />
              <span>Record Project Expense</span>
            </h4>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Expense Reason / Title *
              </label>
              <input
                type="text"
                required
                value={expenseForm.title}
                onChange={(e) => setExpenseForm({ ...expenseForm, title: e.target.value })}
                placeholder="e.g. .com Domain Purchase / Hostinger Plan"
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Amount ({project.currency || 'BDT'}) *
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={expenseForm.amount}
                  onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                  placeholder="1500"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Date *
                </label>
                <PremiumDatePicker
                  label="Expense Date"
                  value={expenseForm.date}
                  onChange={(val) => setExpenseForm({ ...expenseForm, date: val })}
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Category
              </label>
              <select
                value={expenseForm.category}
                onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500 cursor-pointer"
              >
                <option value="Domain">Domain</option>
                <option value="Hosting">Hosting</option>
                <option value="Plugin / API">Plugin / API</option>
                <option value="Subcontract">Subcontract</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Details / Note (Optional)
              </label>
              <textarea
                rows={2}
                value={expenseForm.note}
                onChange={(e) => setExpenseForm({ ...expenseForm, note: e.target.value })}
                placeholder="Vendor, invoice ref, or why this cost occurred..."
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold cursor-pointer"
            >
              + Add Expense
            </button>
          </form>

          {/* Right Column: Profitability Summary & Expense Log */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200/80">
                <div className="text-[11px] text-slate-500">Contract Budget</div>
                <div className="text-base sm:text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                  {fmtMoney(total, project.currency)}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200/80">
                <div className="text-[11px] text-slate-500">Total Expenses</div>
                <div className="text-base sm:text-lg font-bold text-rose-600 tabular-nums mt-0.5">
                  -{fmtMoney(totalExpenses, project.currency)}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200/80">
                <div className="text-[11px] text-slate-500">Net Profit</div>
                <div
                  className={`text-base sm:text-lg font-bold tabular-nums mt-0.5 ${
                    netProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {fmtMoney(netProfit, project.currency)}
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-100">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Expenses Log ({expenses.length})
                </h4>
              </div>
              <div className="divide-y divide-slate-100">
                {expenses.length === 0 ? (
                  <p className="p-8 text-center text-xs text-slate-400">
                    No project expenses recorded yet.
                  </p>
                ) : (
                  [...expenses].reverse().map((ex) => (
                    <div
                      key={ex.id}
                      className="px-5 py-3.5 flex items-start justify-between gap-4 hover:bg-slate-50/60 transition"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-bold text-rose-600 tabular-nums">
                            -{fmtMoney(ex.amount, project.currency)}
                          </span>
                          <span className="text-xs font-semibold text-slate-900">
                            • {ex.title}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold">
                            {ex.category || 'Other'}
                          </span>
                        </div>
                        {ex.note && (
                          <p className="text-[11px] text-slate-500 mt-1 break-words">
                            {ex.note}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono text-[11px] text-slate-500">
                          {ex.date}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteExpense(ex.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md cursor-pointer"
                          title="Delete expense"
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
        </div>
      )}

      {/* =====================================================================
          PRINTABLE / PDF INVOICE MODAL (Portaled to document.body)
      ===================================================================== */}
      {showInvoice &&
        createPortal(
          <div
            onClick={() => setShowInvoice(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-6 bg-slate-950/60 backdrop-blur-sm overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-slate-200 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden"
            >
              {/* Modal Controls (Hidden when printing) */}
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4 shrink-0 bg-slate-50">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-violet-600" />
                  <span className="text-sm font-bold text-slate-900">
                    Invoice Preview
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={downloadingPdf}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white text-xs font-semibold transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{downloadingPdf ? 'Generating PDF...' : 'Download PDF'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowInvoice(false)}
                    className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200/60 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Printable A4 Invoice Sheet */}
              <div className="p-4 sm:p-8 overflow-y-auto flex-1 bg-slate-100/70">
                <div
                  id="printable-invoice"
                  className="relative mx-auto max-w-[820px] bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden text-slate-900"
                >
                  {/* Subtle Executive Watermark Layer */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
                  >
                    <div className="-rotate-[28deg] flex flex-col items-center justify-center opacity-[0.045]">
                      <div className="text-6xl sm:text-7xl font-black tracking-[0.22em] uppercase text-slate-950 whitespace-nowrap">
                        ABU KALAM
                      </div>
                      <div className="mt-2 text-xs sm:text-sm font-mono tracking-[0.45em] uppercase text-violet-900 whitespace-nowrap">
                        OFFICIAL LEDGER INVOICE • {due === 0 ? 'PAID' : 'VERIFIED'}
                      </div>
                    </div>
                  </div>

                  {/* Top Editorial Accent Bar */}
                  <div className="relative z-10 h-1.5 w-full bg-gradient-to-r from-slate-950 via-violet-700 to-indigo-600" />

                  <div className="relative z-10 p-6 sm:p-10 space-y-8">
                    {/* Invoice Top Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-7 border-b border-slate-200">
                      <div>
                        <div className="flex items-center gap-3.5">
                          <img
                            src="/profile-avatar.png"
                            alt="Abu Kalam"
                            className="w-14 h-14 rounded-xl object-cover object-top bg-slate-950 ring-2 ring-violet-500/30 shadow-sm shrink-0"
                          />
                          <div>
                            <h2 className="text-xl font-extrabold text-slate-950 tracking-tight">
                              Abu Kalam
                            </h2>
                            <p className="text-xs font-medium text-slate-500">
                              Full-Stack Software Engineer • Web, SaaS &amp; 3D
                            </p>
                          </div>
                        </div>
                        <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono text-slate-500">
                          <span>abu-kalam-portfolio.vercel.app</span>
                          <span className="text-slate-300">•</span>
                          <span>Project Ledger Statement</span>
                        </div>
                      </div>

                      <div className="sm:text-right">
                        <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-violet-700 font-semibold">
                          Official Invoice
                        </div>
                        <div className="text-3xl font-black tracking-tight text-slate-950 mt-0.5">
                          INV-{project._id.slice(-6).toUpperCase()}
                        </div>
                        <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border border-slate-200 bg-slate-50 text-slate-800">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              due === 0
                                ? 'bg-emerald-500'
                                : paid > 0
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                            }`}
                          />
                          <span>
                            {due === 0 ? 'PAID IN FULL' : paid > 0 ? 'PARTIAL PAID' : 'UNPAID'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 3-Column Editorial Metadata Strip */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-5 px-5 rounded-xl bg-slate-50/80 border border-slate-200/70 text-xs">
                      <div className="space-y-1">
                        <div className="font-mono uppercase tracking-wider text-slate-400 text-[10px]">
                          Billed To
                        </div>
                        <div className="text-sm font-bold text-slate-950">
                          {project.clientName}
                        </div>
                        {project.clientContact && (
                          <div className="text-slate-600">{project.clientContact}</div>
                        )}
                        <div className="text-slate-500 pt-0.5">
                          Project:{' '}
                          <span className="font-semibold text-slate-900">
                            {project.projectName}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5 sm:border-l sm:border-slate-200/80 sm:pl-6">
                        <div className="font-mono uppercase tracking-wider text-slate-400 text-[10px]">
                          Timeline
                        </div>
                        <div className="flex justify-between sm:justify-start sm:gap-3 text-slate-600">
                          <span className="text-slate-400 w-20">Issue Date:</span>
                          <span className="font-mono font-semibold text-slate-900">
                            {new Date().toISOString().slice(0, 10)}
                          </span>
                        </div>
                        <div className="flex justify-between sm:justify-start sm:gap-3 text-slate-600">
                          <span className="text-slate-400 w-20">Start Date:</span>
                          <span className="font-mono font-semibold text-slate-900">
                            {project.startDate || '—'}
                          </span>
                        </div>
                        <div className="flex justify-between sm:justify-start sm:gap-3 text-slate-600">
                          <span className="text-slate-400 w-20">Deadline:</span>
                          <span className="font-mono font-semibold text-slate-900">
                            {project.deadline || 'Upon Delivery'}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5 sm:border-l sm:border-slate-200/80 sm:pl-6">
                        <div className="font-mono uppercase tracking-wider text-slate-400 text-[10px]">
                          Account Status
                        </div>
                        <div className="flex justify-between text-slate-600">
                          <span className="text-slate-400">Currency:</span>
                          <span className="font-mono font-bold text-slate-900">
                            {project.currency || 'BDT'}
                          </span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                          <span className="text-slate-400">Settled:</span>
                          <span className="font-mono font-bold text-emerald-700">
                            {paidPct}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden mt-1">
                          <div
                            className="h-full rounded-full bg-emerald-500"
                            style={{ width: `${paidPct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Scope & Contract Line Items Table */}
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                          Scope &amp; Contract Breakdown
                        </h4>
                        <span className="text-[11px] font-mono text-slate-400">
                          {1 + budgetAdditions.length} line item(s)
                        </span>
                      </div>
                      <div className="border border-slate-200 rounded-xl overflow-hidden">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead className="bg-slate-950 text-white uppercase font-mono text-[10px] tracking-wider">
                            <tr>
                              <th className="px-4 py-3 w-12">#</th>
                              <th className="px-4 py-3">Description &amp; Deliverables</th>
                              <th className="px-4 py-3 w-28">Date</th>
                              <th className="px-4 py-3 text-right w-32">Amount</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr>
                              <td className="px-4 py-3.5 font-mono text-slate-400 align-top">
                                01
                              </td>
                              <td className="px-4 py-3.5">
                                <div className="font-bold text-slate-950">
                                  {project.projectName}{' '}
                                  {addedBudget > 0 && (
                                    <span className="ml-1.5 px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-medium">
                                      Initial Contract
                                    </span>
                                  )}
                                </div>
                                {(project.requirements || []).length > 0 && (
                                  <ul className="mt-2 space-y-1 text-slate-600">
                                    {project.requirements.map((r) => (
                                      <li key={r.id} className="flex items-start gap-1.5">
                                        <span className="text-violet-600 mt-0.5">•</span>
                                        <span>{r.text}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </td>
                              <td className="px-4 py-3.5 font-mono text-slate-500 align-top">
                                {project.startDate || '—'}
                              </td>
                              <td className="px-4 py-3.5 text-right font-mono font-bold text-slate-950 align-top">
                                {fmtMoney(addedBudget > 0 ? initialBudget : total, project.currency)}
                              </td>
                            </tr>
                            {budgetAdditions.map((b, idx) => (
                              <tr key={b.id} className="bg-violet-50/25">
                                <td className="px-4 py-3 font-mono text-violet-600 align-top">
                                  {String(idx + 2).padStart(2, '0')}
                                </td>
                                <td className="px-4 py-3">
                                  <div className="font-semibold text-slate-900">
                                    {b.reason}
                                  </div>
                                  <div className="text-[10px] font-mono uppercase tracking-wider text-violet-600 mt-0.5">
                                    Additional Budget Revision
                                  </div>
                                </td>
                                <td className="px-4 py-3 font-mono text-slate-500 align-top">
                                  {b.date}
                                </td>
                                <td className="px-4 py-3 text-right font-mono font-bold text-violet-700 align-top">
                                  +{fmtMoney(b.amount, project.currency)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Recorded Payments Table */}
                    {(project.payments || []).length > 0 && (
                      <div>
                        <div className="flex items-center justify-between mb-2.5">
                          <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                            Payment History
                          </h4>
                          <span className="text-[11px] font-mono text-slate-400">
                            {(project.payments || []).length} transaction(s)
                          </span>
                        </div>
                        <div className="border border-slate-200 rounded-xl overflow-hidden">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-mono text-[10px] tracking-wider">
                              <tr>
                                <th className="px-4 py-2.5">Date &amp; Time</th>
                                <th className="px-4 py-2.5">Installment</th>
                                <th className="px-4 py-2.5">Method</th>
                                <th className="px-4 py-2.5">Account / Note</th>
                                <th className="px-4 py-2.5 text-right">Paid</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {project.payments.map((p) => (
                                <tr key={p.id}>
                                  <td className="px-4 py-2.5 font-mono text-slate-600 whitespace-nowrap">
                                    {p.date}
                                    {p.time ? ` • ${p.time}` : ''}
                                  </td>
                                  <td className="px-4 py-2.5 text-slate-900 font-medium">
                                    {p.title || 'Installment'}
                                  </td>
                                  <td className="px-4 py-2.5">
                                    <PaymentMethodBadge method={p.method} />
                                  </td>
                                  <td className="px-4 py-2.5 text-slate-500 font-mono text-[11px]">
                                    {p.paymentNumber || p.note || '—'}
                                  </td>
                                  <td className="px-4 py-2.5 text-right font-mono font-bold text-emerald-700">
                                    {fmtMoney(p.amount, project.currency)}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* Bottom Split: Payment Instructions & Totals Card */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-2 items-end">
                      <div className="sm:col-span-7 space-y-4">
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                            Payment Instructions &amp; Notes
                          </div>
                          <textarea
                            rows={2}
                            value={invoiceNote}
                            onChange={(e) => setInvoiceNote(e.target.value)}
                            className="w-full bg-transparent text-xs text-slate-600 leading-relaxed resize-none focus:outline-none print:border-none"
                          />
                        </div>

                        <div className="pt-2 flex items-end gap-4 text-[11px] text-slate-400">
                          <div className="w-52">
                            {/* Custom Handcrafted Vector Signature */}
                            <svg
                              viewBox="0 0 240 68"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              className="w-44 h-12 -mb-1.5 text-slate-900 select-none"
                              aria-label="Abu Kalam Signature"
                            >
                              {/* Expressive A + bu */}
                              <path
                                d="M14 52 C22 24, 34 10, 40 12 C44 14, 36 38, 34 48 M20 38 C28 35, 38 33, 46 34 C48 26, 52 20, 54 24 C56 30, 50 44, 54 46 C59 48, 63 36, 67 35 C71 34, 68 45, 73 45 C77 45, 81 36, 84 36 C86 36, 84 45, 90 44"
                                stroke="#0f172a"
                                strokeWidth="2.3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              {/* Flowing K + alam */}
                              <path
                                d="M106 11 C104 26, 100 40, 99 50 M124 16 C116 24, 108 31, 102 34 C110 34, 117 42, 122 45 C127 48, 132 36, 137 36 C141 36, 138 45, 143 45 C148 45, 154 20, 157 18 C159 16, 152 44, 157 45 C162 46, 166 36, 171 36 C175 36, 173 44, 178 44 C182 44, 186 36, 190 36 C193 36, 192 44, 197 43 C202 42, 208 36, 215 35"
                                stroke="#0f172a"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              {/* Signature Underline Flourish */}
                              <path
                                d="M16 58 C70 53, 148 51, 224 54"
                                stroke="#4338ca"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                opacity="0.85"
                              />
                            </svg>
                            <div className="border-t border-slate-300 pt-1.5">
                              <div className="font-semibold text-slate-800">Abu Kalam</div>
                              <div>Authorized Signatory</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="sm:col-span-5 rounded-xl border border-slate-200 overflow-hidden text-xs">
                        <div className="p-4 bg-slate-50/70 space-y-2">
                          {addedBudget > 0 && (
                            <>
                              <div className="flex justify-between text-slate-600">
                                <span>Initial Budget</span>
                                <span className="font-mono font-semibold text-slate-900">
                                  {fmtMoney(initialBudget, project.currency)}
                                </span>
                              </div>
                              <div className="flex justify-between text-violet-700">
                                <span>Additional Budget</span>
                                <span className="font-mono font-semibold">
                                  + {fmtMoney(addedBudget, project.currency)}
                                </span>
                              </div>
                            </>
                          )}
                          <div className="flex justify-between text-slate-600">
                            <span>Contract Total</span>
                            <span className="font-mono font-bold text-slate-950">
                              {fmtMoney(total, project.currency)}
                            </span>
                          </div>
                          <div className="flex justify-between text-emerald-700">
                            <span>Total Paid</span>
                            <span className="font-mono font-bold">
                              - {fmtMoney(paid, project.currency)}
                            </span>
                          </div>
                        </div>
                        <div className="px-4 py-3.5 bg-slate-950 text-white flex justify-between items-center">
                          <span className="font-mono uppercase tracking-wider text-[11px] text-slate-300">
                            Balance Due
                          </span>
                          <span className="font-mono text-base font-extrabold">
                            {fmtMoney(due, project.currency)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
