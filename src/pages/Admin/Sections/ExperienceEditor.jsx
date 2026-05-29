import React, { useMemo, useState } from 'react';
import { getPortfolioData } from '../../../lib/portfolioData';
import { setPortfolioOverrides } from '../../../lib/storage';

export default function ExperienceEditor() {
  const { experiences } = getPortfolioData();
  const [raw, setRaw] = useState(() => JSON.stringify(experiences || [], null, 2));

  const preview = useMemo(() => {
    try {
      return JSON.parse(raw);
    } catch {
      return experiences;
    }
  }, [raw, experiences]);

  function save() {
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      alert('Invalid JSON for experience');
      return;
    }

    if (!Array.isArray(parsed)) {
      alert('Experience must be an array');
      return;
    }

    setPortfolioOverrides({ experiences: parsed });
    alert('Experience updated');
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-white text-2xl font-bold mb-1">Experience</h3>
        <p className="text-secondary text-sm">Add/edit timeline entries (no JSON).</p>
      </div>

      <div className="space-y-4">
        {(experiences || []).length === 0 ? (
          <div className="text-secondary">No experience entries.</div>
        ) : (
          (experiences || []).map((exp, idx) => (
            <div key={idx} className="bg-black/20 border border-white/10 rounded-2xl p-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-white font-medium">Date</span>
                  <input
                    value={exp.date || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPortfolioOverrides({
                        experiences: experiences.map((x, i) => (i === idx ? { ...x, date: val } : x)),
                      });
                    }}
                    className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
                  />
                </label>
                <label className="block">
                  <span className="text-white font-medium">Company</span>
                  <input
                    value={exp.company || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPortfolioOverrides({
                        experiences: experiences.map((x, i) => (i === idx ? { ...x, company: val } : x)),
                      });
                    }}
                    className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
                  />
                </label>
                <label className="block md:col-span-2">
                  <span className="text-white font-medium">Title</span>
                  <input
                    value={exp.title || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPortfolioOverrides({
                        experiences: experiences.map((x, i) => (i === idx ? { ...x, title: val } : x)),
                      });
                    }}
                    className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
                  />
                </label>
                <label className="block md:col-span-2">
                  <span className="text-white font-medium">Description</span>
                  <textarea
                    value={exp.description || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPortfolioOverrides({
                        experiences: experiences.map((x, i) => (i === idx ? { ...x, description: val } : x)),
                      });
                    }}
                    rows={3}
                    className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
                  />
                </label>
              </div>

              <div className="mt-4 flex gap-2 flex-wrap">
                <button
                  onClick={() => {
                    const next = experiences.filter((_, i) => i !== idx);
                    setPortfolioOverrides({ experiences: next });
                    alert('Deleted');
                  }}
                  className="bg-red-500/20 border border-red-500/40 hover:bg-red-500/30 text-red-200 font-bold py-2 px-4 rounded-lg transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <button
        onClick={() => {
          const next = [
            ...(experiences || []),
            { date: '', title: '', company: '', description: '' },
          ];
          setPortfolioOverrides({ experiences: next });
          alert('Added new experience');
        }}
        className="bg-accent text-primary font-bold py-3 px-4 rounded-lg hover:bg-sky-400 transition-all w-full"
      >
        + Add Experience Entry
      </button>
    </div>
  );
}

