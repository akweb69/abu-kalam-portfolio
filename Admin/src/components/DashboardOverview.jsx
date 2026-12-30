import React, { useState, useEffect } from 'react';
import {
  FolderGit2,
  Mail,
  Award,
  BarChart3,
  ArrowRight,
  Inbox,
  Plus,
} from 'lucide-react';

export default function DashboardOverview({ onNavigate }) {
  const [data, setData] = useState({
    projects: [],
    messages: [],
    skills: [],
    backendOnline: false,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOverview() {
      try {
        const [projRes, msgRes, skillRes, healthRes] = await Promise.allSettled([
          fetch('/api/projects').then((r) => r.json()),
          fetch('/api/messages').then((r) => r.json()),
          fetch('/api/skills').then((r) => r.json()),
          fetch('/api/health').then((r) => r.json()),
        ]);

        setData({
          projects:
            projRes.status === 'fulfilled' && projRes.value.success
              ? projRes.value.data || []
              : [],
          messages:
            msgRes.status === 'fulfilled' && msgRes.value.success
              ? msgRes.value.data || []
              : [],
          skills:
            skillRes.status === 'fulfilled' && skillRes.value.success
              ? skillRes.value.data || []
              : [],
          backendOnline:
            healthRes.status === 'fulfilled' && healthRes.value.status === 'ok',
        });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadOverview();
  }, []);

  const newLeadsCount = data.messages.filter(
    (m) => (m.status || 'New') === 'New'
  ).length;
  const featuredCount = data.projects.filter((p) => p.featured).length;

  const kpis = [
    {
      label: 'Total Projects',
      value: data.projects.length,
      sub: `${featuredCount} featured`,
      icon: FolderGit2,
      tab: 'projects',
      accent: 'text-violet-600 bg-violet-50',
    },
    {
      label: 'Client Inquiries',
      value: data.messages.length,
      sub: `${newLeadsCount} new leads`,
      icon: Mail,
      tab: 'messages',
      accent: 'text-sky-600 bg-sky-50',
    },
    {
      label: 'New / Unread Leads',
      value: newLeadsCount,
      sub: 'Awaiting reply',
      icon: Inbox,
      tab: 'messages',
      accent: 'text-amber-600 bg-amber-50',
    },
    {
      label: 'Skills Listed',
      value: data.skills.length,
      sub: 'Active stack items',
      icon: Award,
      tab: 'skills',
      accent: 'text-emerald-600 bg-emerald-50',
    },
  ];

  const recentMessages = data.messages.slice(0, 5);
  const topProjects = data.projects.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Compact Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Overview
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Live snapshot of your portfolio projects, client leads, and MongoDB Atlas health.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('analytics')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
          >
            <BarChart3 className="w-3.5 h-3.5 text-violet-600" />
            <span>Analytics</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-xs font-semibold text-white transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Manage Projects</span>
          </button>
        </div>
      </div>

      {/* System Status Strip */}
      <div className="px-4 py-3 rounded-xl bg-white border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className={`w-2 h-2 rounded-full ${
              data.backendOnline ? 'bg-emerald-500' : 'bg-rose-500'
            }`}
          />
          <span className="text-xs font-medium text-slate-700">
            Backend API &amp; MongoDB Atlas:{' '}
            <strong className="font-semibold text-slate-900">
              {data.backendOnline ? 'Connected (Cluster0)' : 'Offline / Checking'}
            </strong>
          </span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          Native Driver • /api/health
        </span>
      </div>

      {/* Compact 4-Column KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              type="button"
              onClick={() => onNavigate(kpi.tab)}
              className="text-left p-5 rounded-xl bg-white border border-slate-200/80 hover:border-violet-300 transition group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500">
                  {kpi.label}
                </span>
                <div className={`p-2 rounded-lg ${kpi.accent}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 tabular-nums">
                {loading ? '—' : kpi.value}
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-400">
                <span>{kpi.sub}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-violet-600 group-hover:translate-x-0.5 transition" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Two-Column Compact Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recent Client Inquiries */}
        <div className="rounded-xl bg-white border border-slate-200/80 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              Recent Client Inquiries
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('messages')}
              className="text-xs font-medium text-violet-600 hover:text-violet-700 cursor-pointer"
            >
              View all &rarr;
            </button>
          </div>
          {loading ? (
            <div className="p-8 text-center text-xs text-slate-400">
              Loading inquiries...
            </div>
          ) : recentMessages.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              No inquiries received yet.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentMessages.map((msg) => (
                <div
                  key={msg._id}
                  className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 truncate">
                      {msg.name}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {msg.projectTitle || msg.subject || msg.email}
                    </p>
                  </div>
                  <span className="shrink-0 px-2 py-0.5 rounded-full text-[10.5px] font-medium bg-slate-100 text-slate-700">
                    {msg.status || 'New'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Portfolio Projects */}
        <div className="rounded-xl bg-white border border-slate-200/80 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              Portfolio Projects
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="text-xs font-medium text-violet-600 hover:text-violet-700 cursor-pointer"
            >
              Manage all &rarr;
            </button>
          </div>
          {loading ? (
            <div className="p-8 text-center text-xs text-slate-400">
              Loading projects...
            </div>
          ) : topProjects.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              No projects found.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {topProjects.map((proj) => (
                <div
                  key={proj._id}
                  className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={proj.imageUrl}
                      alt={proj.title}
                      className="w-9 h-7 rounded object-cover bg-slate-100 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-900 truncate">
                        {proj.title}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {proj.category} • {proj.year || '2026'}
                      </p>
                    </div>
                  </div>
                  {proj.featured && (
                    <span className="shrink-0 px-2 py-0.5 rounded-full text-[10.5px] font-medium bg-violet-50 text-violet-700">
                      Featured
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
