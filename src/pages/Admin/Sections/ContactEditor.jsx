import React, { useMemo, useState } from 'react';
import { getPortfolioData } from '../../../lib/portfolioData';
import { setPortfolioOverrides } from '../../../lib/storage';

export default function ContactEditor() {
  const { contactInfo } = getPortfolioData();

  const [email, setEmail] = useState(contactInfo.email || '');
  const [location, setLocation] = useState(contactInfo.location || '');
  const [availability, setAvailability] = useState(contactInfo.availability || '');
  const [phone, setPhone] = useState(contactInfo.phone || '');

  const preview = useMemo(() => {
    return { email, location, availability, phone };
  }, [email, location, availability, phone]);

  function save() {
    setPortfolioOverrides({
      contactInfo: {
        email,
        location,
        availability,
        phone,
      },
    });
    alert('Contact updated');
  }

  return (
    <div>
      <h3 className="text-white text-2xl font-bold mb-4">Contact</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-white font-medium">Email</span>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full bg-black/20 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
          />
        </label>

        <label className="block">
          <span className="text-white font-medium">Phone</span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-2 w-full bg-black/20 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
          />
        </label>

        <label className="block md:col-span-2">
          <span className="text-white font-medium">Location</span>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-2 w-full bg-black/20 border border-white/10 rounded-xl text-white p-3 outline-none focus:border-accent"
          />
        </label>

        <label className="block md:col-span-2">
          <span className="text-white font-medium">Availability</span>
          <textarea
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            rows={4}
            className="mt-2 w-full bg-black/20 border border-white/10 rounded-xl text-white p-4 outline-none focus:border-accent"
          />
        </label>
      </div>

      <div className="bg-black/20 border border-white/10 rounded-xl p-4 mt-4 mb-4">
        <div className="text-secondary text-sm mb-2">Preview</div>
        <pre className="text-secondary text-xs overflow-auto">{JSON.stringify(preview, null, 2)}</pre>
      </div>

      <button
        onClick={save}
        className="bg-accent text-primary font-bold py-2 px-4 rounded-lg hover:bg-sky-400 transition-all"
      >
        Save Contact
      </button>
    </div>
  );
}

