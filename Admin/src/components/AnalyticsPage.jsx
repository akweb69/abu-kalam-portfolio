import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  RefreshCw,
  TrendingUp,
  Layers,
  Cpu,
  MailCheck,
  Wallet,
  CheckCircle2,
  Clock,
  Receipt,
  ArrowUpRight,
  PieChart,
  BarChart3,
} from 'lucide-react';

const CURRENCY_SYMBOLS = { BDT: '৳', USD: '$' };

function fmtMoney(amount, currency = 'BDT') {
  const sym = CURRENCY_SYMBOLS[currency] || '৳';
  return `${sym}${Number(amount || 0).toLocaleString()}`;
}

const METHOD_COLORS = {
  bKash: '#e2136e',
  Nagad: '#f97316',
  Cash: '#10b981',
  'Bank Payment': '#0284c7',
  Other: '#64748b',
};

function normalizeMethodLabel(raw) {
  const m = String(raw || '').trim().toLowerCase();
  if (m === 'bkash') return 'bKash';
  if (m === 'nagad') return 'Nagad';
  if (m === 'cash') return 'Cash';
  if (m.includes('bank')) return 'Bank Payment';
  return 'Other';
}

export default function AnalyticsPage() {
  const [tracked, setTracked] = useState([]);
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currencyFilter, setCurrencyFilter] = useState('BDT');
  const [hoveredMonth, setHoveredMonth] = useState(null);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      const [tRes, pRes, mRes, sRes] = await Promise.allSettled([
        fetch('/api/tracker').then((r) => r.json()),
        fetch('/api/projects').then((r) => r.json()),
        fetch('/api/messages').then((r) => r.json()),
        fetch('/api/skills').then((r) => r.json()),
      ]);
      setTracked(
        tRes.status === 'fulfilled' && tRes.value.success ? tRes.value.data || [] : []
      );
      setProjects(
        pRes.status === 'fulfilled' && pRes.value.success ? pRes.value.data || [] : []
      );
      setMessages(
        mRes.status === 'fulfilled' && mRes.value.success ? mRes.value.data || [] : []
      );
      setSkills(
        sRes.status === 'fulfilled' && sRes.value.success ? sRes.value.data || [] : []
      );
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const availableCurrencies = useMemo(() => {
    const set = new Set(['BDT']);
    tracked.forEach((p) => {
      if (p.currency) set.add(p.currency);
    });
    return Array.from(set);
  }, [tracked]);

  const filteredTracked = useMemo(() => {
    return tracked.filter((p) => (p.currency || 'BDT') === currencyFilter);
  }, [tracked, currencyFilter]);

  // Financial KPIs
  const financials = useMemo(() => {
    let totalBudget = 0;
    let totalPaid = 0;
    let totalExpenses = 0;
    let completedCount = 0;

    const rows = filteredTracked.map((p) => {
      const budget = Number(p.totalAmount) || 0;
      const paid = (p.payments || []).reduce((s, x) => s + (Number(x.amount) || 0), 0);
      const exp = (p.expenses || []).reduce((s, x) => s + (Number(x.amount) || 0), 0);
      const due = Math.max(0, budget - paid);
      const net = budget - exp;
      const paidPct = budget > 0 ? Math.min(100, Math.round((paid / budget) * 100)) : 0;

      totalBudget += budget;
      totalPaid += paid;
      totalExpenses += exp;
      if (p.status === 'Completed') completedCount += 1;

      return { ...p, budget, paid, exp, due, net, paidPct };
    });

    const totalDue = Math.max(0, totalBudget - totalPaid);
    const netProfit = totalBudget - totalExpenses;
    const collectionPct =
      totalBudget > 0 ? Math.min(100, Math.round((totalPaid / totalBudget) * 100)) : 0;
    const marginPct = totalBudget > 0 ? Math.round((netProfit / totalBudget) * 100) : 0;

    return {
      rows,
      totalBudget,
      totalPaid,
      totalDue,
      totalExpenses,
      netProfit,
      collectionPct,
      marginPct,
      completedCount,
    };
  }, [filteredTracked]);

  // Monthly Revenue vs Expenses Chart Data
  const monthlySeries = useMemo(() => {
    const map = {};
    const ensure = (ym) => {
      if (!map[ym]) map[ym] = { month: ym, revenue: 0, expense: 0 };
      return map[ym];
    };

    filteredTracked.forEach((p) => {
      (p.payments || []).forEach((pay) => {
        const m = /^\d{4}-\d{2}/.test(pay.date || '') ? pay.date.slice(0, 7) : 'Undated';
        ensure(m).revenue += Number(pay.amount) || 0;
      });
      (p.expenses || []).forEach((ex) => {
        const m = /^\d{4}-\d{2}/.test(ex.date || '') ? ex.date.slice(0, 7) : 'Undated';
        ensure(m).expense += Number(ex.amount) || 0;
      });
    });

    const entries = Object.values(map).sort((a, b) => {
      if (a.month === 'Undated') return -1;
      if (b.month === 'Undated') return 1;
      return a.month.localeCompare(b.month);
    });
    const maxVal = Math.max(
      1,
      ...entries.map((e) => Math.max(e.revenue, e.expense))
    );
    return { entries: entries.slice(-8), maxVal };
  }, [filteredTracked]);

  // Payment Method Breakdown (Donut)
  const methodBreakdown = useMemo(() => {
    const map = {};
    let sum = 0;
    filteredTracked.forEach((p) => {
      (p.payments || []).forEach((pay) => {
        const label = normalizeMethodLabel(pay.method);
        const amt = Number(pay.amount) || 0;
        map[label] = (map[label] || 0) + amt;
        sum += amt;
      });
    });

    const items = Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .map(([name, amount]) => ({
        name,
        amount,
        pct: sum > 0 ? Math.round((amount / sum) * 100) : 0,
        color: METHOD_COLORS[name] || METHOD_COLORS.Other,
      }));

    // Build SVG stroke-dasharray segments for r=52 (circumference ~ 326.7)
    const r = 52;
    const c = 2 * Math.PI * r;
    let offset = 0;
    const segments = items.map((item) => {
      const len = sum > 0 ? (item.amount / sum) * c : 0;
      const seg = { ...item, dashArray: `${len} ${c - len}`, dashOffset: -offset };
      offset += len;
      return seg;
    });

    return { items, segments, sum, r, c };
  }, [filteredTracked]);

  // Lead Pipeline Funnel
  const pipeline = useMemo(() => {
    const stages = ['New', 'Contacted', 'In Progress', 'Completed'];
    const total = Math.max(messages.length, 1);
    return stages.map((stage) => {
      const count = messages.filter((m) => (m.status || 'New') === stage).length;
      return {
        stage,
        count,
        pct: Math.round((count / total) * 100),
      };
    });
  }, [messages]);

  // Projects by Category
  const categoryBreakdown = useMemo(() => {
    const map = {};
    for (const p of projects) {
      const cat = p.category || 'Other';
      map[cat] = (map[cat] || 0) + 1;
    }
    const entries = Object.entries(map).sort((a, b) => b[1] - a[1]);
    const max = entries[0]?.[1] || 1;
    return entries.map(([name, count]) => ({
      name,
      count,
      pct: Math.round((count / max) * 100),
    }));
  }, [projects]);

  // Top Technologies
  const topTags = useMemo(() => {
    const map = {};
    for (const p of projects) {
      if (Array.isArray(p.tags)) {
        for (const t of p.tags) {
          const clean = t.trim();
          if (clean) map[clean] = (map[clean] || 0) + 1;
        }
      }
    }
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12);
  }, [projects]);

  // Average Skill Proficiency by Domain
  const skillDomains = useMemo(() => {
    const groups = {};
    for (const s of skills) {
      const cat = s.category || 'General';
      if (!groups[cat]) groups[cat] = { sum: 0, count: 0 };
      groups[cat].sum += Number(s.proficiency) || 0;
      groups[cat].count += 1;
    }
    return Object.entries(groups).map(([domain, g]) => ({
      domain,
      avg: Math.round(g.sum / Math.max(g.count, 1)),
      count: g.count,
    }));
  }, [skills]);

  const completedLeads = messages.filter((m) => m.status === 'Completed').length;
  const conversionRate =
    messages.length > 0 ? Math.round((completedLeads / messages.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Executive Analytics
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Live financial cashflow, project profitability, payment channels, and portfolio metrics.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          {availableCurrencies.length > 1 && (
            <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5">
              {availableCurrencies.map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() => setCurrencyFilter(cur)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                    currencyFilter === cur
                      ? 'bg-violet-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cur}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={loadAnalytics}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Data</span>
          </button>
        </div>
      </div>

      {/* 6-Card Executive KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Contract Volume</span>
            <Wallet className="w-4 h-4 text-slate-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 tabular-nums">
            {loading ? '—' : fmtMoney(financials.totalBudget, currencyFilter)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {filteredTracked.length} project(s) • {financials.completedCount} done
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Revenue Collected</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-emerald-700 tabular-nums">
            {loading ? '—' : fmtMoney(financials.totalPaid, currencyFilter)}
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-100 mt-2 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${financials.collectionPct}%` }}
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Receivables Due</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-amber-700 tabular-nums">
            {loading ? '—' : fmtMoney(financials.totalDue, currencyFilter)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {financials.collectionPct}% collected overall
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Total Expenses</span>
            <Receipt className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-bold text-rose-600 tabular-nums">
            {loading ? '—' : `-${fmtMoney(financials.totalExpenses, currencyFilter)}`}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Domain, hosting &amp; ops costs
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Net Profit</span>
            <TrendingUp className="w-4 h-4 text-violet-600" />
          </div>
          <div
            className={`text-2xl font-bold tabular-nums ${
              financials.netProfit >= 0 ? 'text-violet-700' : 'text-rose-700'
            }`}
          >
            {loading ? '—' : fmtMoney(financials.netProfit, currencyFilter)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Net margin: {financials.marginPct}%
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Leads &amp; Builds</span>
            <MailCheck className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 tabular-nums">
            {loading ? '—' : `${messages.length} / ${projects.length}`}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Lead completion: {conversionRate}%
          </div>
        </div>
      </div>

      {/* Primary Charts Row: Monthly Cashflow + Payment Method Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Monthly Revenue vs Expenses Bar Chart */}
        <div className="lg:col-span-7 p-5 rounded-xl bg-white border border-slate-200/80 flex flex-col justify-between space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-violet-600" />
                <span>Monthly Cashflow (Collected vs Expenses)</span>
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Hover over a month to inspect exact inflow &amp; expense totals
              </p>
            </div>
            <div className="flex items-center gap-4 text-[11px] font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
                Collected
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-rose-400" />
                Expenses
              </span>
            </div>
          </div>

          {monthlySeries.entries.length === 0 ? (
            <div className="py-16 text-center text-xs text-slate-400">
              No payment or expense records logged yet.
            </div>
          ) : (
            <div className="pt-4">
              <div className="h-52 flex items-end gap-3 sm:gap-5 border-b border-slate-200 pb-2 px-2">
                {monthlySeries.entries.map((item) => {
                  const revH = Math.max(
                    item.revenue > 0 ? 6 : 0,
                    Math.round((item.revenue / monthlySeries.maxVal) * 165)
                  );
                  const expH = Math.max(
                    item.expense > 0 ? 6 : 0,
                    Math.round((item.expense / monthlySeries.maxVal) * 165)
                  );
                  const isHovered = hoveredMonth === item.month;

                  return (
                    <div
                      key={item.month}
                      onMouseEnter={() => setHoveredMonth(item.month)}
                      onMouseLeave={() => setHoveredMonth(null)}
                      className="flex-1 flex flex-col items-center justify-end h-full relative group"
                    >
                      {isHovered && (
                        <div className="absolute -top-2 z-20 px-2.5 py-1.5 rounded-lg bg-slate-950 text-white text-[10px] font-mono shadow-lg whitespace-nowrap pointer-events-none">
                          <div className="text-emerald-300">
                            In: {fmtMoney(item.revenue, currencyFilter)}
                          </div>
                          <div className="text-rose-300">
                            Out: {fmtMoney(item.expense, currencyFilter)}
                          </div>
                        </div>
                      )}
                      <div className="w-full flex items-end justify-center gap-1.5 h-full">
                        <div
                          className="w-3.5 sm:w-5 rounded-t-md bg-emerald-500 group-hover:bg-emerald-600 transition-all duration-300"
                          style={{ height: `${revH}px` }}
                        />
                        <div
                          className="w-3.5 sm:w-5 rounded-t-md bg-rose-400 group-hover:bg-rose-500 transition-all duration-300"
                          style={{ height: `${expH}px` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center gap-3 sm:gap-5 px-2 pt-2">
                {monthlySeries.entries.map((item) => (
                  <div
                    key={item.month}
                    className="flex-1 text-center text-[10px] font-mono text-slate-500 truncate"
                  >
                    {item.month}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Payment Method Breakdown Donut */}
        <div className="lg:col-span-5 p-5 rounded-xl bg-white border border-slate-200/80 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <PieChart className="w-4 h-4 text-violet-600" />
              <span>Payment Channels</span>
            </h3>
            <span className="text-[11px] font-mono text-slate-400">
              {fmtMoney(methodBreakdown.sum, currencyFilter)} total
            </span>
          </div>

          {methodBreakdown.items.length === 0 ? (
            <div className="py-16 text-center text-xs text-slate-400">
              No payments logged yet.
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-center gap-6 pt-2">
              <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 130 130" className="w-full h-full -rotate-90">
                  <circle
                    cx="65"
                    cy="65"
                    r={methodBreakdown.r}
                    fill="none"
                    stroke="#f1f5f9"
                    strokeWidth="16"
                  />
                  {methodBreakdown.segments.map((seg) => (
                    <circle
                      key={seg.name}
                      cx="65"
                      cy="65"
                      r={methodBreakdown.r}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth="16"
                      strokeDasharray={seg.dashArray}
                      strokeDashoffset={seg.dashOffset}
                    />
                  ))}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[10px] font-mono uppercase text-slate-400">
                    Collected
                  </span>
                  <span className="text-xs font-extrabold text-slate-900 tabular-nums">
                    {fmtMoney(methodBreakdown.sum, currencyFilter)}
                  </span>
                </div>
              </div>

              <div className="flex-1 w-full space-y-2.5">
                {methodBreakdown.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-semibold text-slate-800 truncate">
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 font-mono">
                      <span className="text-slate-900 font-semibold">
                        {fmtMoney(item.amount, currencyFilter)}
                      </span>
                      <span className="text-[11px] text-slate-400 w-8 text-right">
                        {item.pct}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Client Project Financial Ledger Table */}
      <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Project Profitability &amp; Collection Breakdown
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Per-project budget, payments, expenses, and net profit
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            {financials.rows.length} project(s)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-mono text-[10px] tracking-wider">
              <tr>
                <th className="px-5 py-3">Project &amp; Client</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Budget</th>
                <th className="px-4 py-3 text-right">Paid</th>
                <th className="px-4 py-3 text-right">Due</th>
                <th className="px-4 py-3 text-right">Expenses</th>
                <th className="px-4 py-3 text-right">Net Profit</th>
                <th className="px-5 py-3 text-right">Ledger</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {financials.rows.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-8 text-center text-slate-400">
                    No client projects in {currencyFilter}.
                  </td>
                </tr>
              ) : (
                financials.rows.map((r) => (
                  <tr key={r._id} className="hover:bg-slate-50/70 transition">
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-slate-900">{r.projectName}</div>
                      <div className="text-[11px] text-slate-500">{r.clientName}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                        {r.status || 'In Progress'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-semibold text-slate-900">
                      {fmtMoney(r.budget, r.currency)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-semibold text-emerald-700">
                      {fmtMoney(r.paid, r.currency)}{' '}
                      <span className="text-[10px] text-slate-400">({r.paidPct}%)</span>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-semibold text-amber-700">
                      {fmtMoney(r.due, r.currency)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-semibold text-rose-600">
                      -{fmtMoney(r.exp, r.currency)}
                    </td>
                    <td
                      className={`px-4 py-3.5 text-right font-mono font-bold ${
                        r.net >= 0 ? 'text-violet-700' : 'text-rose-700'
                      }`}
                    >
                      {fmtMoney(r.net, r.currency)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        to={`/work-accounts/${r._id}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-violet-50 hover:bg-violet-100 text-violet-700 text-[11px] font-semibold transition"
                      >
                        <span>Open</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Secondary Portfolio & Inquiry Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Projects by Category */}
        <div className="p-5 rounded-xl bg-white border border-slate-200/80 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-violet-600" />
              <span>Portfolio Builds by Category</span>
            </h3>
            <span className="text-[11px] font-mono text-slate-400">
              {projects.length} total
            </span>
          </div>
          <div className="space-y-3">
            {categoryBreakdown.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">
                No project data available.
              </p>
            ) : (
              categoryBreakdown.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700">{item.name}</span>
                    <span className="font-mono text-slate-500 tabular-nums">
                      {item.count}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-violet-600 transition-all duration-500"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Lead Pipeline Breakdown */}
        <div className="p-5 rounded-xl bg-white border border-slate-200/80 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <MailCheck className="w-4 h-4 text-sky-600" />
              <span>Inquiry Pipeline Stages</span>
            </h3>
            <span className="text-[11px] font-mono text-slate-400">
              {messages.length} leads
            </span>
          </div>
          <div className="space-y-3">
            {pipeline.map((item) => (
              <div key={item.stage} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700">{item.stage}</span>
                  <span className="font-mono text-slate-500 tabular-nums">
                    {item.count} ({item.pct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-sky-500 transition-all duration-500"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Technologies Used */}
        <div className="p-5 rounded-xl bg-white border border-slate-200/80 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-amber-600" />
              <span>Most Used Tech Stack</span>
            </h3>
            <span className="text-[11px] font-mono text-slate-400">
              Top {topTags.length}
            </span>
          </div>
          {topTags.length === 0 ? (
            <p className="text-xs text-slate-400 py-6 text-center">
              No tags found across projects.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {topTags.map(([tag, count]) => (
                <div
                  key={tag}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200/80 text-xs font-medium text-slate-700"
                >
                  <span>{tag}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white text-slate-500 border border-slate-200">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Skill Proficiency by Domain */}
        <div className="p-5 rounded-xl bg-white border border-slate-200/80 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span>Skill Proficiency by Domain</span>
            </h3>
            <span className="text-[11px] font-mono text-slate-400">
              {skills.length} skills
            </span>
          </div>
          <div className="space-y-3">
            {skillDomains.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">
                No skill metrics available.
              </p>
            ) : (
              skillDomains.map((d) => (
                <div key={d.domain} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700">
                      {d.domain}{' '}
                      <span className="text-slate-400 font-normal">({d.count})</span>
                    </span>
                    <span className="font-mono text-slate-600 tabular-nums">
                      {d.avg}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                      style={{ width: `${d.avg}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
