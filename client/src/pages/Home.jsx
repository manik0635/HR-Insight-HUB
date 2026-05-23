import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  ArrowRight, Calendar, BarChart2, Star, CheckCircle2, 
  ChevronDown, MessageSquare, Check, Video, Mic, MicOff, 
  User, LogIn, ArrowUpRight, Sparkles, Clock, Activity, Layers, Cpu
} from 'lucide-react';

export default function Home({ setActivePage }) {
  const { theme, token } = useContext(AppContext);
  const [tickerTime, setTickerTime] = useState('00:05:39');
  
  // Dynamic timer counter simulation for high fidelity
  useEffect(() => {
    const timer = setInterval(() => {
      setTickerTime(prev => {
        const parts = prev.split(':').map(Number);
        let seconds = parts[2] + 1;
        let minutes = parts[1];
        let hours = parts[0];
        if (seconds >= 60) {
          seconds = 0;
          minutes += 1;
        }
        if (minutes >= 60) {
          minutes = 0;
          hours += 1;
        }
        return [hours, minutes, seconds]
          .map(v => String(v).padStart(2, '0'))
          .join(':');
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const candidates = [
    {
      name: 'SIDDHARTH GUPTA',
      role: 'AI Research Scientist',
      bg: 'bg-[#FDE047]', // Yellow
      img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80',
      stagger: 'translate-y-6'
    },
    {
      name: 'GAUTAM NAIR',
      role: 'Operations Lead',
      bg: 'bg-[#60A5FA]', // Blue
      img: 'https://images.unsplash.com/photo-1624561172888-ac93c696e10c?w=300&auto=format&fit=crop&q=80',
      stagger: 'translate-y-2'
    },
    {
      name: 'MEGHNA IYER',
      role: 'Web Dev & Django Guru',
      bg: 'bg-[#F472B6]', // Pink
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      stagger: '-translate-y-3'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FCF6F0] text-[#1E1E1E] overflow-x-hidden selection:bg-[#8B5CF6]/15 selection:text-[#8B5CF6] font-sans relative">
      
      {/* Dynamic inline keyframe style for floating and animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-8px) scale(1.01); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.8; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        @keyframes wave-bounce {
          0%, 100% { transform: scaleY(0.3); }
          50% { transform: scaleY(1); }
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        .wave-bar {
          transform-origin: bottom;
          animation: wave-bounce 1.2s ease-in-out infinite;
        }
      `}} />

      {/* Background gradients and visual grid inspired by Livo */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#EADFD5_1px,transparent_1px),linear-gradient(to_bottom,#EADFD5_1px,transparent_1px)] bg-[size:6rem_6rem] opacity-[0.25] pointer-events-none"></div>
      <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#8B5CF6]/5 to-[#F97316]/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-[-5%] w-[400px] h-[400px] rounded-full bg-[#8B5CF6]/5 blur-[100px] pointer-events-none"></div>

      {/* Header bar - Floating Frozen Glassmorphism */}
      <div className="fixed top-4 left-0 right-0 z-50 px-4 pointer-events-none">
        <header className="max-w-7xl mx-auto px-6 md:px-10 h-20 rounded-full bg-white/40 backdrop-blur-xl border border-white/30 shadow-lg flex items-center justify-between transition-all duration-300 pointer-events-auto">
          
          {/* Left Logo - Inline custom modern SVG */}
          <div 
            onClick={() => setActivePage('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            {/* Custom geometric square black logo badge */}
            <div className="w-9 h-9 rounded-xl bg-[#1E1E1E] text-white flex items-center justify-center font-display font-extrabold text-sm shadow-sm transition-all group-hover:scale-105 group-hover:shadow-md">
              <svg viewBox="0 0 24 24" fill="none" className="w-4.5 h-4.5 text-white" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" fill="url(#logo-grad)" stroke="none" />
                <defs>
                  <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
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
          
          {/* Center Nav - Clean light charcoal links */}
          <nav className="hidden md:flex items-center space-x-10">
            <a 
              href="#" 
              onClick={(e) => { 
                e.preventDefault(); 
                window.scrollTo({ top: 0, behavior: 'smooth' }); 
              }} 
              className="text-[#1E1E1E] text-sm font-bold tracking-wide transition-colors border-b-2 border-[#8B5CF6] pb-1"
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
              className="text-[#6E6E6E] hover:text-[#1E1E1E] text-sm font-semibold tracking-wide transition-colors"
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

          {/* Right Actions - Rounded border buttons */}
          <div className="flex items-center space-x-4">
            {/* Login Text Pill Button */}
            <button 
              onClick={() => setActivePage('login')} 
              className="px-5 py-2.5 rounded-full border border-white/30 bg-white/50 backdrop-blur-md text-[#6E6E6E] hover:text-[#1E1E1E] hover:border-[#1E1E1E] text-xs font-bold transition-all duration-200 hover:scale-105 active:scale-95 shadow-xs"
            >
              Log In
            </button>
            
            {/* Main Action Pill button */}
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

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-28 pb-24 relative z-10">
        
        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* HERO LEFT COLUMN: Editorial Text & CTAs */}
          <div className="col-span-1 lg:col-span-6 space-y-8 text-left">
            
            {/* Live Indicator Pill */}
            <div className="inline-flex items-center space-x-2 bg-white/45 backdrop-blur-md border border-white/25 px-3.5 py-1.5 rounded-full shadow-xs">
              <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#F97316] animate-pulse"></span>
              <span className="text-[10px] font-black text-[#1E1E1E] uppercase tracking-widest">
                🔥 Live Competency Gap Analysis
              </span>
            </div>

            {/* Editorial Title - Livo Inspired */}
            <div className="space-y-4">
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-[62px] tracking-tight leading-[1.08] text-[#1E1E1E]">
                <span className="bg-gradient-to-r from-[#8B5CF6] to-[#F97316] bg-clip-text text-transparent">AI analysis</span> <br />
                for real-time discussions.
              </h1>
            </div>

            {/* Description */}
            <p className="text-[#6E6E6E] text-sm sm:text-base leading-relaxed max-w-xl font-medium">
              HR Insight HUB automatically records your organizational talent meetings, maps instant competency gaps, and delivers live real-time workforce analysis and upskilling tracks — all without manual sheets or audits.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              
              {/* Premium Gradient Pill Button */}
              <button 
                onClick={() => setActivePage('login')}
                className="bg-gradient-to-r from-[#8B5CF6] to-[#F97316] hover:brightness-105 active:scale-95 text-white font-extrabold text-sm py-4 px-8 rounded-full flex items-center justify-center space-x-3 shadow-lg shadow-[#8B5CF6]/15 transition-all duration-200"
              >
                <span>Start for free</span>
                <div className="w-6 h-6 rounded-full bg-white text-[#8B5CF6] flex items-center justify-center">
                  <ArrowRight size={13} className="stroke-[3.5]" />
                </div>
              </button>

              {/* Pill Outline Button */}
              <button 
                onClick={() => setActivePage('contact')}
                className="border-2 border-[#1E1E1E] hover:bg-[#1E1E1E] hover:text-white font-extrabold text-sm py-4 px-8 rounded-full flex items-center justify-center transition-all duration-200 active:scale-95"
              >
                Contact us
              </button>

            </div>

            {/* Trust Badges Row */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#6E6E6E] pt-2">
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 size={14} className="text-[#8B5CF6] stroke-[2.5]" />
                <span>31-day free trial</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 size={14} className="text-[#8B5CF6] stroke-[2.5]" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 size={14} className="text-[#8B5CF6] stroke-[2.5]" />
                <span>Cancel anytime</span>
              </div>
            </div>

          </div>

          {/* HERO RIGHT COLUMN: Interactive High-Fidelity Livo Collage */}
          <div className="col-span-1 lg:col-span-6 relative flex items-center justify-center h-[520px] lg:h-[550px] w-full select-none">
            
            {/* SVG Interactive bezier paths backdrop */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Connection lines from webcams to mobile simulator in the center */}
                
                {/* Top Left Path */}
                <path d="M 110 110 Q 200 130 250 250" stroke="#EADFD5" strokeWidth="2" strokeDasharray="6 6" />
                <path d="M 110 110 Q 200 130 250 250" stroke="url(#line-grad-purple)" strokeWidth="2" strokeDasharray="6 6" />
                
                {/* Top Right Path */}
                <path d="M 490 110 Q 400 130 350 250" stroke="#EADFD5" strokeWidth="2" strokeDasharray="6 6" />
                <path d="M 490 110 Q 400 130 350 250" stroke="url(#line-grad-orange)" strokeWidth="2" strokeDasharray="6 6" />
                
                {/* Bottom Left Path */}
                <path d="M 110 490 Q 200 470 250 350" stroke="#EADFD5" strokeWidth="2" strokeDasharray="6 6" />
                
                {/* Bottom Right Path */}
                <path d="M 490 490 Q 400 470 350 350" stroke="#EADFD5" strokeWidth="2" strokeDasharray="6 6" />

                {/* Animated glowing nodes using standard SVG animateMotion */}
                {/* Node 1: Top-Left (Purple) */}
                <circle r="5" fill="#8B5CF6" className="filter drop-shadow-[0_0_6px_#8B5CF6]">
                  <animateMotion path="M 110 110 Q 200 130 250 250" dur="4s" repeatCount="indefinite" />
                </circle>
                
                {/* Node 2: Top-Right (Orange) */}
                <circle r="5" fill="#F97316" className="filter drop-shadow-[0_0_6px_#F97316]">
                  <animateMotion path="M 490 110 Q 400 130 350 250" dur="3.2s" repeatCount="indefinite" />
                </circle>
                
                {/* Node 3: Bottom-Left (Purple/Pink) */}
                <circle r="5" fill="#8B5CF6" className="filter drop-shadow-[0_0_6px_#8B5CF6]">
                  <animateMotion path="M 110 490 Q 200 470 250 350" dur="5s" repeatCount="indefinite" />
                </circle>

                {/* Node 4: Bottom-Right (Beige/Orange) */}
                <circle r="5" fill="#F97316" className="filter drop-shadow-[0_0_6px_#F97316]">
                  <animateMotion path="M 490 490 Q 400 470 350 350" dur="4.2s" repeatCount="indefinite" />
                </circle>

                {/* Definitions for gorgeous gradients */}
                <defs>
                  <linearGradient id="line-grad-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#FCF6F0" stopOpacity="0.1" />
                  </linearGradient>
                  <linearGradient id="line-grad-orange" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F97316" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#FCF6F0" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* 1. CENTRAL MOBILE UI SIMULATOR (Meeting Analyzer Card) */}
            <div className="absolute z-20 w-[270px] sm:w-[290px] bg-white/40 backdrop-blur-lg border border-white/30 rounded-[36px] p-5 shadow-2xl flex flex-col space-y-4 animate-float-slow">
              
              {/* Simulator Header */}
              <div className="flex items-center justify-between border-b border-white/20 pb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></div>
                  <span className="text-[10px] font-black text-[#1E1E1E] uppercase tracking-wider">
                    Analysing...
                  </span>
                </div>
                <div className="flex items-center space-x-1 text-[#6E6E6E]">
                  <Clock size={11} />
                  <span className="text-[11px] font-bold font-mono">{tickerTime}</span>
                </div>
              </div>

              {/* Title & Stats */}
              <div>
                <h4 className="font-serif font-black text-sm text-[#1E1E1E]">Senior React Developer Interview</h4>
                <p className="text-[9px] text-[#6E6E6E] font-semibold mt-0.5">Competency Evaluation Log</p>
              </div>

              {/* Active Voice Waveform Visualization */}
              <div className="bg-white/45 backdrop-blur-md rounded-2xl p-3 border border-white/25">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] font-black uppercase tracking-wider text-[#6E6E6E] flex items-center gap-1">
                    <Activity size={10} className="text-[#8B5CF6]" /> Audio Wave
                  </span>
                  <span className="text-[9px] font-extrabold text-[#8B5CF6]">92kbps (HQ)</span>
                </div>
                {/* Horizontal vertical-bar rows */}
                <div className="flex items-end justify-between h-9 px-1 pt-1 gap-1">
                  <div className="w-1 bg-[#8B5CF6] rounded-full wave-bar h-5" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-1 bg-[#8B5CF6]/85 rounded-full wave-bar h-8" style={{animationDelay: '0.3s'}}></div>
                  <div className="w-1 bg-[#F97316] rounded-full wave-bar h-6" style={{animationDelay: '0.5s'}}></div>
                  <div className="w-1 bg-[#F97316]/80 rounded-full wave-bar h-3" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-1 bg-[#8B5CF6] rounded-full wave-bar h-7" style={{animationDelay: '0.4s'}}></div>
                  <div className="w-1 bg-[#8B5CF6] rounded-full wave-bar h-9" style={{animationDelay: '0.7s'}}></div>
                  <div className="w-1 bg-[#F97316] rounded-full wave-bar h-4" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-1 bg-[#8B5CF6]/90 rounded-full wave-bar h-7" style={{animationDelay: '0.6s'}}></div>
                  <div className="w-1 bg-[#F97316] rounded-full wave-bar h-3" style={{animationDelay: '0.3s'}}></div>
                  <div className="w-1 bg-[#8B5CF6] rounded-full wave-bar h-5" style={{animationDelay: '0.5s'}}></div>
                </div>
              </div>

              {/* Speech Transcription & Gap Mapping */}
              <div className="space-y-2">
                <p className="text-[9px] font-black uppercase tracking-widest text-[#6E6E6E]">Live Transcription feed</p>
                
                {/* Speaker 1 */}
                <div className="p-2.5 rounded-xl bg-white/50 border border-white/20 flex flex-col space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-extrabold text-[#1E1E1E]">Manik Tyagi (Worker)</span>
                    <span className="text-[8px] bg-emerald-500/10 text-emerald-600 font-bold px-1 py-0.2 rounded border border-emerald-500/20">Speaking</span>
                  </div>
                  <p className="text-[10px] text-[#6E6E6E] leading-normal font-medium italic">
                    "I build high-scale UI features using React 19 concurrences."
                  </p>
                </div>

                {/* AI Competency Mapping Action */}
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#8B5CF6]/10 to-[#F97316]/10 backdrop-blur-md border border-white/30 flex flex-col space-y-1.5">
                  <div className="flex items-center space-x-1">
                    <Sparkles size={11} className="text-[#8B5CF6]" />
                    <span className="text-[9px] font-black text-[#8B5CF6] uppercase tracking-wider">AI Gap Match Recommendation</span>
                  </div>
                  <div className="text-[9px] text-[#1E1E1E] leading-tight">
                    <p className="font-extrabold">Requirement: React 19 Concurrent API</p>
                    <div className="flex items-center justify-between mt-1 pt-1 border-t border-white/20">
                      <span className="text-emerald-600 font-bold">✓ Bridge Successful</span>
                      <span className="text-[8px] bg-[#8B5CF6] text-white font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-wider">Auto assigned Course</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom simulator controllers */}
              <div className="flex items-center justify-between pt-1 border-t border-white/20">
                <button className="w-8 h-8 rounded-full bg-white/50 border border-white/20 flex items-center justify-center text-[#6E6E6E] hover:text-[#1E1E1E]">
                  <Mic size={13} className="stroke-[2.5]" />
                </button>
                <button 
                  onClick={() => setActivePage('login')}
                  className="w-16 py-1.5 rounded-full bg-red-500 text-white font-extrabold text-[10px] uppercase tracking-wider hover:bg-red-600 shadow-sm"
                >
                  End Call
                </button>
                <button className="w-8 h-8 rounded-full bg-white/50 border border-white/20 flex items-center justify-center text-[#6E6E6E] hover:text-[#1E1E1E]">
                  <Video size={13} className="stroke-[2.5]" />
                </button>
              </div>

            </div>

            {/* 2. FLOATING PROFESSIONAL CAMERA FEED 1 (Top Left) */}
            <div className="absolute top-4 left-2 z-10 w-[130px] sm:w-[145px] bg-white/35 backdrop-blur-md border border-white/25 rounded-[24px] p-2 shadow-lg transition-transform duration-300 hover:scale-105">
              <div className="relative h-20 sm:h-24 rounded-2xl overflow-hidden bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80" 
                  alt="Siddharth Gupta" 
                  className="w-full h-full object-cover" 
                />
                {/* Top overlay indicator */}
                <div className="absolute top-2 left-2 bg-[#1E1E1E]/75 backdrop-blur-xs px-2 py-0.5 rounded-full flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <span className="text-[7.5px] font-bold text-white uppercase tracking-widest">Active</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-2 px-1">
                <div>
                  <h5 className="text-[9px] font-black text-[#1E1E1E] leading-none uppercase">SIDDHARTH GUPTA</h5>
                  <span className="text-[7.5px] text-[#6E6E6E] font-bold mt-0.5 block leading-none">AI Research</span>
                </div>
                <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center text-green-600">
                  <Mic size={10} className="stroke-[3]" />
                </div>
              </div>
            </div>

            {/* 3. FLOATING PROFESSIONAL CAMERA FEED 2 (Top Right) */}
            <div className="absolute top-4 right-2 z-10 w-[130px] sm:w-[145px] bg-white/35 backdrop-blur-md border border-white/25 rounded-[24px] p-2 shadow-lg transition-transform duration-300 hover:scale-105">
              <div className="relative h-20 sm:h-24 rounded-2xl overflow-hidden bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1624561172888-ac93c696e10c?w=300&auto=format&fit=crop&q=80" 
                  alt="Gautam Nair" 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute top-2 left-2 bg-[#1E1E1E]/75 backdrop-blur-xs px-2 py-0.5 rounded-full flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <span className="text-[7.5px] font-bold text-white uppercase tracking-widest">Active</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-2 px-1">
                <div>
                  <h5 className="text-[9px] font-black text-[#1E1E1E] leading-none uppercase">GAUTAM NAIR</h5>
                  <span className="text-[7.5px] text-[#6E6E6E] font-bold mt-0.5 block leading-none">Operations Lead</span>
                </div>
                <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center text-green-600">
                  <Mic size={10} className="stroke-[3]" />
                </div>
              </div>
            </div>

            {/* 4. FLOATING PROFESSIONAL CAMERA FEED 3 (Bottom Left) */}
            <div className="absolute bottom-4 left-2 z-10 w-[130px] sm:w-[145px] bg-white/35 backdrop-blur-md border border-white/25 rounded-[24px] p-2 shadow-lg transition-transform duration-300 hover:scale-105">
              <div className="relative h-20 sm:h-24 rounded-2xl overflow-hidden bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80" 
                  alt="Chetan Sharma" 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute top-2 left-2 bg-[#1E1E1E]/75 backdrop-blur-xs px-2 py-0.5 rounded-full flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                  <span className="text-[7.5px] font-bold text-white uppercase tracking-widest">Quiet</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-2 px-1">
                <div>
                  <h5 className="text-[9px] font-black text-[#1E1E1E] leading-none uppercase">CHETAN SHARMA</h5>
                  <span className="text-[7.5px] text-[#6E6E6E] font-bold mt-0.5 block leading-none">UI/UX Designer</span>
                </div>
                <div className="w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center text-red-600">
                  <MicOff size={10} className="stroke-[2.5]" />
                </div>
              </div>
            </div>

            {/* 5. FLOATING PROFESSIONAL CAMERA FEED 4 (Bottom Right) */}
            <div className="absolute bottom-4 right-2 z-10 w-[130px] sm:w-[145px] bg-white/35 backdrop-blur-md border border-white/25 rounded-[24px] p-2 shadow-lg transition-transform duration-300 hover:scale-105">
              <div className="relative h-20 sm:h-24 rounded-2xl overflow-hidden bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80" 
                  alt="Meghna Iyer" 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute top-2 left-2 bg-[#1E1E1E]/75 backdrop-blur-xs px-2 py-0.5 rounded-full flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <span className="text-[7.5px] font-bold text-white uppercase tracking-widest">Active</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-2 px-1">
                <div>
                  <h5 className="text-[9px] font-black text-[#1E1E1E] leading-none uppercase">MEGHNA IYER</h5>
                  <span className="text-[7.5px] text-[#6E6E6E] font-bold mt-0.5 block leading-none">Django Guru</span>
                </div>
                <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center text-green-600">
                  <Mic size={10} className="stroke-[3]" />
                </div>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* Promo Bottom Alert Banner Pill */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-16">
        <div className="bg-white/40 backdrop-blur-md rounded-full border border-white/20 py-4 px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm max-w-5xl mx-auto">
          <div className="flex items-center space-x-3 text-center sm:text-left">
            <span className="bg-[#1E1E1E] text-white text-[9.5px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest leading-none">Promo</span>
            <p className="text-xs font-bold text-[#1E1E1E]">
              Enjoy 50% off premium features for first 3 months — 21 days remaining
            </p>
          </div>
          <button 
            onClick={() => setActivePage('login')}
            className="flex items-center space-x-1.5 text-xs font-extrabold text-[#8B5CF6] hover:text-[#7C3AED] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Start 14 days trial</span>
            <ArrowUpRight size={14} className="stroke-[3]" />
          </button>
        </div>
      </section>

      {/* Sponsors Brand Logos Row (Monochrome, Elegant) */}
      <section className="border-y border-[#F3EBE5] py-10 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[10px] font-black uppercase tracking-widest text-[#6E6E6E] mb-6">Trusted by fast-growing startups worldwide</p>
          <div className="flex flex-wrap items-center justify-center gap-12 sm:gap-20 opacity-60">
            
            {/* Shells */}
            <div className="flex items-center space-x-1.5 font-display font-black text-sm text-[#1E1E1E] tracking-wider select-none">
              <Layers size={16} className="text-[#8B5CF6]" />
              <span>SHELLS</span>
            </div>

            {/* SmartFinder */}
            <div className="flex items-center space-x-1.5 font-display font-black text-sm text-[#1E1E1E] tracking-wider select-none">
              <Sparkles size={16} className="text-[#F97316]" />
              <span>SmartFinder</span>
            </div>

            {/* Zoomerr */}
            <div className="flex items-center space-x-1.5 font-display font-black text-sm text-[#1E1E1E] tracking-wider select-none">
              <Activity size={16} className="text-[#8B5CF6]" />
              <span>Zoomerr</span>
            </div>

            {/* kontrastr */}
            <div className="flex items-center space-x-1.5 font-display font-black text-sm text-[#1E1E1E] tracking-wider select-none">
              <Cpu size={16} className="text-[#F97316]" />
              <span>kontrastr</span>
            </div>

            {/* WAVESMARATHON */}
            <div className="flex items-center space-x-1.5 font-display font-black text-sm text-[#1E1E1E] tracking-wider select-none">
              <span className="text-[#8B5CF6]">⚡</span>
              <span>WAVESMARATHON</span>
            </div>

          </div>
        </div>
      </section>

      {/* Value Proposition Tri-Column Grid */}
      <section id="features" className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-white/30 backdrop-blur-md border border-white/25 rounded-3xl p-8 hover:bg-white/50 hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-white/50 border border-white/20 text-[#8B5CF6] flex items-center justify-center mb-6 shadow-xs">
              <Calendar size={22} className="stroke-[2.5]" />
            </div>
            <h3 className="font-serif font-black text-lg text-[#1E1E1E] mb-2">64% Faster Competency Bridging</h3>
            <p className="text-[#6E6E6E] text-xs leading-relaxed">
              Instantly identify gaps during discussions and assign automated micro-learning courses in one click.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white/30 backdrop-blur-md border border-white/25 rounded-3xl p-8 hover:bg-white/50 hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-white/50 border border-white/20 text-[#F97316] flex items-center justify-center mb-6 shadow-xs">
              <BarChart2 size={22} className="stroke-[2.5]" />
            </div>
            <h3 className="font-serif font-black text-lg text-[#1E1E1E] mb-2">Optimize Talent Spend</h3>
            <p className="text-[#6E6E6E] text-xs leading-relaxed">
              Understand internal capabilities before hiring. Save overhead costs by leveraging dynamic worker upskilling.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/30 backdrop-blur-md border border-white/25 rounded-3xl p-8 hover:bg-white/50 hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-white/50 border border-white/20 text-[#8B5CF6] flex items-center justify-center mb-6 shadow-xs">
              <Star size={22} className="stroke-[2.5]" />
            </div>
            <h3 className="font-serif font-black text-lg text-[#1E1E1E] mb-2">Real-Time Team Metrics</h3>
            <p className="text-[#6E6E6E] text-xs leading-relaxed">
              Track team readiness indices, core gap counts, and training progressions dynamically on a consolidated panel.
            </p>
          </div>

        </div>
      </section>

      {/* CTA Bottom Banner Block - Warm Glassmorphism Card */}
      <section id="how" className="max-w-7xl mx-auto px-6 md:px-12 pb-24">
        
        <div className="bg-gradient-to-br from-white/40 via-[#FCF6F0]/50 to-[#FAF2ED]/40 backdrop-blur-lg border border-white/30 rounded-[48px] p-10 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 shadow-xl relative overflow-hidden">
          
          {/* Subtle glowing elements */}
          <div className="absolute -left-16 -bottom-16 w-48 h-48 bg-[#8B5CF6]/5 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute right-12 top-8 w-60 h-60 bg-[#F97316]/5 rounded-full blur-3xl pointer-events-none"></div>

          {/* Left Column Text */}
          <div className="flex-1 space-y-6 text-center lg:text-left z-10">
            <h2 className="font-serif font-black text-3xl sm:text-4xl lg:text-[45px] leading-[1.1] text-[#1E1E1E]">
              We're always here. <br />
              Bridging gaps in real-time.
            </h2>
            
            <p className="text-[#6E6E6E] text-sm max-w-md leading-relaxed mx-auto lg:mx-0 font-medium">
              Discover the optimal role matching for your team and watch competency indices grow together.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start pt-2 text-xs font-bold text-[#1E1E1E]">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-full bg-[#1E1E1E] text-white flex items-center justify-center shadow-xs">
                  <Check size={11} className="stroke-[3.5]" />
                </div>
                <span>Top 0.1% Upskilling Courses</span>
              </div>

              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-full bg-[#1E1E1E] text-white flex items-center justify-center shadow-xs">
                  <Check size={11} className="stroke-[3.5]" />
                </div>
                <span>Automated Feedback Loops</span>
              </div>
            </div>

            <div className="pt-4">
              <button 
                onClick={() => setActivePage('login')}
                className="bg-[#1E1E1E] hover:bg-[#2E2E2E] text-white font-extrabold text-xs px-8 py-4 rounded-2xl shadow-md transition-all hover:scale-105 active:scale-95 flex items-center gap-2 mx-auto lg:mx-0"
              >
                <span>Get started for free</span>
                <ArrowRight size={14} className="stroke-[3]" />
              </button>
            </div>
          </div>

          {/* Right Column Simulator Showcase */}
          <div className="flex-1 max-w-sm w-full relative z-10">
            
            <div className="w-full bg-white/35 backdrop-blur-md rounded-3xl border border-white/25 p-6 shadow-xl flex flex-col space-y-4">
              
              {/* Box header */}
              <div className="flex items-center justify-between pb-3 border-b border-white/20">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#6E6E6E]">Ready Candidates</span>
                <span className="text-[9.5px] bg-[#8B5CF6]/10 text-[#8B5CF6] font-bold px-2 py-0.5 rounded-full">3 Matches</span>
              </div>

              {/* Profiles */}
              <div className="space-y-3">
                {candidates.map((cand, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 border border-white/10 rounded-2xl bg-[#FCF6F0]/20 hover:bg-[#FCF6F0]/40 transition-colors">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={cand.img} 
                        alt={cand.name} 
                        className="w-9 h-9 rounded-full object-cover border border-white/25" 
                      />
                      <div className="text-left">
                        <p className="text-[10px] font-black text-[#1E1E1E]">{cand.name}</p>
                        <span className="text-[9px] text-[#6E6E6E] font-semibold">{cand.role}</span>
                      </div>
                    </div>
                    <span className="bg-emerald-500/10 text-emerald-600 text-[9px] font-black px-2 py-0.5 rounded border border-emerald-500/20">
                      98% Ready
                    </span>
                  </div>
                ))}
              </div>

              {/* Action */}
              <button 
                onClick={() => setActivePage('login')}
                className="w-full text-center py-3 bg-[#1E1E1E] hover:bg-[#2E2E2E] text-white rounded-2xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
              >
                <span>Submit Hiring Assessment</span>
                <ArrowRight size={13} className="stroke-[3]" />
              </button>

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
