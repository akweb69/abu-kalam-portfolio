import React, { useState, useEffect } from 'react';
import { FolderGit2, Mail, Award } from 'lucide-react';

export default function DashboardOverview({ onNavigate }) {
  const [stats, setStats] = useState({
    projectsCount: 0,
    messagesCount: 0,
    skillsCount: 0,
    backendOnline: false,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const [projRes, msgRes, skillRes, healthRes] = await Promise.allSettled([
          fetch('/api/projects').then((r) => r.json()),
          fetch('/api/messages').then((r) => r.json()),
          fetch('/api/skills').then((r) => r.json()),
          fetch('/api/health').then((r) => r.json()),
        ]);

        setStats({
          projectsCount:
            projRes.status === 'fulfilled' && projRes.value.success
              ? projRes.value.count
              : 0,
          messagesCount:
            msgRes.status === 'fulfilled' && msgRes.value.success
              ? msgRes.value.count
              : 0,
          skillsCount:
            skillRes.status === 'fulfilled' && skillRes.value.success
              ? skillRes.value.count
              : 0,
          backendOnline:
            healthRes.status === 'fulfilled' && healthRes.value.status === 'ok',
        });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  const cards = [
    {
      title: 'Total Portfolio Projects',
      value: stats.projectsCount,
      icon: FolderGit2,
      tab: 'projects',
      color:
        'from-blue-500/20 to-indigo-500/20 border-blue-500/30 text-blue-400',
    },
    {
      title: 'Client Leads & Inquiries',
      value: stats.messagesCount,
      icon: Mail,
      tab: 'messages',
      color:
        'from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400',
    },
    {
      title: 'Skills Listed',
      value: stats.skillsCount,
      icon: Award,
      tab: 'skills',
      color:
        'from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          Abu Kalam Portfolio — System Overview
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Monitor your 12 portfolio projects and client inquiries synced with MongoDB Atlas.
        </p>
      </div>

      {/* Backend & DB Status Banner */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`w-3 h-3 rounded-full ${
              stats.backendOnline
                ? 'bg-emerald-400 animate-pulse'
                : 'bg-rose-500'
            }`}
          />
          <div>
            <span className="text-xs font-semibold text-slate-300">
              API &amp; MongoDB Atlas Status:{' '}
              {stats.backendOnline
                ? 'Online (Connected to Atlas Cluster0)'
                : 'Offline / Checking...'}
            </span>
            <p className="text-[11px] text-slate-500">
              Native MongoClient pool connected to `cluster0.oaguo.mongodb.net` (`myportfolio`)
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-800 text-indigo-300 border border-slate-700">
            MongoDB Atlas Native
          </span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              onClick={() => onNavigate(card.tab)}
              className="cursor-pointer p-6 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition hover:-translate-y-0.5 group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-slate-400">
                  {card.title}
                </span>
                <div
                  className={`p-2 rounded-xl bg-gradient-to-br ${card.color} border`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="text-3xl font-extrabold text-white">
                {loading ? '...' : card.value}
              </div>
              <span className="text-xs text-indigo-400 group-hover:underline mt-2 inline-block">
                Manage {card.tab} &rarr;
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
