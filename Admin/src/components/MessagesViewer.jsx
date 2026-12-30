import React, { useState, useEffect } from 'react';
import {
  Trash2,
  Clock,
  Phone,
  Building2,
  DollarSign,
  Calendar,
  FolderGit2,
  RefreshCw,
} from 'lucide-react';

const STATUS_OPTIONS = ['New', 'Contacted', 'In Progress', 'Completed'];

const STATUS_BADGE_STYLES = {
  New: 'bg-violet-50 text-violet-700 border-violet-200',
  Contacted: 'bg-amber-50 text-amber-700 border-amber-200',
  'In Progress': 'bg-sky-50 text-sky-700 border-sky-200',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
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
    } catch {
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
    } catch {
      alert('Delete failed');
    }
  };

  const filteredMessages =
    statusFilter === 'All'
      ? messages
      : messages.filter((m) => (m.status || 'New') === statusFilter);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Inquiries &amp; Leads
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Manage client inquiries submitted from Project Case Studies and the Contact Modal.
          </p>
        </div>

        <button
          type="button"
          onClick={loadMessages}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 transition cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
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
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-2 cursor-pointer ${
                statusFilter === st
                  ? 'bg-violet-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>{st}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] tabular-nums ${
                  statusFilter === st
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="bg-white border border-slate-200/80 rounded-xl p-5">
        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">
            Loading client inquiries from MongoDB Atlas...
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-400">
            No client inquiries found in this view.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMessages.map((msg) => {
              const currentStatus = msg.status || 'New';
              return (
                <div
                  key={msg._id}
                  className="p-5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:border-violet-200 transition space-y-3.5"
                >
                  {/* Top Row */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-200/70">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-bold text-slate-900 text-base">
                        {msg.name}
                      </span>
                      <a
                        href={`mailto:${msg.email}`}
                        className="text-xs font-mono text-violet-700 bg-violet-50 px-2.5 py-1 rounded-md border border-violet-200/70 hover:underline"
                      >
                        {msg.email}
                      </a>
                      {msg.phone && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/70">
                          <Phone className="w-3 h-3" />
                          <span>{msg.phone}</span>
                        </span>
                      )}
                      {msg.company && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 bg-white px-2.5 py-1 rounded-md border border-slate-200">
                          <Building2 className="w-3 h-3 text-slate-400" />
                          <span>{msg.company}</span>
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border ${
                          STATUS_BADGE_STYLES[currentStatus] || STATUS_BADGE_STYLES.New
                        }`}
                      >
                        {currentStatus}
                      </span>

                      <select
                        value={currentStatus}
                        onChange={(e) => handleStatusChange(msg._id, e.target.value)}
                        className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-violet-500"
                        aria-label="Update Inquiry Status"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            Mark: {opt}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => handleDelete(msg._id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                        title="Delete inquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Metadata Chips */}
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    {msg.projectTitle && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 font-medium">
                        <FolderGit2 className="w-3.5 h-3.5 text-violet-600" />
                        <span>{msg.projectTitle}</span>
                      </div>
                    )}

                    {msg.budget && (
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 font-mono text-[11px]">
                        <DollarSign className="w-3 h-3 text-emerald-600" />
                        <span>{msg.budget}</span>
                      </div>
                    )}

                    {msg.timeline && (
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 font-mono text-[11px]">
                        <Calendar className="w-3 h-3 text-sky-600" />
                        <span>{msg.timeline}</span>
                      </div>
                    )}

                    <span className="inline-flex items-center gap-1 text-slate-400 ml-auto font-mono text-[11px]">
                      <Clock className="w-3 h-3" />
                      {new Date(msg.createdAt).toLocaleString()}
                    </span>
                  </div>

                  {/* Message Body */}
                  <div className="text-xs sm:text-sm text-slate-700 bg-white p-4 rounded-lg border border-slate-200/70 leading-relaxed whitespace-pre-wrap">
                    <div className="text-[10.5px] font-mono text-slate-400 mb-1 uppercase">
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
