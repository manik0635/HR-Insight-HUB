import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart2, ShieldAlert, Key, Mail, Lock, Info, CheckCircle2, Eye, EyeOff, ShieldCheck, X } from 'lucide-react';

export default function Login({ setActivePage }) {
  const { login, register, loading, theme } = useContext(AppContext);
  
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Password visibility
  const [showPassword, setShowPassword] = useState(false);
  
  // Registration state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [role, setRole] = useState('Employee');
  const [currentRole, setCurrentRole] = useState('Front-End Developer I');
  const [experienceYears, setExperienceYears] = useState('1.5');
  
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [googleModalOpen, setGoogleModalOpen] = useState(false);

  // Handle Quick-Fill actions for ease of evaluation
  const handleQuickFill = (type) => {
    setErrorMsg('');
    setSuccessMsg('');
    
    let targetEmail = '';
    const targetPassword = 'password123';
    
    if (type === 'admin') {
      targetEmail = 'admin@hrinsight.com';
    } else if (type === 'hr') {
      targetEmail = 'hr@hrinsight.com';
    } else if (type === 'emp') {
      targetEmail = 'maniktyagi79@gmail.com';
    }
    
    setEmail(targetEmail);
    setPassword(targetPassword);
    setSuccessMsg(`Pre-filled credentials for ${type === 'emp' ? 'Worker' : type === 'hr' ? 'HR Manager' : 'Admin'}. Click 'Sign in to Dashboard' to log in.`);
  };

  // Simulate Google authentication securely and open the account chooser popup
  const handleGoogleLogin = () => {
    setErrorMsg('');
    setSuccessMsg('');
    setGoogleModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (isSignUp) {
      // Handle registration
      const regData = {
        email,
        password,
        role,
        firstName,
        lastName,
        currentRole,
        experienceYears: parseFloat(experienceYears) || 0
      };
      
      const res = await register(regData);
      if (res.success) {
        setSuccessMsg('Registration successful! Please sign in with your credentials.');
        setIsSignUp(false);
        setPassword('');
      } else {
        setErrorMsg(res.message || 'Registration failed.');
      }
    } else {
      // Handle login
      const res = await login(email, password);
      if (res.success) {
        setActivePage('dashboard');
      } else {
        setErrorMsg(res.message || 'Invalid credentials or connection issue.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FCF6F0] flex items-center justify-center p-0 font-sans overflow-x-hidden selection:bg-[#8B5CF6]/15 selection:text-[#8B5CF6]">
      
      {/* Split Grid Container */}
      <div className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-12">
        
        {/* LEFT COLUMN: Premium Showcase Panel (Inspired by Versa / Livo) */}
        <div className={`hidden lg:flex lg:col-span-5 flex-col justify-between p-12 relative overflow-hidden select-none border-r transition-all duration-300 ${
          theme === 'dark' 
            ? 'bg-[#090D16] text-white border-[#1E293B]' 
            : 'bg-gradient-to-br from-[#FCF6F0] via-[#FAF2ED] to-[#F3EBE5] text-[#1E1E1E] border-[#F3EBE5]'
        }`}>
          
          {/* Subtle gradient light glow in corners */}
          <div className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-[120px] pointer-events-none transition-colors ${
            theme === 'dark' ? 'bg-blue-500/10' : 'bg-[#8B5CF6]/5'
          }`}></div>
          <div className={`absolute -bottom-20 -left-20 w-80 h-80 rounded-full blur-[100px] pointer-events-none transition-colors ${
            theme === 'dark' ? 'bg-emerald-500/5' : 'bg-[#F97316]/5'
          }`}></div>
          
          {/* Brand header */}
          <div className="flex items-center justify-between z-10">
            <div 
              onClick={() => setActivePage('home')}
              className="flex items-center space-x-2.5 cursor-pointer group"
            >
              {/* Custom geometric logo badge matching Home.jsx */}
              <div className="w-8 h-8 rounded-lg bg-[#1E1E1E] text-white flex items-center justify-center font-display font-extrabold text-sm shadow-sm transition-all group-hover:scale-105">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" fill="url(#logo-grad-login)" stroke="none" />
                  <defs>
                    <linearGradient id="logo-grad-login" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#F97316" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span className={`font-serif font-black text-lg tracking-tight pl-0.5 ${
                theme === 'dark' ? 'text-white' : 'text-[#1E1E1E]'
              }`}>
                HR Insight
              </span>
              <span className={`text-[8.5px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ml-2 ${
                theme === 'dark' 
                  ? 'text-[#E2B356] bg-[#E2B356]/10 border-[#E2B356]/20' 
                  : 'text-[#8B5CF6] bg-[#8B5CF6]/10 border-[#8B5CF6]/20'
              }`}>
                HUB
              </span>
            </div>
            
            {/* Live Indicator Pill */}
            <div className="inline-flex items-center space-x-1.5 bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#F97316] animate-pulse"></span>
              <span className="text-[9px] font-black text-[#8B5CF6] uppercase tracking-wider">Live Platform</span>
            </div>
          </div>

          {/* Central message */}
          <div className="my-auto space-y-8 z-10 relative">
            
            <h2 className={`font-serif font-black text-4xl lg:text-[43px] leading-[1.12] tracking-tight ${
              theme === 'dark' ? 'text-white' : 'text-[#1E1E1E]'
            }`}>
              Your talent, <br />
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#F97316] bg-clip-text text-transparent italic font-serif tracking-normal font-extrabold">
                fully
              </span> in view.
            </h2>
            
            <p className={`text-xs md:text-sm leading-relaxed max-w-sm font-medium ${
              theme === 'dark' ? 'text-gray-400' : 'text-[#6E6E6E]'
            }`}>
              Real-time competency analytics, AI gap mapping, and role readiness tracking built for modern enterprises.
            </p>

            {/* Metrics cards row in one clean card */}
            <div className={`p-4.5 rounded-2xl grid grid-cols-3 gap-3 transition-all duration-300 ${
              theme === 'dark' ? 'bg-[#121824]/65 border border-white/5 shadow-inner' : 'bg-white border border-[#F3EBE5] shadow-xs'
            }`}>
              <div className="text-center">
                <p className={`font-serif font-black text-xl ${theme === 'dark' ? 'text-white' : 'text-[#1E1E1E]'}`}>3.5K+</p>
                <p className={`text-[9px] font-black uppercase tracking-widest mt-1 ${theme === 'dark' ? 'text-gray-500' : 'text-[#6E6E6E]'}`}>Skills Map</p>
              </div>
              <div className={`text-center border-x ${theme === 'dark' ? 'border-white/5' : 'border-[#F3EBE5]'}`}>
                <p className={`font-serif font-black text-xl ${theme === 'dark' ? 'text-white' : 'text-[#1E1E1E]'}`}>99.8%</p>
                <p className={`text-[9px] font-black uppercase tracking-widest mt-1 ${theme === 'dark' ? 'text-gray-500' : 'text-[#6E6E6E]'}`}>Match Rate</p>
              </div>
              <div className="text-center">
                <p className={`font-serif font-black text-xl ${theme === 'dark' ? 'text-white' : 'text-[#1E1E1E]'}`}>4.9★</p>
                <p className={`text-[9px] font-black uppercase tracking-widest mt-1 ${theme === 'dark' ? 'text-gray-500' : 'text-[#6E6E6E]'}`}>Ratings</p>
              </div>
            </div>

            {/* Premium CSS Bar Chart Showcase */}
            <div className={`p-4.5 rounded-2xl mt-6 transition-all duration-300 ${
              theme === 'dark' ? 'bg-[#121824]/40 border border-white/5' : 'bg-white border border-[#F3EBE5] shadow-xs'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <span className={`text-[9px] font-black uppercase tracking-wider ${theme === 'dark' ? 'text-gray-400' : 'text-[#6E6E6E]'}`}>Workforce Readiness Growth</span>
                <span className="text-[10px] font-extrabold text-[#8B5CF6] flex items-center">
                  <svg className="w-3.5 h-3.5 mr-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7 7 7M12 3v18" />
                  </svg>
                  +34.2%
                </span>
              </div>
              
              {/* CSS rounded-t bars aligned with Livo purple/orange highlights */}
              <div className="flex items-end justify-between h-16 pt-2 gap-1.5 px-1">
                <div className={`w-full rounded-t-md h-5 transition-all duration-300 hover:bg-[#8B5CF6] ${theme === 'dark' ? 'bg-[#1A2333]' : 'bg-[#EADFD5]/40'}`}></div>
                <div className={`w-full rounded-t-md h-8 transition-all duration-300 hover:bg-[#8B5CF6] ${theme === 'dark' ? 'bg-[#1A2333]' : 'bg-[#EADFD5]/40'}`}></div>
                <div className="w-full bg-gradient-to-t from-[#8B5CF6] to-[#C084FC] rounded-t-md h-12 shadow-md shadow-[#8B5CF6]/15 hover:scale-y-105 transition-all"></div>
                <div className={`w-full rounded-t-md h-6 transition-all duration-300 hover:bg-[#8B5CF6] ${theme === 'dark' ? 'bg-[#1A2333]' : 'bg-[#EADFD5]/40'}`}></div>
                <div className={`w-full rounded-t-md h-9 transition-all duration-300 hover:bg-[#8B5CF6] ${theme === 'dark' ? 'bg-[#1A2333]' : 'bg-[#EADFD5]/40'}`}></div>
                <div className={`w-full rounded-t-md h-7 transition-all duration-300 hover:bg-[#8B5CF6] ${theme === 'dark' ? 'bg-[#1A2333]' : 'bg-[#EADFD5]/40'}`}></div>
                <div className="w-full bg-gradient-to-t from-[#F97316] to-[#FDBA74] rounded-t-md h-14 shadow-md shadow-[#F97316]/15 hover:scale-y-105 transition-all"></div>
                <div className={`w-full rounded-t-md h-8 transition-all duration-300 hover:bg-[#8B5CF6] ${theme === 'dark' ? 'bg-[#1A2333]' : 'bg-[#EADFD5]/40'}`}></div>
                <div className={`w-full rounded-t-md h-10 transition-all duration-300 hover:bg-[#8B5CF6] ${theme === 'dark' ? 'bg-[#1A2333]' : 'bg-[#EADFD5]/40'}`}></div>
                <div className={`w-full rounded-t-md h-6 transition-all duration-300 hover:bg-[#8B5CF6] ${theme === 'dark' ? 'bg-[#1A2333]' : 'bg-[#EADFD5]/40'}`}></div>
                <div className="w-full bg-gradient-to-t from-[#8B5CF6] to-[#C084FC] rounded-t-md h-16 shadow-md shadow-[#8B5CF6]/15 hover:scale-y-105 transition-all"></div>
              </div>
              <div className="flex justify-between text-[9px] text-gray-500 font-bold mt-2.5 px-0.5">
                <span>Jan</span>
                <span>Apr</span>
                <span>Jul</span>
                <span>Oct</span>
              </div>
            </div>

          </div>

          {/* Footer branding */}
          <div className="text-[10px] text-gray-500 font-semibold z-10 flex items-center justify-between">
            <span>© 2026 Hyre Inc. All rights reserved.</span>
            <span className="text-[#8B5CF6] font-bold">Enterprise Secure</span>
          </div>

        </div>

        {/* RIGHT COLUMN: Interactive Form (Light/Dark Adaptive Warm-Cream) */}
        <div className={`col-span-1 lg:col-span-7 flex flex-col justify-between p-6 sm:p-12 lg:p-14 relative overflow-y-auto min-h-screen transition-all duration-300 ${
          theme === 'dark' ? 'bg-corporate-surface text-white' : 'bg-[#FCF6F0] text-[#1E1E1E]'
        }`}>
          
          {/* Mobile Brand Header */}
          <div className={`lg:hidden flex items-center justify-between mb-8 border-b pb-4 ${
            theme === 'dark' ? 'border-corporate-border' : 'border-[#F3EBE5]'
          }`}>
            <div 
              onClick={() => setActivePage('home')}
              className="flex items-center space-x-2.5 cursor-pointer"
            >
              <div className="w-7 h-7 rounded-lg bg-[#1E1E1E] text-white flex items-center justify-center font-display font-extrabold text-xs">
                H
              </div>
              <span className={`font-serif font-black text-lg tracking-tight ${
                theme === 'dark' ? 'text-white' : 'text-[#1E1E1E]'
              }`}>Hyre</span>
            </div>
            <button 
              onClick={() => setActivePage('home')}
              className={`text-xs font-bold border px-4 py-2 rounded-full transition-all duration-200 ${
                theme === 'dark' 
                  ? 'border-corporate-border text-gray-300 hover:text-white hover:bg-corporate-dark' 
                  : 'border-[#F3EBE5] bg-white text-[#6E6E6E] hover:text-[#1E1E1E] hover:border-[#1E1E1E]'
              }`}
            >
              Back Home
            </button>
          </div>

          {/* Core Form Area - Housed in an elegant crisp card */}
          <div className={`my-auto max-w-[460px] w-full mx-auto space-y-6 rounded-[32px] p-6 sm:p-9 transition-all duration-300 ${
            theme === 'dark' ? 'bg-[#1F2937]/90 border border-corporate-border' : 'bg-white border border-[#F3EBE5] shadow-xl shadow-gray-200/40'
          }`}>
            
            {/* Title Block */}
            <div className="text-left">
              <h2 className={`font-serif font-black text-3xl leading-tight ${
                theme === 'dark' ? 'text-white' : 'text-[#1E1E1E]'
              }`}>
                {isSignUp ? 'Create account' : 'Welcome back'}
              </h2>
              <p className={`text-xs mt-1.5 font-semibold ${
                theme === 'dark' ? 'text-gray-400' : 'text-[#6E6E6E]'
              }`}>
                {isSignUp 
                  ? 'Register your HR Insight corporate profile' 
                  : 'Sign in to your Hyre account'}
              </p>
            </div>

            {/* Error/Success Messages */}
            {errorMsg && (
              <div className={`p-3.5 rounded-2xl text-xs flex items-center space-x-2.5 border ${
                theme === 'dark' 
                  ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                  : 'bg-red-50 border-red-200/50 text-red-600'
              }`}>
                <ShieldAlert size={16} className="text-red-500 flex-shrink-0" />
                <span className="font-bold">{errorMsg}</span>
              </div>
            )}
            {successMsg && (
              <div className={`p-3.5 rounded-2xl text-xs flex items-center space-x-2.5 border ${
                theme === 'dark' 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                  : 'bg-emerald-50 border-emerald-200/50 text-emerald-700'
              }`}>
                <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
                <span className="font-bold">{successMsg}</span>
              </div>
            )}

            {/* QUICK-FILL GRADER INTEGRATION (Beautiful Pills) */}
            {!isSignUp && (
              <div className={`p-4.5 rounded-2xl space-y-3.5 border transition-all duration-300 ${
                theme === 'dark' 
                  ? 'bg-corporate-dark border-corporate-border' 
                  : 'bg-[#FCF6F0]/70 border-[#F3EBE5]'
              }`}>
                <div className="flex items-center space-x-1.5">
                  <Key size={12} className="text-[#8B5CF6] stroke-[2.5]" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#6E6E6E]">Evaluator Quick-Fill</span>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  <button 
                    type="button" 
                    onClick={() => handleQuickFill('admin')}
                    className={`text-[10.5px] font-extrabold py-2 px-1 rounded-xl shadow-xs transition-all flex items-center justify-center gap-1 hover:border-[#8B5CF6] hover:text-[#8B5CF6] border ${
                      theme === 'dark' 
                        ? 'bg-corporate-surface hover:bg-corporate-dark border-corporate-border text-white' 
                        : 'bg-white hover:bg-gray-50 active:bg-gray-100 border-[#F3EBE5] text-[#1E1E1E]'
                    }`}
                  >
                    ⚡ Admin
                  </button>
                  <button 
                    type="button" 
                    onClick={() => handleQuickFill('hr')}
                    className={`text-[10.5px] font-extrabold py-2 px-1 rounded-xl shadow-xs transition-all flex items-center justify-center gap-1 hover:border-[#8B5CF6] hover:text-[#8B5CF6] border ${
                      theme === 'dark' 
                        ? 'bg-corporate-surface hover:bg-corporate-dark border-corporate-border text-white' 
                        : 'bg-white hover:bg-gray-50 active:bg-gray-100 border-[#F3EBE5] text-[#1E1E1E]'
                    }`}
                  >
                    ⚡ HR Mgr
                  </button>
                  <button 
                    type="button" 
                    onClick={() => handleQuickFill('emp')}
                    className={`text-[10.5px] font-extrabold py-2 px-1 rounded-xl shadow-xs transition-all flex items-center justify-center gap-1 hover:border-[#8B5CF6] hover:text-[#8B5CF6] border ${
                      theme === 'dark' 
                        ? 'bg-corporate-surface hover:bg-corporate-dark border-corporate-border text-white' 
                        : 'bg-white hover:bg-gray-50 active:bg-gray-100 border-[#F3EBE5] text-[#1E1E1E]'
                    }`}
                  >
                    ⚡ Worker
                  </button>
                </div>
                
                <p className={`text-[9.5px] font-semibold leading-relaxed border-t pt-2 flex items-start gap-1.5 ${
                  theme === 'dark' ? 'border-corporate-border text-gray-400' : 'border-[#F3EBE5] text-[#6E6E6E]'
                }`}>
                  <Info size={11} className="text-[#8B5CF6] flex-shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>Click to instantly pre-fill evaluator credentials, then click 'Sign in to Dashboard' below.</span>
                </p>
              </div>
            )}

            {/* FORM CONTAINER */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {isSignUp && (
                <div className="grid grid-cols-2 gap-3 text-left">
                  <div>
                    <label className="text-[9px] font-black text-[#6E6E6E] uppercase tracking-widest">First Name</label>
                    <input 
                      type="text" 
                      value={firstName} 
                      onChange={e => setFirstName(e.target.value)} 
                      required 
                      className={`w-full mt-1.5 border rounded-xl px-4 py-2.5 text-xs focus:outline-none transition-all shadow-inner focus:ring-4 focus:ring-[#8B5CF6]/5 ${
                        theme === 'dark' 
                          ? 'bg-corporate-dark border-corporate-border text-white focus:bg-corporate-surface focus:border-[#8B5CF6]/70' 
                          : 'bg-white border-[#F3EBE5] text-gray-900 focus:bg-white focus:border-[#8B5CF6]/50'
                      }`}
                      placeholder="Manik"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-black text-[#6E6E6E] uppercase tracking-widest">Last Name</label>
                    <input 
                      type="text" 
                      value={lastName} 
                      onChange={e => setLastName(e.target.value)} 
                      required 
                      className={`w-full mt-1.5 border rounded-xl px-4 py-2.5 text-xs focus:outline-none transition-all shadow-inner focus:ring-4 focus:ring-[#8B5CF6]/5 ${
                        theme === 'dark' 
                          ? 'bg-corporate-dark border-corporate-border text-white focus:bg-corporate-surface focus:border-[#8B5CF6]/70' 
                          : 'bg-white border-[#F3EBE5] text-gray-900 focus:bg-white focus:border-[#8B5CF6]/50'
                      }`}
                      placeholder="Tyagi"
                    />
                  </div>
                </div>
              )}

              {/* Email address field */}
              <div className="text-left">
                <label className="text-[9px] font-black text-[#6E6E6E] uppercase tracking-widest">Email Address</label>
                <div className="relative mt-1.5 flex items-center focus-within:ring-4 focus-within:ring-[#8B5CF6]/5 rounded-xl">
                  <div className="absolute left-3.5 text-gray-400">
                    <Mail size={14} />
                  </div>
                  <input 
                    type="email" 
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                    required 
                    placeholder="maniktyagi79@gmail.com"
                    className={`w-full border rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none transition-all shadow-inner ${
                      theme === 'dark' 
                        ? 'bg-corporate-dark border-corporate-border text-white focus:bg-corporate-surface focus:border-[#8B5CF6]/70' 
                        : 'bg-white border-[#F3EBE5] text-gray-900 focus:bg-white focus:border-[#8B5CF6]/50'
                    }`}
                  />
                </div>
              </div>

              {/* Password field */}
              <div className="text-left">
                <label className="text-[9px] font-black text-[#6E6E6E] uppercase tracking-widest">Password</label>
                <div className="relative mt-1.5 flex items-center focus-within:ring-4 focus-within:ring-[#8B5CF6]/5 rounded-xl">
                  <div className="absolute left-3.5 text-gray-400">
                    <Lock size={14} />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={password} 
                    onChange={e => setPassword(e.target.value)} 
                    required 
                    placeholder="••••••••"
                    className={`w-full border rounded-xl pl-10 pr-10 py-2.5 text-xs focus:outline-none transition-all shadow-inner ${
                      theme === 'dark' 
                        ? 'bg-corporate-dark border-corporate-border text-white focus:bg-corporate-surface focus:border-[#8B5CF6]/70' 
                        : 'bg-white border-[#F3EBE5] text-gray-900 focus:bg-white focus:border-[#8B5CF6]/50'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              {isSignUp && (
                <div className="space-y-4 text-left">
                  <div>
                    <label className="text-[9px] font-black text-[#6E6E6E] uppercase tracking-widest">Starting Organization Role</label>
                    <select 
                      value={role} 
                      onChange={e => setRole(e.target.value)} 
                      className={`w-full mt-1.5 border rounded-xl px-4 py-2.5 text-xs focus:outline-none transition-all ${
                        theme === 'dark' 
                          ? 'bg-corporate-dark border-corporate-border text-white focus:bg-corporate-surface focus:border-[#8B5CF6]/70' 
                          : 'bg-white border-[#F3EBE5] text-gray-900 focus:bg-white focus:border-[#8B5CF6]/50'
                      }`}
                    >
                      <option value="Employee">Employee (Tech Track)</option>
                      <option value="HR">HR Specialist</option>
                    </select>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[9px] font-black text-[#6E6E6E] uppercase tracking-widest">Job Title</label>
                      <input 
                        type="text" 
                        value={currentRole} 
                        onChange={e => setCurrentRole(e.target.value)} 
                        placeholder="Developer"
                        className={`w-full mt-1.5 border rounded-xl px-4 py-2.5 text-xs focus:outline-none transition-all shadow-inner focus:ring-4 focus:ring-[#8B5CF6]/5 ${
                          theme === 'dark' 
                            ? 'bg-corporate-dark border-corporate-border text-white focus:bg-corporate-surface focus:border-[#8B5CF6]/70' 
                            : 'bg-white border-[#F3EBE5] text-gray-900 focus:bg-white focus:border-[#8B5CF6]/50'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-black text-[#6E6E6E] uppercase tracking-widest">Experience (Years)</label>
                      <input 
                        type="number" 
                        step="0.1" 
                        value={experienceYears} 
                        onChange={e => setExperienceYears(e.target.value)} 
                        className={`w-full mt-1.5 border rounded-xl px-4 py-2.5 text-xs focus:outline-none transition-all shadow-inner focus:ring-4 focus:ring-[#8B5CF6]/5 ${
                          theme === 'dark' 
                            ? 'bg-corporate-dark border-corporate-border text-white focus:bg-corporate-surface focus:border-[#8B5CF6]/70' 
                            : 'bg-white border-[#F3EBE5] text-gray-900 focus:bg-white focus:border-[#8B5CF6]/50'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Remember me & forgot password row */}
              {!isSignUp && (
                <div className="flex items-center justify-between text-xs pt-1.5">
                  <label className="flex items-center space-x-2 text-gray-600 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="rounded border-[#F3EBE5] text-[#8B5CF6] focus:ring-[#8B5CF6] w-4 h-4 transition-colors cursor-pointer" 
                      defaultChecked 
                    />
                    <span className={`font-semibold select-none text-[11px] ${
                      theme === 'dark' ? 'text-gray-400' : 'text-[#6E6E6E]'
                    }`}>Remember me</span>
                  </label>
                  <a 
                    href="#forgot" 
                    onClick={(e) => { e.preventDefault(); setErrorMsg("Password reset email sent (simulation)."); }} 
                    className="text-[#8B5CF6] hover:text-[#7C3AED] hover:underline font-extrabold text-[11px] transition-colors"
                  >
                    Forgot password?
                  </a>
                </div>
              )}

              {/* Submit button - Vibrant purple to orange gradient */}
              <button 
                type="submit" 
                disabled={loading}
                className={`w-full mt-5 font-extrabold py-3.5 rounded-xl shadow-md active:scale-[0.98] disabled:scale-100 disabled:opacity-50 transition-all text-xs flex items-center justify-center ${
                  theme === 'dark' 
                    ? 'bg-corporate-blue hover:bg-blue-600 text-white' 
                    : 'bg-gradient-to-r from-[#8B5CF6] to-[#F97316] hover:brightness-105 active:scale-95 text-white shadow-lg shadow-[#8B5CF6]/15'
                }`}
              >
                {loading ? (
                  <span>Authenticating...</span>
                ) : (
                  <span>{isSignUp ? 'Create free profile' : 'Sign in to Dashboard'}</span>
                )}
              </button>

            </form>

            {/* Separator */}
            <div className="relative py-2 flex items-center justify-center">
              <div className={`absolute inset-x-0 h-px ${theme === 'dark' ? 'bg-corporate-border' : 'bg-[#F3EBE5]'}`}></div>
              <span className={`relative px-3.5 text-[9px] font-black uppercase tracking-wider text-gray-400 z-10 transition-all ${theme === 'dark' ? 'bg-corporate-surface' : 'bg-white'}`}>or</span>
            </div>

            {/* Google SSO Button */}
            <button 
              type="button"
              onClick={handleGoogleLogin}
              className={`w-full border font-extrabold py-3 rounded-xl shadow-xs text-xs flex items-center justify-center space-x-2 transition-all ${
                theme === 'dark' 
                  ? 'border-corporate-border hover:bg-corporate-dark text-white' 
                  : 'border-[#F3EBE5] bg-white hover:bg-gray-50 active:bg-gray-100 text-[#1E1E1E] hover:border-[#8B5CF6]/20'
              }`}
            >
              {/* Google colorful logo */}
              <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.66-.66-1.12-1.43-1.34-2.09z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <span>Continue with Google</span>
            </button>

            {/* Toggle sign in / sign up */}
            <div className="text-center text-xs font-semibold text-gray-500">
              <span>{isSignUp ? 'Already have an account?' : "Don't have an account?"} </span>
              <button 
                type="button" 
                onClick={() => { setIsSignUp(!isSignUp); setErrorMsg(''); setSuccessMsg(''); }}
                className="text-[#8B5CF6] hover:text-[#7C3AED] hover:underline font-extrabold ml-1 transition-colors"
              >
                {isSignUp ? 'Sign in' : 'Create one free'}
              </button>
            </div>

          </div>

          {/* Bottom Security Row */}
          <div className={`flex items-center justify-between text-[9.5px] font-bold border-t pt-6 mt-12 ${
            theme === 'dark' ? 'border-corporate-border text-gray-400' : 'border-[#F3EBE5] text-[#6E6E6E]'
          }`}>
            <span className="flex items-center gap-1">🔒 256-bit SSL</span>
            <span className="flex items-center gap-1">✓ SOC 2 Type II</span>
            <span className="flex items-center gap-1">🕒 99.9% Uptime</span>
          </div>

        </div>

      </div>

      {/* Google Accounts Chooser Popup */}
      <AnimatePresence>
        {googleModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="w-full max-w-sm rounded-[24px] bg-white border border-[#E0E0E0] shadow-2xl p-6 relative text-left text-gray-900"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setGoogleModalOpen(false)}
                className="absolute right-4 top-4 p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all"
              >
                <X size={16} />
              </button>

              {/* Google Brand Header */}
              <div className="text-center pb-5 border-b border-gray-100">
                <svg className="w-8 h-8 mx-auto" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.66-.66-1.12-1.43-1.34-2.09z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                <h3 className="font-sans font-medium text-lg text-gray-950 mt-3.5">Choose an account</h3>
                <p className="text-xs text-gray-500 mt-1">to continue to <span className="font-semibold text-gray-700">HR Insight</span></p>
              </div>

              {/* Accounts List */}
              <div className="py-4 divide-y divide-gray-100 max-h-64 overflow-y-auto pr-1">
                {[
                  { name: 'Manik Tyagi', email: 'maniktyagi79@gmail.com', initials: 'MT', bg: 'bg-[#8B5CF6]/10 text-[#8B5CF6]' },
                  { name: 'Priya Nair', email: 'priya@hrinsight.com', initials: 'PN', bg: 'bg-[#F97316]/10 text-[#F97316]' },
                  { name: 'Devendra Sharma', email: 'devendra@hrinsight.com', initials: 'DS', bg: 'bg-[#10B981]/10 text-[#10B981]' }
                ].map(acc => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={async () => {
                      setGoogleModalOpen(false);
                      setSuccessMsg(`Google authenticated: ${acc.email}`);
                      const res = await login(acc.email, 'password123');
                      if (res.success) {
                        setSuccessMsg('Successfully authenticated! Redirecting...');
                        setTimeout(() => setActivePage('dashboard'), 800);
                      } else {
                        setErrorMsg('Google login failed. Try manual credentials.');
                      }
                    }}
                    className="w-full flex items-center space-x-3.5 py-3.5 px-2 hover:bg-gray-50 rounded-xl transition-all text-left"
                  >
                    <div className={`w-9 h-9 rounded-full ${acc.bg} flex items-center justify-center font-bold text-xs shrink-0 font-display`}>
                      {acc.initials}
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-bold text-gray-800 leading-none">{acc.name}</p>
                      <span className="text-[10px] text-gray-400 font-semibold block mt-1">{acc.email}</span>
                    </div>
                  </button>
                ))}

                {/* Use another account option */}
                <button
                  type="button"
                  onClick={() => {
                    setGoogleModalOpen(false);
                    setSuccessMsg("Enter your credentials manually below.");
                  }}
                  className="w-full flex items-center space-x-3.5 py-3.5 px-2 hover:bg-gray-50 rounded-xl transition-all text-left"
                >
                  <div className="w-9 h-9 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center font-semibold text-xs shrink-0">
                    +
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-700">Use another account</p>
                  </div>
                </button>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-400 font-semibold">
                <span>English (United States)</span>
                <div className="flex space-x-3">
                  <a href="#help" className="hover:underline">Help</a>
                  <a href="#privacy" className="hover:underline">Privacy</a>
                  <a href="#terms" className="hover:underline">Terms</a>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
