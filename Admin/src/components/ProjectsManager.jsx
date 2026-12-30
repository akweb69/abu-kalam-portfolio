import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Trash2, Edit, X, Building2, Search } from 'lucide-react';

const PROJECT_CATEGORIES = [
  'E-Commerce',
  'Full-Stack',
  'Web Apps',
  'SaaS',
  'Landing Page',
  'Dropshipping',
  'Gaming',
  'Course Selling',
  'Inventory Management',
  'Real Estate & Booking',
  'FinTech & Crypto',
  'AI & Custom Web',
];

const EMPTY_FORM = {
  title: '',
  description: '',
  category: 'E-Commerce',
  year: '2026',
  client: '',
  domain: '',
  order: '',
  metrics: '',
  challenge: '',
  solution: '',
  keyFeatures: '',
  tags: '',
  liveUrl: '',
  githubUrl: 'https://github.com/akweb69',
  imageUrl: '',
  featured: true,
};

export default function ProjectsManager() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/projects');
      const data = await res.json();
      if (data.success) {
        setProjects(data.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      if (
        filterCategory !== 'All' &&
        p.category?.toLowerCase() !== filterCategory.toLowerCase()
      ) {
        return false;
      }
      if (!q) return true;
      return (
        p.title?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.client?.toLowerCase().includes(q)
      );
    });
  }, [projects, searchQuery, filterCategory]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const openCreateModal = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setShowModal(true);
  };

  const openEditModal = (proj) => {
    setEditingId(proj._id);
    setFormData({
      title: proj.title || '',
      description: proj.description || '',
      category: proj.category || 'E-Commerce',
      year: proj.year || '2026',
      client: proj.client || '',
      domain: proj.domain || '',
      order: proj.order ?? '',
      metrics: proj.metrics || '',
      challenge: proj.challenge || '',
      solution: proj.solution || '',
      keyFeatures: Array.isArray(proj.keyFeatures)
        ? proj.keyFeatures.join(', ')
        : proj.keyFeatures || '',
      tags: Array.isArray(proj.tags) ? proj.tags.join(', ') : proj.tags || '',
      liveUrl: proj.liveUrl === '#inquire' ? '' : proj.liveUrl || '',
      githubUrl: proj.githubUrl || 'https://github.com/akweb69',
      imageUrl: proj.imageUrl || '',
      featured: Boolean(proj.featured),
    });
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const url = editingId ? `/api/projects/${editingId}` : '/api/projects';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setShowModal(false);
        setEditingId(null);
        setFormData(EMPTY_FORM);
        loadProjects();
      } else {
        alert(data.message || 'Error saving project');
      }
    } catch {
      alert('Failed to connect to backend server');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project from MongoDB Atlas?')) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setProjects((prev) => prev.filter((p) => p._id !== id));
      } else {
        alert(data.message);
      }
    } catch {
      alert('Delete failed');
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Projects ({projects.length})
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Create, edit, and order portfolio projects synced directly with MongoDB Atlas.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-semibold text-xs transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      {/* Compact Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white border border-slate-200/80 p-3.5 rounded-xl">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, client, or category..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-violet-500"
          />
        </div>

        <div className="flex items-center gap-3">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium focus:outline-none focus:border-violet-500"
          >
            <option value="All">All Categories ({projects.length})</option>
            {PROJECT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            {filteredProjects.length} shown
          </span>
        </div>
      </div>

      {/* Clean Light Table */}
      <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-xs text-slate-400">
            Loading projects from MongoDB Atlas...
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-xs">
            No matching projects found.
          </div>
        ) : (
          <div className="overflow-x-auto max-h-[650px]">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200/80">
                <tr className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3">#</th>
                  <th className="px-5 py-3">Project &amp; Client</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Metrics</th>
                  <th className="px-5 py-3">Stack</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProjects.map((proj, idx) => (
                  <tr key={proj._id || idx} className="hover:bg-slate-50/70 transition">
                    <td className="px-5 py-3.5 font-mono text-xs text-violet-600 font-semibold tabular-nums">
                      {proj.index || String(idx + 1).padStart(2, '0')}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {proj.imageUrl && (
                          <img
                            src={proj.imageUrl}
                            alt={proj.title}
                            loading="lazy"
                            className="w-11 h-8 rounded-md object-cover border border-slate-200 shrink-0 bg-slate-100"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-900 text-xs sm:text-sm truncate max-w-xs">
                            {proj.title}
                          </div>
                          {proj.client && (
                            <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                              <Building2 className="w-3 h-3 text-slate-400" />
                              <span>
                                {proj.client} • {proj.year || '2026'}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-violet-50 border border-violet-200/70 text-[11px] font-medium text-violet-700 whitespace-nowrap">
                        {proj.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-600 max-w-[180px] truncate">
                      {proj.metrics || 'Production Build'}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-wrap gap-1 max-w-[200px]">
                        {(proj.tags || []).slice(0, 3).map((t, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded bg-slate-100 text-[10.5px] font-medium text-slate-600"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openEditModal(proj)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-violet-600 hover:bg-violet-50 transition mr-1 cursor-pointer"
                        title="Edit project"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(proj._id)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                        title="Delete project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Light Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl p-6 shadow-xl relative my-auto max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
              <h3 className="font-bold text-base sm:text-lg text-slate-900">
                {editingId ? 'Edit Project' : 'Add New Project'}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
                  >
                    {PROJECT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Client Name
                  </label>
                  <input
                    type="text"
                    name="client"
                    placeholder="e.g. Amader Bazar"
                    value={formData.client}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Impact Metrics
                  </label>
                  <input
                    type="text"
                    name="metrics"
                    placeholder="+168% Conversion • 0.3s Load"
                    value={formData.metrics}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Year
                  </label>
                  <input
                    type="text"
                    name="year"
                    value={formData.year}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Description *
                </label>
                <textarea
                  name="description"
                  required
                  rows="3"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Key Features (comma separated)
                  </label>
                  <input
                    type="text"
                    name="keyFeatures"
                    placeholder="One-Page Checkout, Courier API, CAPI"
                    value={formData.keyFeatures}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tech Stack Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    name="tags"
                    placeholder="React, Node.js, MongoDB, Tailwind"
                    value={formData.tags}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Preview Image URL
                  </label>
                  <input
                    type="url"
                    name="imageUrl"
                    placeholder="https://images.unsplash.com/..."
                    value={formData.imageUrl}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Browser Bar Domain (Optional)
                  </label>
                  <input
                    type="text"
                    name="domain"
                    placeholder="e.g. amaderbazarshop.com"
                    value={formData.domain}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Live Website URL
                  </label>
                  <input
                    type="url"
                    name="liveUrl"
                    placeholder="https://example.com"
                    value={formData.liveUrl}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    GitHub Repository URL
                  </label>
                  <input
                    type="url"
                    name="githubUrl"
                    placeholder="https://github.com/akweb69/..."
                    value={formData.githubUrl}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    name="order"
                    min="1"
                    placeholder="1"
                    value={formData.order}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Challenge (Case Study)
                  </label>
                  <textarea
                    name="challenge"
                    rows="2"
                    placeholder="What problem existed?"
                    value={formData.challenge}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Solution (Case Study)
                  </label>
                  <textarea
                    name="solution"
                    rows="2"
                    placeholder="How did you solve it?"
                    value={formData.solution}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500 resize-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="featured"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleInputChange}
                  className="rounded text-violet-600 focus:ring-0"
                />
                <label htmlFor="featured" className="text-xs text-slate-700 font-medium">
                  Mark as Featured Project
                </label>
              </div>

              <div className="flex justify-end gap-2.5 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition disabled:opacity-50 cursor-pointer"
                >
                  {saving ? 'Saving...' : editingId ? 'Update Project' : 'Save Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
