import React, { useMemo, useState } from 'react';
import { getPortfolioData } from '../../../lib/portfolioData';
import { setPortfolioOverrides } from '../../../lib/storage';

function jsonSafeParse(s, fallback) {
  try {
    return JSON.parse(s);
  } catch {
    return fallback;
  }
}

export default function AboutEditor() {
  const { aboutContent } = getPortfolioData();

  const [biography, setBiography] = useState(aboutContent.biography || '');
  const [stats, setStats] = useState(aboutContent.stats || []);

  const [rawStats, setRawStats] = useState(() => JSON.stringify(aboutContent.stats || [], null, 2));

  const preview = useMemo(() => {
    return jsonSafeParse(rawStats, stats);
  }, [rawStats]);

  function apply() {
    const nextStats = jsonSafeParse(rawStats, stats);
    setPortfolioOverrides({
      aboutContent: {
        biography,
        stats: Array.isArray(nextStats) ? nextStats : [],
      },
    });
    alert('About updated');
  }

  function setExample() {
    const example = [
      { label: 'Internship Duration', value: '6 Months' },
      { label: 'Core Technologies', value: '12+' },
      { label: 'Projects Completed', value: '10+' },
    ];
    setBiography(aboutContent.biography || '');
    setRawStats(JSON.stringify(example, null, 2));
  }

  return (
    <div>
      <h3 className="text-white text-2xl font-bold mb-4">About</h3>

      <label className="block mb-3">
        <span className="text-white font-medium">Biography</span>
        <textarea
          value={biography}
          onChange={(e) => setBiography(e.target.value)}
          rows={8}
          className="mt-2 w-full bg-black/20 border border-white/10 rounded-xl text-white p-4 outline-none focus:border-accent"
        />
      </label>

      <label className="block mb-2">
        <span className="text-white font-medium">Stats (JSON)</span>
        <textarea
          value={rawStats}
          onChange={(e) => setRawStats(e.target.value)}
          rows={8}
          className="mt-2 w-full bg-black/20 border border-white/10 rounded-xl text-white p-4 outline-none focus:border-accent font-mono text-sm"
        />
      </label>

      <div className="bg-black/20 border border-white/10 rounded-xl p-4 mb-4">
        <div className="text-secondary text-sm mb-2">Preview</div>
        <pre className="text-secondary text-xs overflow-auto">{JSON.stringify(preview, null, 2)}</pre>
      </div>

      <div className="flex gap-2 flex-wrap">
        <button onClick={apply} className="bg-accent text-primary font-bold py-2 px-4 rounded-lg hover:bg-sky-400 transition-all">
          Save About
        </button>
        <button onClick={setExample} className="bg-white/5 border border-white/10 text-white font-bold py-2 px-4 rounded-lg hover:border-accent/50 transition-all">
          Reset sample
        </button>
      </div>
    </div>
  );
}

