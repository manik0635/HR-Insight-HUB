import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, ThumbsUp, Clock, HelpCircle, 
  Check, AlertCircle, RefreshCw
} from 'lucide-react';

export default function Feedback() {
  const { theme, user, authFetch } = useContext(AppContext);

  // Active Tab: 'general', 'compensation', 'hr'
  const [activeTab, setActiveTab] = useState('general');

  // Form States
  const [topic, setTopic] = useState('Work Environment');
  const [anonymity, setAnonymity] = useState('named'); // 'named' or 'anonymous'
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');

  // Status states
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  // Tab definitions
  const tabs = [
    { id: 'general', name: 'General Suggestions', icon: MessageSquare, defaultTopic: 'Work Environment' },
    { id: 'compensation', name: 'Compensation Transparency', icon: ThumbsUp, defaultTopic: 'Salary Benchmarking' },
    { id: 'hr', name: 'HR Queries', icon: Clock, defaultTopic: 'Leave Policies' }
  ];

  // Topics per Tab
  const topicsMap = {
    general: ['Work Environment', 'Team Collaboration', 'Leadership & Culture', 'Tools & Software'],
    compensation: ['Salary Benchmarking', 'Bonus Structures', 'Promotion Pathways', 'Benefits & Perks'],
    hr: ['Leave Policies', 'Benefits & Insurance', 'Training & Upskilling', 'Conflict Resolution']
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    const newTopic = topicsMap[tabId][0];
    setTopic(newTopic);
  };

  const handleCancel = () => {
    setSubject('');
    setDetails('');
    setTopic(topicsMap[activeTab][0]);
    setAnonymity('named');
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!subject.trim() || !details.trim()) {
      setError('Please fill in both Subject and Details.');
      return;
    }

    setLoading(true);
    setError(null);

    const userName = anonymity === 'anonymous' ? 'Anonymous Employee' : `${user?.firstName} ${user?.lastName}`;
    const userEmail = anonymity === 'anonymous' ? 'anonymous@hrinsight.com' : user?.email;
    const tabName = tabs.find(t => t.id === activeTab)?.name;

    const formattedMessage = `
--- WORKPLACE FEEDBACK & SUGGESTIONS ---
Category Tab: ${tabName}
Topic Selected: ${topic}
Submission Mode: ${anonymity === 'anonymous' ? 'Anonymous Submission 👤' : 'Identified Submission 📄'}

--- Feedback Details ---
Subject: ${subject.trim()}

Details:
${details.trim()}
`.trim();

    try {
      const res = await authFetch('/inquiries', {
        method: 'POST',
        body: JSON.stringify({
          name: userName,
          email: userEmail || 'user@hrinsight.com',
          subject: `Feedback: [${tabName}] - ${topic}`,
          message: formattedMessage
        })
      });

      if (res && res.success) {
        setSuccess(true);
        handleCancel();
        setTimeout(() => setSuccess(false), 4000);
      } else {
        setError(res?.message || 'Failed to submit feedback. Please try again.');
      }
    } catch (err) {
      console.error('Error submitting feedback page form:', err);
      setError('A connection error occurred. Please check your network.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-12 text-left">
      
      {/* Page Title & Subtitle */}
      <div className="mb-8">
        <h2 className="text-2xl font-serif font-black tracking-tight text-[#1E1E1E] dark:text-white">
          Feedback & Suggestions
        </h2>
        <p className="text-xs text-gray-400 font-semibold mt-1">We value your voice to improve our workplace</p>
      </div>

      {/* Tabs Header */}
      <div className="flex border-b border-[#F3EBE5] dark:border-corporate-border mb-6 select-none overflow-x-auto gap-2 scrollbar-none">
        {tabs.map((tab) => {
          const TabIcon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center space-x-2 px-5 py-3 border-b-2 font-bold text-xs transition-all duration-200 shrink-0 ${
                isActive
                  ? 'border-[#8B5CF6] text-[#8B5CF6] dark:text-[#F97316] dark:border-[#F97316]'
                  : 'border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
              }`}
            >
              <TabIcon size={14} />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Main Card Container */}
      <div className={`rounded-3xl border p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.02)] relative overflow-hidden ${
        theme === 'dark' ? 'bg-corporate-surface border-corporate-border' : 'bg-white border-[#F3EBE5]'
      }`}>
        
        {/* Success/Error Alerts */}
        <AnimatePresence mode="wait">
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center space-x-3 text-xs font-semibold"
            >
              <div className="p-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <Check size={16} className="stroke-[2.5]" />
              </div>
              <div>
                <span>Feedback submitted successfully! Thank you for helping us improve our workplace.</span>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 flex items-center space-x-3 text-xs font-semibold"
            >
              <div className="p-1 rounded-full bg-red-500/15 text-red-650 dark:text-red-400">
                <AlertCircle size={16} />
              </div>
              <div>
                <span>{error}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Feedback Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Topic Selection */}
            <div className="flex flex-col space-y-2">
              <label className="text-[11px] uppercase font-black tracking-wider text-gray-400 dark:text-gray-500">
                Topic
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className={`text-xs font-semibold p-3.5 rounded-xl border focus:outline-none focus:border-[#8B5CF6] transition-colors cursor-pointer ${
                  theme === 'dark' 
                    ? 'bg-corporate-dark border-corporate-border text-white' 
                    : 'bg-[#FCF6F0]/40 border-[#F3EBE5] text-[#1E1E1E]'
                }`}
              >
                {topicsMap[activeTab].map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Anonymity Selector */}
            <div className="flex flex-col space-y-2">
              <label className="text-[11px] uppercase font-black tracking-wider text-gray-400 dark:text-gray-500">
                Anonymity
              </label>
              <select
                value={anonymity}
                onChange={(e) => setAnonymity(e.target.value)}
                className={`text-xs font-semibold p-3.5 rounded-xl border focus:outline-none focus:border-[#8B5CF6] transition-colors cursor-pointer ${
                  theme === 'dark' 
                    ? 'bg-corporate-dark border-corporate-border text-white' 
                    : 'bg-[#FCF6F0]/40 border-[#F3EBE5] text-[#1E1E1E]'
                }`}
              >
                <option value="named">
                  Submit as {user ? `${user.firstName} ${user.lastName}` : 'Authenticated User'}
                </option>
                <option value="anonymous">
                  Submit Anonymously
                </option>
              </select>
            </div>
          </div>

          {/* Subject Field */}
          <div className="flex flex-col space-y-2">
            <label className="text-[11px] uppercase font-black tracking-wider text-gray-400 dark:text-gray-500">
              Subject
            </label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Brief title for your feedback"
              className={`text-xs font-semibold p-3.5 rounded-xl border focus:outline-none focus:border-[#8B5CF6] transition-colors ${
                theme === 'dark' 
                  ? 'bg-corporate-dark border-corporate-border text-white placeholder-gray-500' 
                  : 'bg-[#FCF6F0]/40 border-[#F3EBE5] text-[#1E1E1E] placeholder-gray-400'
              }`}
            />
          </div>

          {/* Details Area */}
          <div className="flex flex-col space-y-2">
            <label className="text-[11px] uppercase font-black tracking-wider text-gray-400 dark:text-gray-500">
              Details
            </label>
            <textarea
              rows="6"
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Please provide detailed feedback or suggestions here..."
              className={`text-xs font-semibold p-4 rounded-xl border focus:outline-none focus:border-[#8B5CF6] transition-colors resize-none ${
                theme === 'dark' 
                  ? 'bg-corporate-dark border-corporate-border text-white placeholder-gray-500' 
                  : 'bg-[#FCF6F0]/40 border-[#F3EBE5] text-[#1E1E1E] placeholder-gray-400'
              }`}
            ></textarea>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={handleCancel}
              className={`px-6 py-3 rounded-xl text-xs font-black transition-all ${
                theme === 'dark' 
                  ? 'bg-corporate-dark border border-corporate-border hover:bg-gray-800 text-gray-300' 
                  : 'bg-white border border-gray-200 hover:bg-gray-50 text-[#6E6E6E]'
              }`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !subject.trim() || !details.trim()}
              className="px-6 py-3 bg-[#1E1E1E] dark:bg-white text-white dark:text-[#1E1E1E] hover:brightness-105 active:scale-95 text-xs font-black rounded-xl flex items-center justify-center space-x-2 transition-all shadow-sm"
            >
              {loading ? (
                <RefreshCw size={14} className="animate-spin" />
              ) : (
                <span>Submit Feedback</span>
              )}
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}
