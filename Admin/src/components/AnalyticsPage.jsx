import React, { useState, useEffect, useMemo } from 'react';
import { RefreshCw, TrendingUp, Layers, Cpu, MailCheck } from 'lucide-react';

export default function AnalyticsPage() {
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      const [pRes, mRes, sRes] = await Promise.allSettled([
        fetch('/api/projects').then((r) => r.json()),
        fetch('/api/messages').then((r) => r.json()),
        fetch('/api/skills').then((r) => r.json()),
      ]);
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

  // 1. Lead Pipeline Funnel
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

  // 2. Projects by Category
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

  // 3. Top Technologies Across Projects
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
      .slice(0, 10);
  }, [projects]);

  // 4. Average Skill Proficiency by Domain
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

  const completedLeads =
    messages.filter((m) => m.status === 'Completed').length;
  const conversionRate =
    messages.length > 0
      ? Math.round((completedLeads / messages.length) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Analytics
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real-time portfolio distribution, lead pipeline velocity, and tech stack coverage.
          </p>
        </div>

        <button
          type="button"
          onClick={loadAnalytics}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Total Builds</span>
            <Layers className="w-4 h-4 text-violet-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 tabular-nums">
            {loading ? '—' : projects.length}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Total Inquiries</span>
            <MailCheck className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 tabular-nums">
            {loading ? '—' : messages.length}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Lead Completion</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 tabular-nums">
            {loading ? '—' : `${conversionRate}%`}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Unique Categories</span>
            <Cpu className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 tabular-nums">
            {loading ? '—' : categoryBreakdown.length}
          </div>
        </div>
      </div>

      {/* Analytics Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Projects by Category */}
        <div className="p-5 rounded-xl bg-white border border-slate-200/80 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              Projects by Category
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
            <h3 className="text-sm font-semibold text-slate-900">
              Inquiry Pipeline Stages
            </h3>
            <span className="text-[11px] font-mono text-slate-400">
              {messages.length} leads
            </span>
          </div>
          <div className="space-y-3.5">
            {pipeline.map((p) => (
              <div key={p.stage} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700">{p.stage}</span>
                  <span className="font-mono text-slate-500 tabular-nums">
                    {p.count} ({p.pct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-sky-500 transition-all duration-500"
                    style={{ width: `${p.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Skill Domain Averages */}
          <div className="pt-4 border-t border-slate-100">
            <h4 className="text-xs font-semibold text-slate-700 mb-3">
              Skill Proficiency by Domain
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {skillDomains.map((d) => (
                <div
                  key={d.domain}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-200/60"
                >
                  <div className="text-[11px] font-medium text-slate-500">
                    {d.domain} ({d.count})
                  </div>
                  <div className="text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                    {d.avg}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top Technologies */}
      <div className="p-5 rounded-xl bg-white border border-slate-200/80">
        <h3 className="text-sm font-semibold text-slate-900 mb-3.5">
          Most Used Technologies Across Projects
        </h3>
        <div className="flex flex-wrap gap-2">
          {topTags.map(([tag, count]) => (
            <div
              key={tag}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200/80 text-xs font-medium text-slate-700"
            >
              <span>{tag}</span>
              <span className="font-mono text-[10.5px] px-1.5 py-0.5 rounded bg-white border border-slate-200 text-violet-700">
                {count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
