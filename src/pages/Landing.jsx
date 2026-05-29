import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getPortfolioData } from '../lib/portfolioData';

import About from './About';
import Projects from './Projects';
import Experience from './Experience';
import Contact from './Contact';
import { addFeedback, getFeedback } from '../lib/storage';


function FeedbackForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '', rating: 5 });
  const [loading, setLoading] = useState(false);

  function validateEmail(val) {
    return /.+@.+\..+/.test(String(val || ''));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateEmail(form.email)) {
      alert('Please enter a valid email.');
      return;
    }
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
      setForm({ name: '', email: '', message: '', rating: 5 });
      alert('Thanks! Feedback saved.');
    } finally {
      setLoading(false);
    }
  }

  return (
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
          <span className="text-white font-medium">Email</span>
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
    </form>
  );
}

export default function Landing() {
  const { heroContent } = getPortfolioData();
  const [feedbackList, setFeedbackList] = useState(() => getFeedback());

  useEffect(() => {
    const onUpdated = () => setFeedbackList(getFeedback());
    window.addEventListener('portfolio_feedback_updated', onUpdated);
    return () => window.removeEventListener('portfolio_feedback_updated', onUpdated);
  }, []);


  return (
    <div>
      {/* Hero */}
      <section className="relative w-full h-[85vh] flex items-center justify-start">
        <div className="max-w-4xl">
          {/* Animated Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h1 className="text-5xl sm:text-7xl font-extrabold text-white leading-tight">
              Hi, I'm <span className="text-accent">{heroContent.name}</span>
            </h1>
          </motion.div>

          {/* Animated Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="mt-6 text-secondary text-lg sm:text-2xl max-w-2xl leading-relaxed"
          >
            {heroContent.subtitle}
          </motion.p>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 flex gap-4"
          >
            <a
              href="#projects"
              className="bg-accent hover:bg-sky-400 text-primary font-bold py-4 px-8 rounded-lg transition-all duration-300 shadow-lg shadow-accent/20"
            >
              {heroContent.cta}
            </a>

            <a
              href="#contact"
              className="border border-white/20 hover:bg-white/5 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Years of Experience Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 flex items-center gap-4 border-l-2 border-accent pl-6"
          >
            <span className="text-4xl font-bold text-white">2+</span>
            <span className="text-secondary uppercase tracking-widest text-sm">
              Years of Engineering <br /> Architecture
            </span>
          </motion.div>
        </div>
      </section>

      {/* Sections */}
      <div id="about">
        <About />
      </div>
      <div id="projects">
        <Projects />
      </div>
      <div id="experience">
        <Experience />
      </div>
      <div id="contact">
        <Contact />
      </div>

      {/* Feedback */}
      <div id="feedback" className="pt-10">
        <div className="text-4xl font-bold text-white mb-6 border-b border-white/10 pb-4">Feedback</div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Feedback form */}
          <div>
            <FeedbackForm />
          </div>
          {/* Right: Submitted feedback list */}
          <div className="space-y-4">
            {feedbackList.length === 0 ? (
              <div className="text-secondary">No feedback submitted yet.</div>
            ) : (
              feedbackList.map((f, idx) => (
                <div key={f.id || idx} className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-white font-bold truncate">{f.name || 'Anonymous'}</div>
                      <div className="text-secondary text-sm">{f.email || ''}</div>
                    </div>
                    <div className="text-secondary text-xs whitespace-nowrap">{f.createdAt ? new Date(f.createdAt).toLocaleDateString() : ''}</div>
                  </div>
                  <div className="mt-3 text-secondary whitespace-pre-wrap">{f.message || ''}</div>
                  {f.rating ? (
                    <div className="mt-2 text-accent font-bold text-sm">Rating: {f.rating}</div>
                  ) : null}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick admin link (optional) */}
      <div className="py-6 flex justify-center">
        <Link
          to="/admin"
          className="text-white/60 hover:text-white text-sm border border-white/10 rounded-full px-4 py-2"
        >
          Admin Panel
        </Link>
      </div>
    </div>
  );
}

