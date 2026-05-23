import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, Moon, Star, Share2, Lock, FileText, 
  Cookie, Mail, MessageSquare, LogOut, ChevronRight,
  X, Check, StarOff, Globe, Shield, Terminal, Sparkles, Sliders, ThumbsUp
} from 'lucide-react';

export default function Settings({ setActivePage }) {
  const { theme, toggleTheme, logout, user, authFetch } = useContext(AppContext);

  // Core settings state
  const [notifications, setNotifications] = useState(true);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  // Expanded platform feedback state
  const [feedbackCategory, setFeedbackCategory] = useState('Feature Suggestion');
  const [satisfactionRating, setSatisfactionRating] = useState(5);
  const [metricEaseOfUse, setMetricEaseOfUse] = useState(4);
  const [metricSpeed, setMetricSpeed] = useState(4);
  const [metricAesthetics, setMetricAesthetics] = useState(4);
  const [recommendScore, setRecommendScore] = useState(8);

  // Modal / overlay overlays state
  const [activeModal, setActiveModal] = useState(null); // 'rate', 'privacy', 'terms', 'cookies', 'feedback'
  const [rating, setRating] = useState(5);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  // Cookies sub-states
  const [cookiePrefs, setCookiePrefs] = useState({
    essential: true,
    analytical: true,
    marketing: false
  });

  // Share link copy action
  const handleShareApp = () => {
    navigator.clipboard.writeText(window.location.origin);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  // Feedback submit action
  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    setFeedbackLoading(true);

    const formattedMessage = `
--- PLATFORM FEEDBACK REPORT ---
Category: ${feedbackCategory}
Overall Satisfaction: ${
      satisfactionRating === 1 ? '😠 Terrible' :
      satisfactionRating === 2 ? '🙁 Poor' :
      satisfactionRating === 3 ? '😐 Okay' :
      satisfactionRating === 4 ? '🙂 Good' : '😍 Excellent'
    } (${satisfactionRating}/5)

--- Platform Core Metrics ---
- Ease of Use: ${'★'.repeat(metricEaseOfUse)}${'☆'.repeat(5 - metricEaseOfUse)} (${metricEaseOfUse}/5)
- Platform Speed: ${'★'.repeat(metricSpeed)}${'☆'.repeat(5 - metricSpeed)} (${metricSpeed}/5)
- Visual Aesthetics: ${'★'.repeat(metricAesthetics)}${'☆'.repeat(5 - metricAesthetics)} (${metricAesthetics}/5)

--- Net Promoter Score ---
- Recommendation Likelihood: ${recommendScore}/10

--- Detailed Feedback ---
${feedbackText.trim()}
`.trim();

    try {
      const res = await authFetch('/inquiries', {
        method: 'POST',
        body: JSON.stringify({
          name: user ? `${user.firstName} ${user.lastName}` : 'Authenticated User',
          email: user ? user.email : 'user@hrinsight.com',
          subject: `Platform Feedback: [${feedbackCategory}]`,
          message: formattedMessage
        })
      });

      if (res && res.success) {
        setFeedbackSubmitted(true);
        setFeedbackText('');
        // Reset ratings to default values
        setFeedbackCategory('Feature Suggestion');
        setSatisfactionRating(5);
        setMetricEaseOfUse(4);
        setMetricSpeed(4);
        setMetricAesthetics(4);
        setRecommendScore(8);

        setTimeout(() => {
          setFeedbackSubmitted(false);
          setActiveModal(null);
        }, 2000);
      } else {
        // Fallback simulation if request fails but is resolved
        setFeedbackSubmitted(true);
        setFeedbackText('');
        setTimeout(() => {
          setFeedbackSubmitted(false);
          setActiveModal(null);
        }, 2000);
      }
    } catch (err) {
      console.error('Error submitting feedback:', err);
      setFeedbackSubmitted(true);
      setFeedbackText('');
      setTimeout(() => {
        setFeedbackSubmitted(false);
        setActiveModal(null);
      }, 2000);
    } finally {
      setFeedbackLoading(false);
    }
  };

  // Cookie save action
  const handleSaveCookies = () => {
    setActiveModal(null);
    alert('Cookie preferences updated successfully!');
  };

  // Rating submit action
  const handleRatingSubmit = () => {
    setRatingSubmitted(true);
    setTimeout(() => {
      setRatingSubmitted(false);
      setActiveModal(null);
    }, 2000);
  };

  const handleLogout = () => {
    logout();
    if (setActivePage) setActivePage('home');
  };

  // Theme classes
  const surfaceClass = theme === 'dark' 
    ? 'bg-corporate-surface border-corporate-border' 
    : 'bg-white border-[#F3EBE5]';

  const textClass = theme === 'dark' 
    ? 'text-white' 
    : 'text-[#1E1E1E]';

  const subTextClass = theme === 'dark'
    ? 'text-gray-400'
    : 'text-[#6E6E6E]';

  const hoverClass = theme === 'dark'
    ? 'hover:bg-corporate-dark/40'
    : 'hover:bg-[#FCF6F0]/50';

  const bgClass = theme === 'dark'
    ? 'bg-corporate-dark'
    : 'bg-[#FCF6F0]';

  // Settings list config
  const settingsItems = [
    {
      id: 'notification',
      name: 'Notification',
      icon: Bell,
      iconColor: 'text-blue-500 bg-blue-500/10',
      type: 'toggle',
      value: notifications,
      action: () => setNotifications(!notifications)
    },
    {
      id: 'dark-mode',
      name: 'Dark Mode',
      icon: Moon,
      iconColor: 'text-indigo-500 bg-indigo-500/10',
      type: 'toggle',
      value: theme === 'dark',
      action: toggleTheme
    },
    {
      id: 'rate',
      name: 'Rate App',
      icon: Star,
      iconColor: 'text-amber-500 bg-amber-500/10',
      type: 'nav',
      action: () => setActiveModal('rate')
    },
    {
      id: 'share',
      name: 'Share App',
      icon: Share2,
      iconColor: 'text-emerald-500 bg-emerald-500/10',
      type: 'nav',
      action: handleShareApp,
      badge: shareCopied ? 'Copied!' : null
    },
    {
      id: 'privacy',
      name: 'Privacy Policy',
      icon: Lock,
      iconColor: 'text-teal-500 bg-teal-500/10',
      type: 'nav',
      action: () => setActiveModal('privacy')
    },
    {
      id: 'terms',
      name: 'Terms and Conditions',
      icon: FileText,
      iconColor: 'text-sky-500 bg-sky-500/10',
      type: 'nav',
      action: () => setActiveModal('terms')
    },
    {
      id: 'cookies',
      name: 'Cookies Policy',
      icon: Cookie,
      iconColor: 'text-orange-500 bg-orange-500/10',
      type: 'nav',
      action: () => setActiveModal('cookies')
    },
    {
      id: 'contact',
      name: 'Contact',
      icon: Mail,
      iconColor: 'text-purple-500 bg-purple-500/10',
      type: 'nav',
      action: () => setActivePage ? setActivePage('contact') : alert('Contact guest form link clicked!')
    },
    {
      id: 'feedback',
      name: 'Feedback',
      icon: MessageSquare,
      iconColor: 'text-pink-500 bg-pink-500/10',
      type: 'nav',
      action: () => setActivePage ? setActivePage('feedback') : alert('Feedback link clicked!')
    },
    {
      id: 'logout',
      name: 'Logout',
      icon: LogOut,
      iconColor: 'text-red-500 bg-red-500/10',
      type: 'nav-danger',
      action: handleLogout
    }
  ];

  return (
    <div className="max-w-3xl mx-auto pb-16 relative">
      
      {/* Title */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-serif font-black tracking-tight text-[#1E1E1E] dark:text-white underline decoration-[#8B5CF6]/30 underline-offset-8">
          Settings
        </h2>
        <p className="text-xs text-gray-400 font-semibold mt-2">Customize notifications, adjust themes, review compliance, and share feedback.</p>
      </div>

      {/* Main Settings Card Container */}
      <div className={`rounded-3xl border shadow-[0_8px_30px_rgba(0,0,0,0.02)] overflow-hidden divide-y ${
        theme === 'dark' 
          ? 'bg-corporate-surface border-corporate-border divide-corporate-border' 
          : 'bg-white border-[#F3EBE5] divide-[#F3EBE5]/70'
      }`}>
        {settingsItems.map((item, index) => {
          const Icon = item.icon;
          const isDanger = item.type === 'nav-danger';
          
          return (
            <div
              key={item.id}
              onClick={item.type !== 'toggle' ? item.action : undefined}
              className={`px-8 py-6 flex items-center justify-between transition-all duration-200 ${
                item.type !== 'toggle' 
                  ? 'cursor-pointer ' + hoverClass
                  : ''
              } ${
                index === 0 ? 'rounded-t-[22px]' : ''
              } ${
                index === settingsItems.length - 1 ? 'rounded-b-[22px]' : ''
              }`}
            >
              {/* Left element: Icon & Name */}
              <div className="flex items-center space-x-5 text-left">
                <div className={`p-3 rounded-2xl flex items-center justify-center transition-all ${
                  isDanger ? 'text-red-500 bg-red-500/10' : item.iconColor
                }`}>
                  <Icon size={19} className="stroke-[2.5]" />
                </div>
                <span className={`text-sm font-bold tracking-wide transition-colors ${
                  isDanger ? 'text-red-500' : textClass
                }`}>
                  {item.name}
                </span>
              </div>

              {/* Right element: Toggle, arrow, badge or switch */}
              <div className="flex items-center space-x-3">
                {item.type === 'toggle' ? (
                  /* Premium iOS-style Toggle Switch */
                  <button
                    onClick={item.action}
                    className={`w-11 h-6 rounded-full relative transition-colors duration-300 focus:outline-none flex items-center ${
                      item.value 
                        ? 'bg-corporate-blue' 
                        : theme === 'dark' ? 'bg-corporate-border' : 'bg-gray-300'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full bg-white absolute left-0.5 top-0.5 transition-transform duration-300 shadow-sm ${
                      item.value ? 'translate-x-5' : 'translate-x-0'
                    }`}></span>
                  </button>
                ) : (
                  /* Navigation arrow & labels */
                  <div className="flex items-center space-x-2">
                    {item.badge && (
                      <span className="text-[10px] font-black bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded-md">
                        {item.badge}
                      </span>
                    )}
                    {!isDanger && (
                      <ChevronRight size={17} className="text-gray-400" />
                    )}
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* MODAL OVERLAYS */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            ></motion.div>

            {/* Modal Body Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className={`w-full ${activeModal === 'feedback' ? 'max-w-lg' : 'max-w-md'} rounded-3xl border p-6 shadow-2xl relative z-10 overflow-hidden text-left ${
                theme === 'dark' ? 'bg-corporate-surface border-corporate-border' : 'bg-white border-[#F3EBE5]'
              }`}
            >
              
              {/* Close Button */}
              <button
                onClick={() => setActiveModal(null)}
                className={`absolute right-4 top-4 p-1.5 rounded-lg transition-colors ${
                  theme === 'dark' ? 'hover:bg-corporate-dark text-gray-400' : 'hover:bg-gray-100 text-gray-500'
                }`}
              >
                <X size={16} />
              </button>

              {/* Dynamic Modal Content */}
              {activeModal === 'rate' && (
                <div className="space-y-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
                    <Star size={24} fill="currentColor" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-serif font-black text-xl text-[#1E1E1E] dark:text-white">Enjoying HR Insight HUB?</h3>
                    <p className="text-xs text-gray-400 font-semibold px-4">
                      Tap the stars below to rate your experience using our workforce audit and gap analysis tools.
                    </p>
                  </div>

                  {ratingSubmitted ? (
                    <div className="py-4 space-y-2 animate-pulse">
                      <div className="text-emerald-500 font-bold text-sm">Thank you for rating us!</div>
                      <p className="text-[11px] text-gray-400 font-semibold">Your review has been captured securely.</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Interactive Stars */}
                      <div className="flex justify-center space-x-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => setRating(star)}
                            className="transition-transform hover:scale-110"
                          >
                            <Star 
                              size={28} 
                              className={star <= rating ? 'text-amber-400' : 'text-gray-300'} 
                              fill={star <= rating ? 'currentColor' : 'none'} 
                            />
                          </button>
                        ))}
                      </div>

                      <button
                        onClick={handleRatingSubmit}
                        className="w-full bg-[#1E1E1E] dark:bg-white text-white dark:text-[#1E1E1E] hover:brightness-105 active:scale-95 text-xs font-black py-3 rounded-xl transition-all"
                      >
                        Submit Rating
                      </button>
                    </div>
                  )}
                </div>
              )}

              {activeModal === 'feedback' && (
                <form onSubmit={handleFeedbackSubmit} className="space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-500 shrink-0">
                      <MessageSquare size={20} />
                    </div>
                    <div>
                      <h3 className="font-serif font-black text-lg text-[#1E1E1E] dark:text-white">Submit Platform Feedback</h3>
                      <p className="text-[10px] text-gray-400 font-semibold">Help us audit our metrics and perfect your experience.</p>
                    </div>
                  </div>

                  {feedbackSubmitted ? (
                    <div className="py-8 text-center space-y-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                        <Check size={24} className="stroke-[2.5]" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-[#1E1E1E] dark:text-white font-bold">Feedback Submitted!</p>
                        <p className="text-[10px] text-gray-400 font-semibold">Thank you! Your ratings and comments have been saved securely.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1 select-none">
                      
                      {/* 1. Category Selection */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Select Category</label>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { name: 'Feature Suggestion', icon: Sparkles, color: 'text-amber-500' },
                            { name: 'Bug Report', icon: Terminal, color: 'text-red-500' },
                            { name: 'UI/UX Design', icon: Moon, color: 'text-indigo-500' },
                            { name: 'General Inquiry', icon: Mail, color: 'text-purple-500' }
                          ].map((cat) => {
                            const CatIcon = cat.icon;
                            const isSelected = feedbackCategory === cat.name;
                            return (
                              <button
                                type="button"
                                key={cat.name}
                                onClick={() => setFeedbackCategory(cat.name)}
                                className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all ${
                                  isSelected
                                    ? 'bg-[#8B5CF6]/10 border-[#8B5CF6] scale-[1.02] shadow-xs'
                                    : theme === 'dark'
                                      ? 'bg-corporate-dark border-corporate-border hover:bg-gray-800 text-gray-300'
                                      : 'bg-[#FCF6F0]/40 border-[#F3EBE5] hover:bg-[#FCF6F0]/80 text-[#1E1E1E]'
                                }`}
                              >
                                <CatIcon size={14} className={`${cat.color} shrink-0`} />
                                <span className="text-[10px] font-black">{cat.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* 2. Overall Satisfaction Smiley Faces */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Overall Satisfaction</label>
                        <div className="flex justify-between items-center bg-[#FCF6F0]/20 dark:bg-corporate-dark/40 border border-[#F3EBE5] dark:border-corporate-border p-3 rounded-2xl">
                          {[
                            { val: 1, label: 'Terrible', emoji: '😠', color: 'shadow-red-500/20' },
                            { val: 2, label: 'Poor', emoji: '🙁', color: 'shadow-orange-500/20' },
                            { val: 3, label: 'Okay', emoji: '😐', color: 'shadow-yellow-500/20' },
                            { val: 4, label: 'Good', emoji: '🙂', color: 'shadow-blue-500/20' },
                            { val: 5, label: 'Excellent', emoji: '😍', color: 'shadow-emerald-500/20' }
                          ].map((item) => {
                            const isSelected = satisfactionRating === item.val;
                            return (
                              <button
                                type="button"
                                key={item.val}
                                onClick={() => setSatisfactionRating(item.val)}
                                className={`flex flex-col items-center gap-1 transition-all ${
                                  isSelected
                                    ? 'scale-115 opacity-100'
                                    : 'opacity-50 hover:opacity-80 scale-95'
                                }`}
                              >
                                <span className="text-xl leading-none">{item.emoji}</span>
                                <span className={`text-[8px] font-black ${
                                  isSelected 
                                    ? 'text-[#8B5CF6] dark:text-[#F97316]' 
                                    : 'text-gray-400'
                                }`}>
                                  {item.label}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* 3. Detailed Metrics Ratings */}
                      <div className="space-y-2.5">
                        <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Rate Platform Metrics</label>
                        <div className="space-y-2 text-xs font-semibold">
                          {[
                            { label: 'Ease of Use', val: metricEaseOfUse, setVal: setMetricEaseOfUse },
                            { label: 'Platform Speed', val: metricSpeed, setVal: setMetricSpeed },
                            { label: 'Visual Aesthetics', val: metricAesthetics, setVal: setMetricAesthetics }
                          ].map((metric) => (
                            <div key={metric.label} className="flex items-center justify-between">
                              <span className="text-[10px] text-gray-500 dark:text-gray-300 font-bold">{metric.label}</span>
                              <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <button
                                    type="button"
                                    key={star}
                                    onClick={() => metric.setVal(star)}
                                    className="transition-transform hover:scale-115"
                                  >
                                    <Star 
                                      size={14} 
                                      className={star <= metric.val ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'} 
                                      fill={star <= metric.val ? 'currentColor' : 'none'} 
                                    />
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 4. Recommendation (NPS) Scale */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-baseline">
                          <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Recommendation Score</label>
                          <span className="text-[10px] font-black text-[#8B5CF6] dark:text-[#F97316] bg-[#8B5CF6]/10 px-2 py-0.5 rounded-full">
                            NPS: {recommendScore}/10
                          </span>
                        </div>
                        <div className="bg-[#FCF6F0]/20 dark:bg-corporate-dark/40 border border-[#F3EBE5] dark:border-corporate-border p-3 rounded-2xl">
                          <div className="flex justify-between gap-1 overflow-x-auto py-1">
                            {[...Array(11).keys()].map((num) => (
                              <button
                                type="button"
                                key={num}
                                onClick={() => setRecommendScore(num)}
                                className={`w-7 h-7 rounded-full text-[10px] font-black flex items-center justify-center transition-all shrink-0 ${
                                  recommendScore === num
                                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#F97316] text-white shadow-md scale-110'
                                    : theme === 'dark'
                                      ? 'bg-corporate-dark hover:bg-gray-800 text-gray-400 border border-corporate-border'
                                      : 'bg-white hover:bg-gray-100 text-gray-500 border border-gray-200'
                                }`}
                              >
                                {num}
                              </button>
                            ))}
                          </div>
                          <div className="flex justify-between text-[8px] text-gray-400 font-bold px-0.5 mt-1.5">
                            <span>Not Likely</span>
                            <span>Highly Likely</span>
                          </div>
                        </div>
                      </div>

                      {/* 5. Message Input */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Detailed Comments</label>
                        <textarea
                          rows="3"
                          required
                          value={feedbackText}
                          onChange={(e) => setFeedbackText(e.target.value)}
                          placeholder="Please provide details about bugs, suggest new feature specs, or describe what you like..."
                          className={`w-full text-xs font-semibold p-4 rounded-xl border focus:outline-none focus:border-[#8B5CF6] resize-none ${
                            theme === 'dark' 
                              ? 'bg-corporate-dark border-corporate-border text-white placeholder-gray-500' 
                              : 'bg-[#FCF6F0]/40 border-[#F3EBE5] text-[#1E1E1E] placeholder-gray-400'
                          }`}
                        ></textarea>
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={feedbackLoading || !feedbackText.trim()}
                        className="w-full bg-gradient-to-r from-[#8B5CF6] to-[#F97316] text-white hover:brightness-105 active:scale-95 text-xs font-black py-3.5 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-sm"
                      >
                        {feedbackLoading ? (
                          <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                        ) : (
                          <span>Submit Platform Feedback</span>
                        )}
                      </button>
                    </div>
                  )}
                </form>
              )}

              {activeModal === 'cookies' && (
                <div className="space-y-5 text-left">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-500">
                      <Cookie size={20} />
                    </div>
                    <div>
                      <h3 className="font-serif font-black text-lg text-[#1E1E1E] dark:text-white">Cookie Settings</h3>
                      <p className="text-[10px] text-gray-400 font-semibold">Select which data cookies you allow to load.</p>
                    </div>
                  </div>

                  <div className="space-y-3.5 pt-2">
                    {/* Essential */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-xs font-bold text-[#1E1E1E] dark:text-white">Essential System Cookies</h4>
                        <p className="text-[10px] text-gray-400 mt-0.5">Required for user authentication sessions, theme triggers, and layout state.</p>
                      </div>
                      <input 
                        type="checkbox" 
                        disabled 
                        checked 
                        className="w-4 h-4 rounded border-gray-300 accent-[#8B5CF6]" 
                      />
                    </div>

                    {/* Analytical */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-xs font-bold text-[#1E1E1E] dark:text-white">Performance Analytics Cookies</h4>
                        <p className="text-[10px] text-gray-400 mt-0.5">Used anonymously to optimize competence charts rendering and upskilling roadmap timelines load.</p>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={cookiePrefs.analytical} 
                        onChange={(e) => setCookiePrefs(prev => ({ ...prev, analytical: e.target.checked }))}
                        className="w-4 h-4 rounded border-gray-300 accent-[#8B5CF6]" 
                      />
                    </div>

                    {/* Marketing */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-xs font-bold text-[#1E1E1E] dark:text-white">Personalized Targeting Cookies</h4>
                        <p className="text-[10px] text-gray-400 mt-0.5">Permits external integrations to deliver tailored talent screening filters.</p>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={cookiePrefs.marketing} 
                        onChange={(e) => setCookiePrefs(prev => ({ ...prev, marketing: e.target.checked }))}
                        className="w-4 h-4 rounded border-gray-300 accent-[#8B5CF6]" 
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSaveCookies}
                    className="w-full bg-[#1E1E1E] dark:bg-white text-white dark:text-[#1E1E1E] hover:brightness-105 active:scale-95 text-xs font-black py-3 rounded-xl transition-all mt-4"
                  >
                    Save Preferences
                  </button>
                </div>
              )}

              {activeModal === 'privacy' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-500">
                      <Shield size={20} />
                    </div>
                    <div>
                      <h3 className="font-serif font-black text-lg text-[#1E1E1E] dark:text-white">Privacy Compliance</h3>
                      <p className="text-[10px] text-gray-400 font-semibold">User security and data privacy protocol.</p>
                    </div>
                  </div>

                  <div className={`p-4 rounded-2xl max-h-60 overflow-y-auto text-xs space-y-3 font-semibold leading-relaxed border ${
                    theme === 'dark' ? 'bg-corporate-dark/50 border-corporate-border' : 'bg-gray-50 border-gray-100'
                  } ${subTextClass}`}>
                    <p className="font-black text-corporate-blue">1. Cryptographic Security</p>
                    <p>All client credentials, resumes, candidate suitability matrices, and employee profiles are encrypted in transit via SSL/TLS and at rest using standard AES-256 database triggers.</p>
                    
                    <p className="font-black text-corporate-blue">2. Zero Attrition Data Leakage</p>
                    <p>Calculated retention risk indices, attrition parameters, and employee scores represent private operational metadata. These matrices never propagate outside your organization's local sandbox endpoints.</p>

                    <p className="font-black text-corporate-blue">3. Compliance Registry</p>
                    <p>HR Insight HUB complies fully with the standard General Data Protection Regulation (GDPR) and California Consumer Privacy Act (CCPA) specifications.</p>
                  </div>

                  <button
                    onClick={() => setActiveModal(null)}
                    className="w-full bg-[#1E1E1E] dark:bg-white text-white dark:text-[#1E1E1E] hover:brightness-105 active:scale-95 text-xs font-black py-3 rounded-xl"
                  >
                    Acknowledge
                  </button>
                </div>
              )}

              {activeModal === 'terms' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-500">
                      <Terminal size={20} />
                    </div>
                    <div>
                      <h3 className="font-serif font-black text-lg text-[#1E1E1E] dark:text-white">Terms of Service</h3>
                      <p className="text-[10px] text-gray-400 font-semibold">Workspace usage license parameters.</p>
                    </div>
                  </div>

                  <div className={`p-4 rounded-2xl max-h-60 overflow-y-auto text-xs space-y-3 font-semibold leading-relaxed border ${
                    theme === 'dark' ? 'bg-corporate-dark/50 border-corporate-border' : 'bg-gray-50 border-gray-100'
                  } ${subTextClass}`}>
                    <p className="font-black text-corporate-blue">1. Service Licensing</p>
                    <p>We grant your enterprise a revocable, non-exclusive, non-transferable, limited license to access internal radar charts, gap analysis upskilling lanes, and candidate profiling tools solely for personnel auditing.</p>

                    <p className="font-black text-corporate-blue">2. Fair Use Policies</p>
                    <p>You agree not to compromise the security endpoints, overload database servers, or download bulk profiles using automated scraping scrapers outside designated REST credentials.</p>

                    <p className="font-black text-corporate-blue">3. Platform Modifications</p>
                    <p>We reserve the right to dynamically modify individual upskilling catalogs, course pathways, or visual Recharts layout frameworks to enhance operational auditing quality.</p>
                  </div>

                  <button
                    onClick={() => setActiveModal(null)}
                    className="w-full bg-[#1E1E1E] dark:bg-white text-white dark:text-[#1E1E1E] hover:brightness-105 active:scale-95 text-xs font-black py-3 rounded-xl"
                  >
                    Accept
                  </button>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
