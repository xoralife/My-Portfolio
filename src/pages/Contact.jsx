import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Briefcase } from 'lucide-react';
import { getPortfolioData } from '../lib/portfolioData.js';
import { addMessage } from '../lib/storage.js';
import emailjs from 'emailjs-com';

const Contact = () => {
  const { contactInfo } = getPortfolioData();

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Always store message for Admin inbox (works even if EmailJS is not configured)
    const messageRecord = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name: form.name,
      email: form.email,
      message: form.message,
      createdAt: new Date().toISOString(),
    };
    addMessage(messageRecord);

    try {
      await emailjs.send(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        'YOUR_PUBLIC_KEY'
      );
      alert('Message sent successfully! (Also saved in Admin Inbox)');
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      alert(
        'Message saved in Admin Inbox, but EmailJS failed. Please check your EmailJS configuration.'
      );
      console.error('EmailJS error:', error);
      setForm({ name: '', email: '', message: '' });
    } finally {
      setLoading(false);
    }
  };


  return (
    <section className="py-10">
      <h2 className="text-4xl font-bold text-white mb-12 border-b border-white/10 pb-4">
        Get In Touch
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Information */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <p className="text-secondary text-lg mb-10 leading-relaxed">
            I am currently open to architect-level roles, consulting engagements, 
            and speaking opportunities regarding modern web infrastructure.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-accent/10 rounded-full text-accent"><Mail size={24} /></div>
              <div>
                <p className="text-white font-bold">Email</p>
                <p className="text-secondary">{contactInfo.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-4 bg-accent/10 rounded-full text-accent"><MapPin size={24} /></div>
              <div>
                <p className="text-white font-bold">Location</p>
                <p className="text-secondary">{contactInfo.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-4 bg-accent/10 rounded-full text-accent"><Briefcase size={24} /></div>
              <div>
                <p className="text-white font-bold">Status</p>
                <p className="text-secondary">{contactInfo.availability}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form 
          initial={{ opacity: 0, x: 20 }} 
          animate={{ opacity: 1, x: 0 }}
          onSubmit={handleSubmit} 
          className="flex flex-col gap-6"
        >
          <label className="flex flex-col gap-2">
            <span className="text-white font-medium">Your Name</span>
            <input
              type="text"
              required
              className="bg-white/5 border border-white/10 py-4 px-6 rounded-lg text-white outline-none focus:border-accent transition-colors"
placeholder="Your Name"
              onChange={(e) => setForm({...form, name: e.target.value})}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-white font-medium">Your Email</span>
            <input
              type="email"
              required
              className="bg-white/5 border border-white/10 py-4 px-6 rounded-lg text-white outline-none focus:border-accent transition-colors"
placeholder="your.email@example.com"
              onChange={(e) => setForm({...form, email: e.target.value})}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-white font-medium">Message</span>
            <textarea
              rows="4"
              required
              className="bg-white/5 border border-white/10 py-4 px-6 rounded-lg text-white outline-none focus:border-accent transition-colors resize-none"
              placeholder="How can I help you?"
              onChange={(e) => setForm({...form, message: e.target.value})}
            />
          </label>

          <button
            type="submit"
            className="bg-accent py-4 px-8 rounded-lg outline-none w-fit text-primary font-bold shadow-lg shadow-accent/20 hover:bg-sky-400 transition-all"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;