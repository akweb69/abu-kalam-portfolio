import React, { useState, useEffect } from 'react';
import {
  Mail,
  Trash2,
  Clock,
  Phone,
  Building2,
  DollarSign,
  Calendar,
  FolderGit2,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';

const STATUS_OPTIONS = ['New', 'Contacted', 'In Progress', 'Completed'];

const STATUS_BADGE_STYLES = {
  New: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  Contacted: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  'In Progress': 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  Completed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
};

export default function MessagesViewer() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');

  const loadMessages = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/messages');
      const data = await res.json();
      if (data.success) {
        setMessages(data.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`/api/messages/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, read: true }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) =>
          prev.map((m) => (m._id === id ? { ...m, status: newStatus, read: true } : m))
        );
      }
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this client inquiry from MongoDB Atlas?')) return;
    try {
      const res = await fetch(`/api/messages/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) => prev.filter((m) => m._id !== id));
      }
    } catch (err) {
      alert('Delete failed');
    }
  };

  const filteredMessages =
    statusFilter === 'All'
      ? messages
      : messages.filter((m) => (m.status || 'New') === statusFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Client Project Inquiries &amp; Live Link Requests
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Manage client leads submitted from Project Details Modals and the Contact Form in MongoDB Atlas.
          </p>
        </div>

        <button
          onClick={loadMessages}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Leads</span>
        </button>
      </div>

      {/* Status Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {['All', ...STATUS_OPTIONS].map((st) => {
          const count =
            st === 'All'
              ? messages.length
              : messages.filter((m) => (m.status || 'New') === st).length;
          return (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
                statusFilter === st
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <span>{st}</span>
              <span className="px-1.5 py-0.5 rounded-full bg-black/30 text-[10px]">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        {loading ? (
          <div className="py-14 text-center text-sm text-slate-400">
            Loading client inquiries from MongoDB Atlas...
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="py-14 text-center text-sm text-slate-400">
            No client inquiries found in this view. Click any Project&apos;s Live Link on the FrontEnd to test!
          </div>
        ) : (
          <div className="space-y-5">
            {filteredMessages.map((msg) => {
              const currentStatus = msg.status || 'New';
              return (
                <div
                  key={msg._id}
                  className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/70 hover:border-indigo-500/40 transition space-y-4"
                >
                  {/* Top Row: Client Info + Status Selector + Delete */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-700/60">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-bold text-white text-lg">{msg.name}</span>
                      <a
                        href={`mailto:${msg.email}`}
                        className="text-xs font-mono text-indigo-300 bg-indigo-500/15 px-3 py-1 rounded-lg border border-indigo-500/30 hover:underline"
                      >
                        {msg.email}
                      </a>
                      {msg.phone && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-300 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/25">
                          <Phone className="w-3.5 h-3.5" />
                          <span>{msg.phone}</span>
                        </span>
                      )}
                      {msg.company && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-300 bg-slate-700/60 px-3 py-1 rounded-lg">
                          <Building2 className="w-3.5 h-3.5 text-slate-400" />
                          <span>{msg.company}</span>
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                          STATUS_BADGE_STYLES[currentStatus] || STATUS_BADGE_STYLES.New
                        }`}
                      >
                        {currentStatus}
                      </span>

                      <select
                        value={currentStatus}
                        onChange={(e) => handleStatusChange(msg._id, e.target.value)}
                        className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        aria-label="Update Inquiry Status"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            Mark: {opt}
                          </option>
                        ))}
                      </select>

                      <button
                        onClick={() => handleDelete(msg._id)}
                        className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/15 transition"
                        title="Delete inquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Metadata Chips: Project Requested, Budget, Timeline, Timestamp */}
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    {msg.projectTitle && (
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-200 font-medium">
                        <FolderGit2 className="w-4 h-4 text-purple-400" />
                        <span>Project: {msg.projectTitle}</span>
                        {msg.projectCategory && (
                          <span className="px-2 py-0.5 rounded bg-purple-500/30 text-[10px] font-mono uppercase">
                            {msg.projectCategory}
                          </span>
                        )}
                      </div>
                    )}

                    {msg.budget && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-200 font-mono">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Budget: {msg.budget}</span>
                      </div>
                    )}

                    {msg.timeline && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-200 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Timeline: {msg.timeline}</span>
                      </div>
                    )}

                    <span className="inline-flex items-center gap-1 text-slate-400 ml-auto font-mono text-[11px]">
                      <Clock className="w-3.5 h-3.5" />
                      {new Date(msg.createdAt).toLocaleString()}
                    </span>
                  </div>

                  {/* Message Content */}
                  <div className="text-sm text-slate-200 bg-slate-900/80 p-4 rounded-xl border border-slate-800 leading-relaxed whitespace-pre-wrap">
                    <div className="text-xs font-mono text-slate-400 mb-1.5 uppercase">
                      {msg.subject || 'Client Requirements'}
                    </div>
                    {msg.message}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
