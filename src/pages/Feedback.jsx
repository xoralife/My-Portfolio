import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { addFeedback } from '../lib/storage';

function getInitialFromEmail(email) {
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

export default function Feedback() {
  const [form, setForm] = useState({ name: '', email: '', message: '', rating: 5 });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const record = {
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        name: form.name.trim() || '',
        email: form.email.trim(),
        message: form.message,
        rating: Number(form.rating),
        createdAt: new Date().toISOString(),
      };
      addFeedback(record);
      alert('Thanks! Feedback saved.');
      setForm({ name: '', email: '', message: '', rating: 5 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-10">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h2 className="text-4xl font-bold text-white mb-6 border-b border-white/10 pb-4">Feedback</h2>

        <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-white font-medium">Name (optional)</span>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="text-white font-medium">Gmail / Email</span>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
                placeholder="you@gmail.com"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-white font-medium">Rating</span>
            <select
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: e.target.value })}
              className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n} className="bg-primary">
                  {n} Star{n > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-white font-medium">Message</span>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent resize-none"
              placeholder="Write your feedback..."
            />
          </label>

          <button
            disabled={loading}
            className="bg-accent py-3 px-6 rounded-lg text-primary font-bold hover:bg-sky-400 transition-all disabled:opacity-60"
            type="submit"
          >
            {loading ? 'Saving...' : 'Submit Feedback'}
          </button>

          <div className="text-secondary text-xs">
            Profile image shown in admin comes from Gmail email (Gravatar).
          </div>
        </form>
      </motion.div>
    </section>
  );
}

