import React, { useEffect, useMemo, useState } from 'react';
import { getFeedback, clearFeedback, deleteFeedback } from '../../../lib/storage';


function getInitials(email) {
  if (!email) return '';
  return email
    .split('@')[0]
    .replace(/[^a-zA-Z0-9]/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join('');
}

function gravatarUrl(email, size = 64) {

  // Note: we don't compute MD5 here to keep the editor simple.
  // If an email is valid, browser may not show an avatar; initials fallback will work.
  // Returning empty src keeps broken images hidden by onError.
  return email ? `https://www.gravatar.com/avatar/?s=${size}&d=identicon` : '';
}


function fallbackInitials(email) {
  if (!email) return '';
  return email
    .split('@')[0]
    .replace(/[^a-zA-Z0-9]/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join('');
}



export default function FeedbackEditor() {
  const [feedback, setFeedback] = useState(() => getFeedback());

  useEffect(() => {
    const onUpdated = () => {
      setFeedback(getFeedback());
    };

    window.addEventListener('portfolio_feedback_updated', onUpdated);
    return () => window.removeEventListener('portfolio_feedback_updated', onUpdated);
  }, []);


  const sorted = useMemo(() => {
    return [...feedback].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  }, [feedback]);

  function refresh() {
    setFeedback(getFeedback());
  }

  function handleDelete(id) {
    if (!confirm('Delete this feedback entry?')) return;
    deleteFeedback(id);
    refresh();
  }

  function handleClear() {
    if (!confirm('Clear all saved feedback?')) return;
    clearFeedback();
    refresh();
  }

  return (
    <div>
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h3 className="text-white text-2xl font-bold">Feedback</h3>
          <p className="text-secondary text-sm mt-1">Saved from the Feedback section (localStorage).</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={refresh}
            className="bg-white/5 border border-white/10 hover:border-accent/30 text-white font-bold py-2 px-4 rounded-lg transition-colors"
          >
            Refresh
          </button>
          <button
            onClick={handleClear}
            className="bg-red-500/20 border border-red-500/40 hover:bg-red-500/30 text-red-200 font-bold py-2 px-4 rounded-lg transition-colors"
          >
            Clear All
          </button>
        </div>
      </div>

      {sorted.length === 0 ? (
        <div className="text-secondary">No feedback submitted yet.</div>
      ) : (
        <div className="space-y-4">
          {sorted.map((f, idx) => {
            const email = f.email || f.fromEmail || '';
            return (
              <div key={f.id || idx} className="bg-black/20 border border-white/10 rounded-xl p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Auto detect gmail profile photo using Gravatar (works for gmail too) */}
                    <img
                      src={gravatarUrl(email)}
                      alt="profile"
                      className="w-12 h-12 rounded-full border border-white/10 object-cover flex-none"
                      onError={(e) => {
                        // If gravatar fails, browser may show broken image; keep layout.
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    {(!email || !email.includes('@')) && (
                      <div className="w-12 h-12 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white font-bold">
                        {getInitials(email)}
                      </div>
                    )}

                    <div className="min-w-0">
                      <div className="text-white font-bold truncate">{f.name || 'Anonymous'}</div>
                      <div className="text-secondary text-sm break-all">{email}</div>
                    </div>
                  </div>

                  <div className="text-secondary text-xs whitespace-nowrap">{f.createdAt || ''}</div>
                </div>

                <div className="mt-3 text-secondary whitespace-pre-wrap">{f.message || f.text || ''}</div>
                {f.rating ? (
                  <div className="mt-2 text-accent font-bold text-sm">Rating: {f.rating}</div>
                ) : null}
                <button
                  onClick={() => handleDelete(f.id)}
                  className="mt-3 text-red-400 hover:text-red-300 text-sm border border-red-500/30 hover:border-red-400/50 rounded px-3 py-1 transition-colors"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

