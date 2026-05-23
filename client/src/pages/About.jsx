import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  ArrowRight, Award, CheckCircle2, ShieldAlert, 
  Users, Layers, Sparkles, Cpu, Activity, LogIn
} from 'lucide-react';

export default function About({ setActivePage }) {
  const { token } = useContext(AppContext);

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
                <rect x="3" y="14" width="7" height="7" rx="1.5" fill="url(#logo-grad-about)" stroke="none" />
                <defs>
                  <linearGradient id="logo-grad-about" x1="0%" y1="0%" x2="100%" y2="100%">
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
              className="text-[#1E1E1E] text-sm font-bold tracking-wide transition-colors border-b-2 border-[#8B5CF6] pb-1"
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

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-36 pb-20 relative z-10 text-center">
        <div className="inline-flex items-center space-x-2 bg-white/45 backdrop-blur-md border border-white/25 px-3.5 py-1.5 rounded-full shadow-xs mb-6">
          <Sparkles size={12} className="text-[#8B5CF6]" />
          <span className="text-[10px] font-black text-[#1E1E1E] uppercase tracking-widest">
            OUR MISSION & STORY
          </span>
        </div>
        
        <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-[#1E1E1E] max-w-4xl mx-auto mb-6">
          Bridging organizational <br />
          <span className="bg-gradient-to-r from-[#8B5CF6] to-[#F97316] bg-clip-text text-transparent">competency gaps</span> in real-time.
        </h1>
        
        <p className="text-[#6E6E6E] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium mb-12">
          HR Insight HUB was founded with a singular purpose: to replace outdated, manual upskilling workflows with fluid, AI-driven competency insights. We help enterprise teams measure, analyze, and elevate internal capabilities instantly.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { value: '12K+', label: 'Skills Analyzed' },
            { value: '94%', label: 'Upskilling Success Rate' },
            { value: '64%', label: 'Time Saved in Audits' },
            { value: '50+', label: 'Enterprise Customers' }
          ].map((stat, i) => (
            <div key={i} className="bg-white/40 backdrop-blur-md border border-white/20 rounded-3xl p-6 shadow-sm">
              <h3 className="font-serif font-black text-3xl sm:text-4xl text-[#1E1E1E] bg-gradient-to-br from-[#1E1E1E] to-[#6E6E6E] bg-clip-text text-transparent">{stat.value}</h3>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 relative z-10">
        <div className="bg-gradient-to-br from-white/40 via-[#FCF6F0]/50 to-[#FAF2ED]/40 backdrop-blur-lg border border-white/30 rounded-[48px] p-10 md:p-16 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-left">
              <h2 className="font-serif font-black text-3xl sm:text-4xl leading-tight text-[#1E1E1E]">
                Why HR Insight HUB?
              </h2>
              <p className="text-[#6E6E6E] text-sm leading-relaxed font-medium">
                Traditional talent databases are static, inaccurate, and quickly become obsolete. Our real-time evaluation engine integrates with your workplace activities, dynamically updating capability indices as your workers learn.
              </p>
              <div className="space-y-3 pt-2">
                {[
                  'Automated Radar Matching over standard requirements',
                  'Dynamic score weights for tailored career progression planning',
                  'Seamless L&D integration that auto-upgrades skill metrics upon completion'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3 text-xs font-bold text-[#1E1E1E]">
                    <CheckCircle2 size={16} className="text-[#8B5CF6] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Semantic Matching', desc: 'Our AI engine understands natural language in resumes, mapping true proficiency markers beyond raw keywords.', icon: Cpu, color: 'text-[#8B5CF6]' },
                { title: 'Zero Attrition Bias', desc: 'Uncover deep capabilities within your existing workforce before considering high-cost external hiring rounds.', icon: Users, color: 'text-[#F97316]' },
                { title: 'Real-Time Radars', desc: 'See immediate skill gaps side-by-side using interactive multi-dimensional radar visualizations.', icon: ShieldAlert, color: 'text-[#8B5CF6]' },
                { title: 'Continuous Feedback', desc: 'Managers and workers communicate continuously through pre-seeded metrics and quick learning milestones.', icon: Activity, color: 'text-[#F97316]' }
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <div key={i} className="bg-white/50 border border-white/20 rounded-3xl p-6 text-left hover:scale-[1.02] transition-transform duration-300">
                    <div className={`w-10 h-10 rounded-2xl bg-white flex items-center justify-center mb-4 shadow-xs ${card.color}`}>
                      <Icon size={20} className="stroke-[2.5]" />
                    </div>
                    <h4 className="font-serif font-black text-sm text-[#1E1E1E] mb-1">{card.title}</h4>
                    <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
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

      {/* CTA section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-center">
        <div className="bg-gradient-to-r from-[#8B5CF6] to-[#F97316] p-[1px] rounded-[36px] max-w-3xl mx-auto shadow-lg">
          <div className="bg-[#FCF6F0] rounded-[35px] p-8 sm:p-12 space-y-6">
            <h3 className="font-serif font-black text-2xl sm:text-3xl text-[#1E1E1E]">Ready to unlock talent intelligence?</h3>
            <p className="text-[#6E6E6E] text-xs sm:text-sm font-semibold max-w-md mx-auto">
              Get started with our premium, dual-database fail-safe workspace and evaluate competency matrices within minutes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button 
                onClick={() => setActivePage('login')}
                className="bg-gradient-to-r from-[#8B5CF6] to-[#F97316] hover:brightness-105 active:scale-95 text-white font-extrabold text-sm py-3.5 px-8 rounded-full shadow-md transition-all whitespace-nowrap"
              >
                Start free evaluation
              </button>
              <button 
                onClick={() => setActivePage('contact')}
                className="border-2 border-[#1E1E1E] hover:bg-[#1E1E1E] hover:text-white font-extrabold text-sm py-3.5 px-8 rounded-full transition-all active:scale-95 whitespace-nowrap"
              >
                Contact Sales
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
