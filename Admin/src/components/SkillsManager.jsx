import React, { useState, useEffect } from 'react';
import { Plus, Trash2 } from 'lucide-react';

export default function SkillsManager() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Frontend');
  const [proficiency, setProficiency] = useState(85);

  const loadSkills = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/skills');
      const data = await res.json();
      if (data.success) {
        setSkills(data.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      const res = await fetch('/api/skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, category, proficiency: Number(proficiency) }),
      });
      const data = await res.json();
      if (data.success) {
        setName('');
        loadSkills();
      }
    } catch {
      alert('Failed to add skill');
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/skills/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setSkills((prev) => prev.filter((s) => s._id !== id));
      }
    } catch {
      alert('Delete failed');
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Skills &amp; Tech Stack
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Manage technical proficiencies stored in MongoDB Atlas.
        </p>
      </div>

      {/* Add Skill Form */}
      <form
        onSubmit={handleAdd}
        className="p-4 rounded-xl bg-white border border-slate-200/80 flex flex-wrap items-end gap-3.5"
      >
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Skill Name
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Docker, GraphQL, Redis"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
          />
        </div>

        <div className="w-44">
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
          >
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Database">Database</option>
            <option value="Tools">Tools</option>
          </select>
        </div>

        <div className="w-32">
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Proficiency %
          </label>
          <input
            type="number"
            min="10"
            max="100"
            value={proficiency}
            onChange={(e) => setProficiency(e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-violet-500"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-semibold text-xs transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Skill</span>
        </button>
      </form>

      {/* Skills Grid */}
      <div className="bg-white border border-slate-200/80 rounded-xl p-5">
        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">
            Loading skills...
          </div>
        ) : skills.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-400">
            No skills in database. Add one above.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {skills.map((skill) => (
              <div
                key={skill._id}
                className="p-3.5 rounded-lg bg-slate-50/80 border border-slate-200/70 flex items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-slate-900 text-sm truncate">
                    {skill.name}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {skill.category} •{' '}
                    <span className="font-mono text-violet-700 font-semibold">
                      {skill.proficiency}%
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(skill._id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition cursor-pointer"
                  title="Delete skill"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
