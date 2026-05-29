import React, { useMemo, useState } from 'react';
import { getPortfolioData } from '../../../lib/portfolioData';
import { setPortfolioOverrides } from '../../../lib/storage';

export default function SkillsEditor() {
  const { skills } = getPortfolioData();
  const [raw, setRaw] = useState(() => JSON.stringify(skills || [], null, 2));

  const preview = useMemo(() => {
    try {
      return JSON.parse(raw);
    } catch {
      return skills;
    }
  }, [raw, skills]);

  function save() {
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      alert('Invalid JSON for skills');
      return;
    }

    if (!Array.isArray(parsed)) {
      alert('Skills must be an array');
      return;
    }

    setPortfolioOverrides({ skills: parsed });
    alert('Skills updated');
  }

  const [groups, setGroups] = useState(() => skills || []);

  React.useEffect(() => {
    setGroups(skills || []);
  }, []);

  function updateGroup(idx, patch) {
    setGroups((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], ...patch };
      return next;
    });
  }

  function removeGroup(idx) {
    setGroups((prev) => prev.filter((_, i) => i !== idx));
  }

  function saveAll() {
    setPortfolioOverrides({ skills: groups });
    alert('Skills updated');
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-white text-2xl font-bold mb-1">Skills</h3>
        <p className="text-secondary text-sm">Add/edit skill groups and items (no JSON).</p>
      </div>

      <div className="space-y-4">
        {groups.length === 0 ? (
          <div className="text-secondary">No skills yet.</div>
        ) : (
          groups.map((g, idx) => (
            <div key={idx} className="bg-black/20 border border-white/10 rounded-2xl p-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-white font-medium">Group name</span>
                  <input
                    value={g.name || ''}
                    onChange={(e) => updateGroup(idx, { name: e.target.value })}
                    className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
                  />
                </label>
                <label className="block">
                  <span className="text-white font-medium">Items (comma separated)</span>
                  <input
                    value={(g.items || []).join(', ')}
                    onChange={(e) => {
                      const items = e.target.value
                        .split(',')
                        .map((t) => t.trim())
                        .filter(Boolean);
                      updateGroup(idx, { items });
                    }}
                    className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
                  />
                </label>
              </div>

              <div className="mt-4">
                <button
                  onClick={() => removeGroup(idx)}
                  className="bg-red-500/20 border border-red-500/40 hover:bg-red-500/30 text-red-200 font-bold py-2 px-4 rounded-lg transition-colors"
                >
                  Delete group
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <button
        onClick={() => setGroups((prev) => [...prev, { name: '', items: [] }])}
        className="bg-accent text-primary font-bold py-3 px-4 rounded-lg hover:bg-sky-400 transition-all"
      >
        + Add Skill Group
      </button>

      <div className="pt-2">
        <button
          onClick={saveAll}
          className="bg-accent text-primary font-bold py-3 px-4 rounded-lg hover:bg-sky-400 transition-all w-full"
        >
          Save All Skills
        </button>
      </div>
    </div>
  );
}

