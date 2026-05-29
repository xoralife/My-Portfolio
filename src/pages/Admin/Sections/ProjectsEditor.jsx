import React, { useMemo, useState } from 'react';
import { getPortfolioData } from '../../../lib/portfolioData';
import { setPortfolioOverrides } from '../../../lib/storage';

function uid() {
  return crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random());
}

export default function ProjectsEditor() {
  const { projects } = getPortfolioData();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [github, setGithub] = useState('');
  const [live, setLive] = useState('');
  const [image, setImage] = useState('');

  const [localProjects, setLocalProjects] = useState(() => (projects || []).map((p) => ({ ...p })));

  // Re-sync if defaults change (not expected often)
  React.useEffect(() => {
    setLocalProjects((projects || []).map((p) => ({ ...p })));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const normalizedProjects = useMemo(() => {
    return (localProjects || []).map((p) => ({
      ...p,
      tags: Array.isArray(p.tags) ? p.tags : typeof p.tags === 'string' ? p.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
    }));
  }, [localProjects]);

  function handleAdd() {
    if (!title.trim()) return alert('Title is required');

    const next = [
      {
        title: title.trim(),
        description: description.trim(),
        tags: tagsText
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        github: github.trim(),
        live: live.trim(),
        image: image.trim(),
        _id: uid(),
      },
      ...normalizedProjects,
    ];

    setLocalProjects(next);
    clearForm();
  }

  function clearForm() {
    setTitle('');
    setDescription('');
    setTagsText('');
    setGithub('');
    setLive('');
    setImage('');
  }

  function handleDelete(idx) {
    const next = [...localProjects];
    next.splice(idx, 1);
    setLocalProjects(next);
  }

  function handleUpdate(idx) {
    const p = normalizedProjects[idx];
    if (!p) return;

    setLocalProjects((prev) => {
      const next = [...prev];
      next[idx] = { ...p, _id: next[idx]?._id || p._id };
      return next;
    });
  }

  function handleSaveAll() {
    const cleaned = normalizedProjects.map(({ _id, ...rest }) => rest);
    setPortfolioOverrides({ projects: cleaned });
    alert('Projects updated');
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-white text-2xl font-bold mb-3">Projects</h3>
        <p className="text-secondary text-sm">Use inputs to add/update projects (no JSON editing).</p>
      </div>

      {/* Add Project */}
      <div className="bg-black/20 border border-white/10 rounded-2xl p-5">
        <h4 className="text-white font-bold text-xl mb-4">Add New Project</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-white font-medium">Title</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
              placeholder="Project title"
            />
          </label>

          <label className="block">
            <span className="text-white font-medium">Tags (comma separated)</span>
            <input
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
              placeholder="React, Node.js, MongoDB"
            />
          </label>

          <label className="block md:col-span-2">
            <span className="text-white font-medium">Description</span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
              placeholder="Short project description"
            />
          </label>

          <label className="block">
            <span className="text-white font-medium">GitHub URL</span>
            <input
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
              placeholder="https://github.com/..."
            />
          </label>

          <label className="block">
            <span className="text-white font-medium">Live URL</span>
            <input
              value={live}
              onChange={(e) => setLive(e.target.value)}
              className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
              placeholder="https://..."
            />
          </label>

          <label className="block md:col-span-2">
            <span className="text-white font-medium">Image URL</span>
            <input
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
              placeholder="https://images.unsplash.com/..."
            />
          </label>
        </div>

        <div className="mt-4 flex gap-3 flex-wrap">
          <button
            onClick={handleAdd}
            className="bg-accent text-primary font-bold py-2 px-4 rounded-lg hover:bg-sky-400 transition-all"
          >
            Add Project
          </button>
          <button
            onClick={clearForm}
            className="bg-white/5 border border-white/10 text-white font-bold py-2 px-4 rounded-lg hover:border-accent/50 transition-all"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Existing Projects List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h4 className="text-white font-bold text-xl">Existing Projects</h4>
          <button
            onClick={handleSaveAll}
            className="bg-accent text-primary font-bold py-2 px-4 rounded-lg hover:bg-sky-400 transition-all"
          >
            Save All
          </button>
        </div>

        {normalizedProjects.length === 0 ? (
          <div className="text-secondary">No projects. Add one above.</div>
        ) : (
          <div className="space-y-4">
            {normalizedProjects.map((p, idx) => (
              <div key={p._id || idx} className="bg-black/20 border border-white/10 rounded-2xl p-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="block md:col-span-2">
                    <span className="text-white font-medium">Title</span>
                    <input
                      value={p.title || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setLocalProjects((prev) => {
                          const next = [...prev];
                          next[idx] = { ...next[idx], title: val, _id: next[idx]._id };
                          return next;
                        });
                      }}
                      className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
                    />
                  </label>

                  <label className="block">
                    <span className="text-white font-medium">Tags</span>
                    <input
                      value={(p.tags || []).join(', ')}
                      onChange={(e) => {
                        const tags = e.target.value
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean);
                        setLocalProjects((prev) => {
                          const next = [...prev];
                          next[idx] = { ...next[idx], tags, _id: next[idx]._id };
                          return next;
                        });
                      }}
                      className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
                    />
                  </label>

                  <label className="block">
                    <span className="text-white font-medium">GitHub</span>
                    <input
                      value={p.github || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setLocalProjects((prev) => {
                          const next = [...prev];
                          next[idx] = { ...next[idx], github: val, _id: next[idx]._id };
                          return next;
                        });
                      }}
                      className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
                    />
                  </label>

                  <label className="block">
                    <span className="text-white font-medium">Live</span>
                    <input
                      value={p.live || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setLocalProjects((prev) => {
                          const next = [...prev];
                          next[idx] = { ...next[idx], live: val, _id: next[idx]._id };
                          return next;
                        });
                      }}
                      className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
                    />
                  </label>

                  <label className="block md:col-span-2">
                    <span className="text-white font-medium">Image URL</span>
                    <input
                      value={p.image || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setLocalProjects((prev) => {
                          const next = [...prev];
                          next[idx] = { ...next[idx], image: val, _id: next[idx]._id };
                          return next;
                        });
                      }}
                      className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
                    />
                  </label>

                  <label className="block md:col-span-2">
                    <span className="text-white font-medium">Description</span>
                    <textarea
                      value={p.description || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setLocalProjects((prev) => {
                          const next = [...prev];
                          next[idx] = { ...next[idx], description: val, _id: next[idx]._id };
                          return next;
                        });
                      }}
                      rows={3}
                      className="mt-2 w-full bg-black/30 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
                    />
                  </label>
                </div>

                <div className="mt-4 flex gap-2 flex-wrap">
                  <button
                    onClick={() => handleDelete(idx)}
                    className="bg-red-500/20 border border-red-500/40 hover:bg-red-500/30 text-red-200 font-bold py-2 px-4 rounded-lg transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

