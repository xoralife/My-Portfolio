import React, { useMemo, useState } from 'react';
import { addMessage, clearMessages, getMessages } from '../../lib/storage';

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

export default function MessageInbox() {
  const [messages, setMessages] = useState(() => getMessages());

  const sorted = useMemo(() => {
    return [...messages].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  }, [messages]);

  function refresh() {
    setMessages(getMessages());
  }

  function handleClear() {
    if (!confirm('Clear all saved messages?')) return;
    clearMessages();
    refresh();
  }

  return (
    <div>
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h3 className="text-white text-2xl font-bold">Messages</h3>
          <p className="text-secondary text-sm mt-1">Saved from your Contact form submissions (localStorage).</p>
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
        <div className="text-secondary">No messages saved yet.</div>
      ) : (
        <div className="space-y-4">
          {sorted.map((m) => (
            <div key={m.id} className="bg-black/20 border border-white/10 rounded-xl p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-white font-bold">{m.name || 'Anonymous'}</div>
                  <div className="text-secondary text-sm break-all">{m.email || ''}</div>
                </div>
                <div className="text-secondary text-xs whitespace-nowrap">{formatDate(m.createdAt)}</div>
              </div>
              <div className="mt-3 text-secondary whitespace-pre-wrap">{m.message}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

