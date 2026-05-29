import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isAdminAuthed, setAdminAuthed } from '../../lib/storage';

import AboutEditor from './Sections/AboutEditor';
import SkillsEditor from './Sections/SkillsEditor';
import ProjectsEditor from './Sections/ProjectsEditor';
import ExperienceEditor from './Sections/ExperienceEditor';
import ContactEditor from './Sections/ContactEditor';
import MessageInbox from './MessageInbox';
import FeedbackEditor from './Sections/FeedbackEditor';

const PIN_KEY = 'portfolio_admin_pin_autoset_v1';

function getStoredPin() {
  // You can set your PIN once by defining it in localStorage in developer tools.
  // Default PIN: 1234
  try {
    const raw = localStorage.getItem(PIN_KEY);
    if (!raw) return '1234';
    return raw;
  } catch {
    return '1234';
  }
}

export default function Admin() {
  const navigate = useNavigate();
  const [authed, setAuthed] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('about');

  useEffect(() => {
    setAuthed(isAdminAuthed());
  }, []);

  const tabs = useMemo(
    () => [
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'experience', label: 'Experience' },
      { id: 'contact', label: 'Contact' },
      { id: 'messages', label: 'Messages' },
      { id: 'feedback', label: 'Feedback' },
    ],
    []
  );

  function handleLogin(e) {
    e.preventDefault();
    const expected = getStoredPin();
    if (pin.trim() === expected) {
      setAdminAuthed(true);
      setAuthed(true);
      setError('');
      setPin('');
      return;
    }
    setError('Wrong PIN');
  }

  function handleLogout() {
    setAdminAuthed(false);
    setAuthed(false);
    navigate('/');
  }

  if (!authed) {
    return (
      <section className="py-10">
        <div className="max-w-2xl mx-auto p-8 bg-white/5 border border-white/10 rounded-2xl">
          <h2 className="text-3xl font-bold text-white mb-6">Admin Login</h2>
          <p className="text-secondary mb-6">
            This is a localStorage-based admin gate (for your browser). Default PIN: <span className="text-accent font-bold">1234</span>
          </p>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <label className="flex flex-col gap-2">
              <span className="text-white font-medium">Enter PIN</span>
              <input
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                type="password"
                inputMode="numeric"
                className="bg-white/5 border border-white/10 py-3 px-4 rounded-lg text-white outline-none focus:border-accent"
                placeholder="PIN"
                required
              />
            </label>
            {error ? <div className="text-red-400 text-sm">{error}</div> : null}
            <button className="bg-accent py-3 px-6 rounded-lg text-primary font-bold hover:bg-sky-400 transition-all" type="submit">
              Login
            </button>
          </form>

          <div className="mt-6">
            <Link to="/" className="text-white/60 hover:text-white transition-colors text-sm">
              Back to portfolio
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Portfolio Admin Panel</h2>
          <button
            onClick={handleLogout}
            className="border border-white/20 hover:bg-white/5 text-white font-bold py-2 px-4 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={
                activeTab === t.id
                  ? 'bg-accent text-primary font-bold py-2 px-4 rounded-lg'
                  : 'bg-white/5 border border-white/10 hover:border-accent/30 text-white/80 font-medium py-2 px-4 rounded-lg transition-colors'
              }
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          {activeTab === 'about' ? <AboutEditor /> : null}
          {activeTab === 'skills' ? <SkillsEditor /> : null}
          {activeTab === 'projects' ? <ProjectsEditor /> : null}
          {activeTab === 'experience' ? <ExperienceEditor /> : null}
          {activeTab === 'contact' ? <ContactEditor /> : null}
          {activeTab === 'messages' ? <MessageInbox /> : null}
          {activeTab === 'feedback' ? <FeedbackEditor /> : null}
          
        </div>
      </div>
    </section>
  );
}

