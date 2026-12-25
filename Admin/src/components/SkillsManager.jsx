import React, { useState, useEffect } from 'react';
import { Award, Plus, Trash2 } from 'lucide-react';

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
    } catch (e) {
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
    } catch (e) {
      alert('Delete failed');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Skills & Tech Stack</h2>
        <p className="text-sm text-slate-400 mt-1">
          Manage technical proficiencies displayed on the public portfolio.
        </p>
      </div>

      {/* Add Skill Form */}
      <form
        onSubmit={handleAdd}
        className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-wrap items-end gap-4"
      >
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Skill Name
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Docker, GraphQL, Redis"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="w-44">
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
          >
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Database">Database</option>
            <option value="Tools">Tools</option>
          </select>
        </div>

        <div className="w-32">
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Proficiency %
          </label>
          <input
            type="number"
            min="10"
            max="100"
            value={proficiency}
            onChange={(e) => setProficiency(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add Skill</span>
        </button>
      </form>

      {/* Skills list */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        {loading ? (
          <div className="py-12 text-center text-sm text-slate-400">Loading skills...</div>
        ) : skills.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-400">
            No skills in database. Add one above or run `npm run seed` in Backend!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {skills.map((skill) => (
              <div
                key={skill._id}
                className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between"
              >
                <div>
                  <div className="font-semibold text-white text-sm">{skill.name}</div>
                  <div className="text-xs text-slate-400">
                    {skill.category} • {skill.proficiency}%
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(skill._id)}
                  className="p-1 text-rose-400 hover:bg-rose-500/10 rounded"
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
