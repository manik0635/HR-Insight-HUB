import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  ArrowRight, Mail, Phone, MapPin, Sparkles, 
  CheckCircle2, Send, Clock, Layers, Activity, Cpu, LogIn
} from 'lucide-react';

const getApiBase = () => {
  let url = import.meta.env.VITE_API_BASE_URL;
  if (url) {
    // Automatically append /api if missing in the environment variable
    if (!url.endsWith('/api') && !url.endsWith('/api/')) {
      url = url.endsWith('/') ? url + 'api' : url + '/api';
    }
    return url;
  }
  const origin = window.location.origin;
  if (origin.match(/:\d+$/)) {
    return origin.replace(/:\d+$/, ':5000') + '/api';
  }
  if (origin.includes('localhost') || origin.includes('127.0.0.1')) {
    return 'http://localhost:5000/api';
  }
  return 'http://localhost:5000/api';
};

export default function Contact({ setActivePage }) {
  const { token } = useContext(AppContext);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Enterprise Pricing',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setLoading(true);
    try {
      const apiBase = getApiBase();
      const res = await fetch(`${apiBase}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      
      setLoading(false);
      if (data.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: 'Enterprise Pricing', message: '' });
      } else {
        alert(data.message || 'Failed to submit inquiry.');
      }
    } catch (error) {
      setLoading(false);
      alert('Failed to connect to the server. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FCF6F0] text-[#1E1E1E] overflow-x-hidden selection:bg-[#8B5CF6]/15 selection:text-[#8B5CF6] font-sans relative">
      
      {/* Background gradients and visual grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#EADFD5_1px,transparent_1px),linear-gradient(to_bottom,#EADFD5_1px,transparent_1px)] bg-[size:6rem_6rem] opacity-[0.25] pointer-events-none"></div>
      <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#8B5CF6]/5 to-[#F97316]/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-[-5%] w-[400px] h-[400px] rounded-full bg-[#8B5CF6]/5 blur-[100px] pointer-events-none"></div>

      {/* Header bar - Floating Frozen Glassmorphism */}
      <div className="fixed top-4 left-0 right-0 z-50 px-4 pointer-events-none">
        <header className="max-w-7xl mx-auto px-6 md:px-10 h-20 rounded-full bg-white/40 backdrop-blur-xl border border-white/30 shadow-lg flex items-center justify-between transition-all duration-300 pointer-events-auto">
          
          {/* Left Logo */}
          <div 
            onClick={() => setActivePage('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#1E1E1E] text-white flex items-center justify-center font-display font-extrabold text-sm shadow-sm transition-all group-hover:scale-105 group-hover:shadow-md">
              <svg viewBox="0 0 24 24" fill="none" className="w-4.5 h-4.5 text-white" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" fill="url(#logo-grad-contact)" stroke="none" />
                <defs>
                  <linearGradient id="logo-grad-contact" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#F97316" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            
            <div className="flex flex-col">
              <span className="font-serif font-black text-[15px] tracking-tight text-[#1E1E1E] leading-none">HR Insight</span>
              <span className="text-[8px] font-black uppercase tracking-widest text-[#8B5CF6] mt-0.5 leading-none">HUB</span>
            </div>
          </div>
          
          {/* Center Nav */}
          <nav className="hidden md:flex items-center space-x-10">
            <a 
              href="#" 
              onClick={(e) => { 
                e.preventDefault(); 
                setActivePage('home'); 
              }} 
              className="text-[#6E6E6E] hover:text-[#1E1E1E] text-sm font-semibold tracking-wide transition-colors"
            >
              Home Page
            </a>
            <a 
              href="#" 
              onClick={(e) => { 
                e.preventDefault(); 
                setActivePage('about'); 
              }} 
              className="text-[#6E6E6E] hover:text-[#1E1E1E] text-sm font-semibold tracking-wide transition-colors"
            >
              About
            </a>
            <a 
              href="#" 
              onClick={(e) => { 
                e.preventDefault(); 
                setActivePage('contact'); 
              }} 
              className="text-[#1E1E1E] text-sm font-bold tracking-wide transition-colors border-b-2 border-[#8B5CF6] pb-1"
            >
              Contact Page
            </a>
            <a 
              href="#dashboard" 
              onClick={(e) => {
                e.preventDefault();
                if (token) {
                  setActivePage('dashboard');
                } else {
                  setActivePage('login');
                }
              }} 
              className="text-[#6E6E6E] hover:text-[#1E1E1E] text-sm font-semibold tracking-wide transition-colors"
            >
              Dashboard
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setActivePage('login')} 
              className="px-5 py-2.5 rounded-full border border-white/30 bg-white/50 backdrop-blur-md text-[#6E6E6E] hover:text-[#1E1E1E] hover:border-[#1E1E1E] text-xs font-bold transition-all duration-200 hover:scale-105 active:scale-95 shadow-xs"
            >
              Log In
            </button>
            
            <button 
              onClick={() => setActivePage('login')} 
              className="bg-[#1E1E1E] hover:bg-[#2E2E2E] text-white text-xs font-bold py-2.5 px-5 rounded-full flex items-center space-x-1.5 transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-sm"
            >
              <span>Get Started</span>
              <ArrowRight size={13} className="stroke-[3]" />
            </button>
          </div>
        </header>
      </div>

      {/* Main Content Layout */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-36 pb-24 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Support info & quick contact anchors */}
          <div className="col-span-1 lg:col-span-5 text-left space-y-8">
            
            <div className="inline-flex items-center space-x-2 bg-white/45 backdrop-blur-md border border-white/25 px-3.5 py-1.5 rounded-full shadow-xs">
              <Sparkles size={12} className="text-[#F97316]" />
              <span className="text-[10px] font-black text-[#1E1E1E] uppercase tracking-widest">
                TALENT INTEGRATION TEAM
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight leading-[1.1] text-[#1E1E1E]">
                Let's discuss <br />
                your <span className="bg-gradient-to-r from-[#8B5CF6] to-[#F97316] bg-clip-text text-transparent">talent strategy.</span>
              </h1>
              <p className="text-[#6E6E6E] text-sm leading-relaxed font-medium">
                Want a custom product demo or need enterprise-level custom integrations? Fill out the form and our solutions engineering team will reply within 4 hours.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="space-y-4 pt-2">
              
              {/* Mail Card */}
              <div className="flex items-center space-x-4 p-4 bg-white/40 backdrop-blur-md border border-white/25 rounded-2xl shadow-xs hover:bg-white/60 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#F3EBE5] text-[#8B5CF6] flex items-center justify-center shadow-xs">
                  <Mail size={18} className="stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="text-[11px] font-black text-[#1E1E1E] uppercase tracking-wider">Email Channels</h4>
                  <span className="text-xs font-bold text-[#6E6E6E] mt-0.5 block">support@hrinsight.com</span>
                </div>
              </div>

              {/* Phone Card */}
              <div className="flex items-center space-x-4 p-4 bg-white/40 backdrop-blur-md border border-white/25 rounded-2xl shadow-xs hover:bg-white/60 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#F3EBE5] text-[#F97316] flex items-center justify-center shadow-xs">
                  <Phone size={18} className="stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="text-[11px] font-black text-[#1E1E1E] uppercase tracking-wider">Hotline Support</h4>
                  <span className="text-xs font-bold text-[#6E6E6E] mt-0.5 block">+1 (800) 555-HYRE</span>
                </div>
              </div>

              {/* Location Card */}
              <div className="flex items-center space-x-4 p-4 bg-white/40 backdrop-blur-md border border-white/25 rounded-2xl shadow-xs hover:bg-white/60 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#F3EBE5] text-[#8B5CF6] flex items-center justify-center shadow-xs">
                  <MapPin size={18} className="stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="text-[11px] font-black text-[#1E1E1E] uppercase tracking-wider">Global Headquarters</h4>
                  <span className="text-xs font-bold text-[#6E6E6E] mt-0.5 block">San Francisco, CA & New Delhi, India</span>
                </div>
              </div>

            </div>

            {/* Quick response stats */}
            <div className="flex items-center space-x-2 pt-2 text-xs font-bold text-[#6E6E6E]">
              <Clock size={15} className="text-[#8B5CF6]" />
              <span>Average response time: <strong>3.8 minutes</strong></span>
            </div>

          </div>

          {/* RIGHT COLUMN: Premium Contact Form Card */}
          <div className="col-span-1 lg:col-span-7">
            
            <div className="bg-white border border-[#F3EBE5] rounded-[36px] p-8 md:p-10 shadow-2xl relative overflow-hidden">
              
              {submitted ? (
                /* Interactive success animation state */
                <div className="py-12 px-4 flex flex-col items-center justify-center text-center space-y-6 animate-pulse-slow">
                  <div className="w-20 h-20 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center border-2 border-emerald-500/30">
                    <CheckCircle2 size={44} className="stroke-[2.5]" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="font-serif font-black text-2xl text-[#1E1E1E]">Message sent successfully!</h2>
                    <p className="text-xs text-gray-500 font-semibold max-w-sm mx-auto">
                      Thank you for connecting. One of our Talent Strategists will reach out to you at your corporate email shortly.
                    </p>
                  </div>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="border-2 border-[#1E1E1E] hover:bg-[#1E1E1E] hover:text-white font-extrabold text-xs py-3 px-6 rounded-full transition-all active:scale-95"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                /* Primary Contact Form */
                <form onSubmit={handleSubmit} className="space-y-6 text-left">
                  <div className="space-y-2">
                    <h2 className="font-serif font-black text-2xl text-[#1E1E1E]">Connect Instantly</h2>
                    <p className="text-xs text-gray-500 font-semibold">Enter your corporate details to set up an evaluation bridge.</p>
                  </div>

                  <div className="space-y-4">
                    
                    {/* Full Name input */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-wider text-[#6E6E6E] block">Full Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Manik Tyagi"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full bg-[#FCF6F0]/40 border border-[#F3EBE5] rounded-xl px-4 py-3 text-sm font-semibold text-[#1E1E1E] placeholder:text-gray-400 focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] transition-all"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-wider text-[#6E6E6E] block">Corporate Email Address</label>
                      <input 
                        type="email" 
                        required
                        placeholder="e.g. manik@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-[#FCF6F0]/40 border border-[#F3EBE5] rounded-xl px-4 py-3 text-sm font-semibold text-[#1E1E1E] placeholder:text-gray-400 focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] transition-all"
                      />
                    </div>

                    {/* Dropdown selector */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-wider text-[#6E6E6E] block">Inquiry Subject</label>
                      <select 
                        value={formData.subject}
                        onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                        className="w-full bg-[#FCF6F0]/45 border border-[#F3EBE5] rounded-xl px-4 py-3 text-sm font-semibold text-[#1E1E1E] focus:outline-none focus:border-[#8B5CF6] transition-all"
                      >
                        <option value="Enterprise Pricing">Enterprise Pricing Packages</option>
                        <option value="Custom Integration">Custom API / Database Integrations</option>
                        <option value="Request Demo">Live Platform Demonstration</option>
                        <option value="General Questions">General Questions</option>
                      </select>
                    </div>

                    {/* Textarea */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-wider text-[#6E6E6E] block">Your Message</label>
                      <textarea 
                        rows="4"
                        required
                        placeholder="Tell us about your team size, tech stack, or upskilling requirements..."
                        value={formData.message}
                        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        className="w-full bg-[#FCF6F0]/40 border border-[#F3EBE5] rounded-xl px-4 py-3 text-sm font-semibold text-[#1E1E1E] placeholder:text-gray-400 focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] resize-none transition-all"
                      ></textarea>
                    </div>

                  </div>

                  {/* Submission gradient button */}
                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-[#8B5CF6] to-[#F97316] hover:brightness-105 active:scale-95 disabled:opacity-75 text-white font-extrabold text-xs py-4 rounded-xl flex items-center justify-center space-x-2 shadow-md shadow-[#8B5CF6]/10 transition-all duration-200"
                  >
                    {loading ? (
                      <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                    ) : (
                      <>
                        <span>Submit Corporate Inquiry</span>
                        <Send size={13} className="stroke-[2.5]" />
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>

          </div>

        </div>

      </section>

      {/* Sponsors Brand Logos Row */}
      <section className="border-y border-[#F3EBE5] py-10 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[10px] font-black uppercase tracking-widest text-[#6E6E6E] mb-6">Trusted by fast-growing startups worldwide</p>
          <div className="flex flex-wrap items-center justify-center gap-12 sm:gap-20 opacity-60">
            <div className="flex items-center space-x-1.5 font-display font-black text-sm text-[#1E1E1E] tracking-wider select-none">
              <Layers size={16} className="text-[#8B5CF6]" />
              <span>SHELLS</span>
            </div>
            <div className="flex items-center space-x-1.5 font-display font-black text-sm text-[#1E1E1E] tracking-wider select-none">
              <Sparkles size={16} className="text-[#F97316]" />
              <span>SmartFinder</span>
            </div>
            <div className="flex items-center space-x-1.5 font-display font-black text-sm text-[#1E1E1E] tracking-wider select-none">
              <Activity size={16} className="text-[#8B5CF6]" />
              <span>Zoomerr</span>
            </div>
            <div className="flex items-center space-x-1.5 font-display font-black text-sm text-[#1E1E1E] tracking-wider select-none">
              <Cpu size={16} className="text-[#F97316]" />
              <span>kontrastr</span>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Sleek Footer */}
      <footer className="bg-[#1E1E1E] text-white py-16 border-t border-[#1E1E1E]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-white text-[#1E1E1E] flex items-center justify-center font-display font-extrabold text-sm shadow-md">
              H
            </div>
            <div className="flex flex-col text-left">
              <span className="font-serif font-black text-lg tracking-tight text-white leading-none">HR Insight</span>
              <span className="text-[9px] font-black uppercase tracking-widest text-[#F97316] mt-0.5">HUB</span>
            </div>
          </div>
          <span className="text-xs text-gray-400 font-semibold tracking-wide text-center">
            © 2026 HR Insight HUB. Premium Workforce Intelligence. Registered CA2.
          </span>
        </div>
      </footer>

    </div>
  );
}
