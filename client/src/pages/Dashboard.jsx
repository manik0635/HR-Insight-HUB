import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Layers, Award, AlertTriangle, TrendingUp, DollarSign,
  TrendingDown, PlusCircle, CheckCircle, ArrowUpRight, GraduationCap,
  Sparkles, HelpCircle, Briefcase, Clock, MessageSquare, Mail, 
  ArrowLeft, ArrowRight, Lock, Unlock, Settings2, Activity, 
  FileText, Compass, Eye, Check, Shuffle, Search, Sparkle
} from 'lucide-react';
import { 
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, AreaChart, Area
} from 'recharts';

export default function Dashboard({ setActivePage }) {
  const { authFetch, theme, user } = useContext(AppContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Custom Local Time-bound Greeting
  const [greeting, setGreeting] = useState('Welcome');
  
  // AI Insights Carousel State
  const [activeInsightIndex, setActiveInsightIndex] = useState(0);

  // Recharts Chart View Switcher
  const [chartType, setChartType] = useState('bar'); // 'bar' | 'line'

  // Compensation Simulator State
  const [grade, setGrade] = useState('Grade 1 (Junior)');
  const [tenure, setTenure] = useState(2);
  const [competencies, setCompetencies] = useState(3); // Number of skills at Intermediate or above
  const [calculatedSalary, setCalculatedSalary] = useState(0);
  const [simulatePromo, setSimulatePromo] = useState(false);
  const [lockedScenario, setLockedScenario] = useState(null);

  // Talent Spotlight Drawer State
  const [selectedSkillCategory, setSelectedSkillCategory] = useState(null);
  const [allEmployees, setAllEmployees] = useState([]);

  // Eligible Candidate Dossier Modal State
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [promoNotes, setPromoNotes] = useState('');
  const [targetGrade, setTargetGrade] = useState('Grade 2 (Associate)');
  const [promoStage, setPromoStage] = useState('idle'); // 'idle' | 'drafting' | 'sending' | 'sent'

  // Stateful Upskilling Enrollments
  const [enrollmentStates, setEnrollmentStates] = useState({}); // courseId -> 'idle' | 'loading' | 'enrolled'

  // Client Inquiries Inbox & AI Copilot Drawer State
  const [inquiries, setInquiries] = useState([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [copilotLoading, setCopilotLoading] = useState(false);
  const [copilotDraft, setCopilotDraft] = useState('');
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [repliedInquiries, setRepliedInquiries] = useState({});

  const gradeBases = {
    'Grade 1 (Junior)': 45000,
    'Grade 2 (Associate)': 65000,
    'Grade 3 (Senior)': 90000,
    'Grade 4 (Lead)': 120000,
    'Grade 5 (Principal)': 155000
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Set greeting and fetch statistics
  useEffect(() => {
    setGreeting(getGreeting());
    const fetchStats = async () => {
      try {
        const res = await authFetch('/analytics/dashboard');
        if (res.success) {
          setData(res);
        } else {
          setError(res.message || 'Failed to retrieve analytics data');
        }
      } catch (err) {
        setError('Connection failed. Please check backend status.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Fetch all employees for Talent Spotlight lookups
  useEffect(() => {
    const fetchAllEmployees = async () => {
      try {
        const res = await authFetch('/employees');
        if (res.success) {
          setAllEmployees(res.data);
        }
      } catch (err) {
        console.error('Failed to fetch employees list:', err);
      }
    };
    fetchAllEmployees();
  }, []);

  // Fetch client inquiries if user is Admin or HR Manager
  useEffect(() => {
    const fetchInquiries = async () => {
      if (user && (user.role === 'Admin' || user.role === 'HR Manager')) {
        setLoadingInquiries(true);
        try {
          const res = await authFetch('/inquiries');
          if (res.success) {
            setInquiries(res.inquiries);
          }
        } catch (err) {
          console.error('Failed to load inquiries', err);
        } finally {
          setLoadingInquiries(false);
        }
      }
    };
    fetchInquiries();
  }, [user]);

  // Compute base salary dynamically based on public compensation formula
  useEffect(() => {
    const base = gradeBases[grade] || 45000;
    const tenureMultiplier = tenure * 0.04; // 4% bonus per year
    const competencyMultiplier = competencies * 0.05; // 5% bonus per competency
    
    // Formula: Base Salary = Grade Base * (1 + Tenure Multiplier + Competency Multiplier)
    let total = base * (1 + tenureMultiplier + competencyMultiplier);
    if (simulatePromo) {
      total *= 1.15; // 15% promotional bump
    }
    setCalculatedSalary(Math.round(total));
  }, [grade, tenure, competencies, simulatePromo]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-gray-400 bg-opacity-20 rounded w-1/4"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(n => (
            <div key={n} className="h-32 bg-gray-400 bg-opacity-20 rounded-2xl"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="h-96 bg-gray-400 bg-opacity-20 rounded-2xl lg:col-span-2"></div>
          <div className="h-96 bg-gray-400 bg-opacity-20 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center max-w-xl mx-auto mt-10 rounded-2xl border border-red-500/20 bg-red-500/5">
        <AlertTriangle className="text-red-500 mx-auto mb-3" size={40} />
        <h3 className="font-bold text-lg text-red-500">Analytics Error</h3>
        <p className="text-sm mt-2 opacity-80">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-4 py-2 bg-red-500 text-white rounded-xl text-xs font-semibold hover:bg-red-600 transition"
        >
          Retry Connection
        </button>
      </div>
    );
  }

  const stats = data.stats;
  const charts = data.charts;
  const pipelines = data.pipelines;

  // Chart styling constants using brand-harmonized palette (neon orange replaced with warm-peach #FFB27A)
  const COLORS = ['#8B5CF6', '#FFB27A', '#14B8A6', '#3B82F6', '#F43F5E'];
  const surfaceClass = theme === 'dark' 
    ? 'bg-corporate-surface border-corporate-border' 
    : 'bg-[#FFFFFF] border-[#F3EBE5]';

  // AI-powered executive insights for the banner carousel (softer orange tags in dark theme)
  const aiInsights = [
    {
      id: 'insight-1',
      title: '🎯 Retention Strategy Alert',
      message: `${stats.highAttritionCount || 2} employees are tracking high in our predictive attrition models. Consider active review.`,
      actionLabel: 'Audit Attrition Risers',
      actionLink: 'gap-analysis',
      color: 'border-l-amber-500'
    },
    {
      id: 'insight-2',
      title: '🎓 Competitive Upskilling Path',
      message: 'Verified management skill indices increased by 12% this quarter. Engineering tracks start next Monday.',
      actionLabel: 'Open Training Portal',
      actionLink: 'training',
      color: 'border-l-indigo-500'
    },
    {
      id: 'insight-3',
      title: '🌟 Talent Pipeline Screen',
      message: 'Active recruitment portals have screened new profiles mapping closely to your open competencies.',
      actionLabel: 'Screen Candidates',
      actionLink: 'recruitment',
      color: 'border-l-emerald-500'
    }
  ];

  // Custom tooltips for Recharts (Neon orange replaced with warm-peach #FFB27A)
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className={`p-4 rounded-2xl border text-xs font-bold shadow-xl backdrop-blur-md ${
          theme === 'dark' ? 'bg-[#18181B]/95 border-corporate-border text-white' : 'bg-white/95 border-[#F3EBE5] text-[#1E1E1E]'
        }`}>
          <p className="text-[10px] text-gray-400 font-extrabold tracking-wider uppercase mb-1">{label}</p>
          <p className="text-[#8B5CF6] dark:text-[#FFB27A] font-display text-base font-black">
            {payload[0].name === 'avgScore' ? `${payload[0].value} / 5.0 Rating` : `${payload[0].value} Verified Skills`}
          </p>
        </div>
      );
    }
    return null;
  };

  // Skill category spotlight filter
  const getEmployeesBySkillCategory = (category) => {
    if (!category) return [];
    const technicalSkills = ['react', 'node.js', 'mongodb', 'express.js', 'html', 'css', 'tailwind css', 'python', 'git & github', 'javascript', 'database design'];
    const softSkills = ['communication', 'leadership', 'teamwork', 'critical thinking', 'problem solving', 'adaptability'];
    const managementSkills = ['scrum & agile', 'product roadmap', 'stakeholder management', 'sprint planning', 'resource allocation', 'budgeting'];
    
    let targetList = [];
    if (category === 'Technical') targetList = technicalSkills;
    else if (category === 'Soft') targetList = softSkills;
    else if (category === 'Management') targetList = managementSkills;

    const matches = allEmployees.filter(emp => {
      if (!emp.skills) return false;
      return emp.skills.some(s => targetList.includes(s.skillName.toLowerCase()));
    });
    
    return matches.length > 0 ? matches : allEmployees.slice(0, 3);
  };

  // Simulated AI Reply generation
  const handleGenerateAiReply = (inq) => {
    setCopilotLoading(true);
    setCopiedDraft(false);
    setTimeout(() => {
      const greetingName = inq.name.split(' ')[0];
      const draft = `Subject: Re: ${inq.subject} - HR Insight Hub Operations

Dear ${greetingName},

Thank you for reaching out to HR Insight Hub regarding your message on "${inq.subject}".

We appreciate your interest in our real-time talent competency analytics, role matching modules, and custom compensation solutions. Our support desk has audited your request:
"${inq.message}"

We would love to schedule a dedicated visual workspace demonstration for your team next week. Please let us know a suitable time, or simply access our self-service developer portal using your registered credentials.

Best regards,
Innova Solutions Executive Desk
HR Insight Hub Operations`;
      setCopilotDraft(draft);
      setCopilotLoading(false);
    }, 1200);
  };

  // Simulated upskilling enrollment state
  const handleRequestEnrollment = (courseId) => {
    setEnrollmentStates(prev => ({ ...prev, [courseId]: 'loading' }));
    setTimeout(() => {
      setEnrollmentStates(prev => ({ ...prev, [courseId]: 'enrolled' }));
    }, 1500);
  };

  // Dynamic promo letter sending mock
  const handleSendPromoOffer = () => {
    setPromoStage('drafting');
    setTimeout(() => {
      setPromoStage('sending');
      setTimeout(() => {
        setPromoStage('sent');
      }, 1000);
    }, 1000);
  };

  return (
    <div className="space-y-8 pb-12 text-left relative">
      
      {/* Welcome Banner */}
      <div className={`p-8 rounded-3xl border flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative overflow-hidden transition-all duration-300 shadow-md ${
        theme === 'dark'
          ? 'bg-gradient-to-r from-[#250E46] to-[#3F1404] border-corporate-border text-white'
          : 'bg-gradient-to-r from-[#FCF6F0] to-[#FFFFFF] border-[#F3EBE5] text-[#1E1E1E] shadow-sm'
      }`}>
        <div className="absolute -right-24 -top-24 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -left-24 -bottom-24 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="space-y-3 z-10 text-left max-w-2xl">
          <h2 className="text-3xl font-serif font-black flex items-center gap-2 tracking-tight">
            {greeting}, {user ? user.firstName : 'Commander'} <Sparkles className="text-yellow-500 dark:text-yellow-300 animate-pulse shrink-0" size={24} />
          </h2>
          <p className={`text-xs font-medium leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-[#6E6E6E]'}`}>
            Real-time competency analytics, attrition hazard indicators, and career upskilling timelines powered by HR Insight AI core models.
          </p>

          {/* Banner AI Insights Carousel Widget */}
          <div className={`mt-4 p-4 rounded-2xl border backdrop-blur-sm transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-black/45 border-corporate-border/60 text-gray-200' 
              : 'bg-[#8B5CF6]/5 border-[#8B5CF6]/15 text-[#1E1E1E]'
          }`}>
            <div className="flex items-center justify-between gap-3 border-b border-opacity-10 border-gray-400 pb-2 mb-2">
              <span className="text-[9px] font-black tracking-widest uppercase flex items-center gap-1 text-[#8B5CF6] dark:text-gray-300">
                <Sparkle size={10} className="animate-spin" /> PROACTIVE COMMAND ADVICE
              </span>
              <div className="flex items-center gap-1.5 text-[#8B5CF6] dark:text-gray-200">
                <button 
                  onClick={() => setActiveInsightIndex(prev => prev === 0 ? aiInsights.length - 1 : prev - 1)}
                  className="p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/10 transition active:scale-95"
                >
                  <ArrowLeft size={12} />
                </button>
                <span className="text-[9.5px] font-mono">{activeInsightIndex + 1}/{aiInsights.length}</span>
                <button 
                  onClick={() => setActiveInsightIndex(prev => prev === aiInsights.length - 1 ? 0 : prev + 1)}
                  className="p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/10 transition active:scale-95"
                >
                  <ArrowRight size={12} />
                </button>
              </div>
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeInsightIndex}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left"
              >
                <div>
                  <h4 className="text-xs font-bold font-display text-[#1E1E1E] dark:text-white">{aiInsights[activeInsightIndex].title}</h4>
                  <p className="text-[11px] opacity-80 mt-0.5 leading-snug text-[#6E6E6E] dark:text-gray-300">{aiInsights[activeInsightIndex].message}</p>
                </div>
                <button
                  onClick={() => setActivePage(aiInsights[activeInsightIndex].actionLink)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black shrink-0 transition active:scale-95 uppercase tracking-wider flex items-center gap-1 ${
                    theme === 'dark'
                      ? 'bg-[#E58E26] text-white hover:bg-[#D97706]'
                      : 'bg-[#8B5CF6] hover:bg-[#7C3AED] text-white shadow-sm'
                  }`}
                >
                  {aiInsights[activeInsightIndex].actionLabel} <ArrowUpRight size={10} />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex flex-wrap lg:flex-col gap-3 z-10 shrink-0 self-start lg:self-center">
          <button 
            onClick={() => setActivePage('gap-analysis')}
            className={`px-5 py-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 shadow-md active:scale-95 ${
              theme === 'dark'
                ? 'bg-white hover:bg-gray-100 text-[#250E46]'
                : 'bg-[#8B5CF6] hover:bg-[#7C3AED] text-white shadow-sm'
            }`}
          >
            <Award size={14} className="stroke-[2.5]" /> Close Gaps Now
          </button>
          <button 
            onClick={() => setActivePage('recruitment')}
            className={`px-5 py-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 shadow-md active:scale-95 ${
              theme === 'dark'
                ? 'bg-[#8B5CF6] hover:bg-[#7C3AED] text-white border border-[#9F67FF]/30'
                : 'bg-[#1E1E1E] hover:bg-black text-white'
            }`}
          >
            <PlusCircle size={14} /> Screen Candidates
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Workforce Capacity */}
        <motion.div 
          whileHover={{ y: -6, scale: 1.02 }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`p-6 rounded-3xl border shadow-[0_4px_20px_rgba(0,0,0,0.01)] transition-all hover:shadow-[0_12px_30px_rgba(59,130,246,0.15)] ${surfaceClass}`}
        >
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-gray-400 font-extrabold tracking-wider uppercase">Workforce Capacity</span>
            <div className="p-2.5 bg-blue-500/10 text-blue-500 rounded-xl">
              <Users size={16} />
            </div>
          </div>
          <div className="mt-4 text-left">
            <h3 className="text-3.5xl font-display font-black text-[#1E1E1E] dark:text-white leading-none">{stats.totalEmployees}</h3>
            <div className="flex items-center gap-1 mt-2 text-emerald-500 text-[10px] font-black uppercase tracking-wider">
              <TrendingUp size={12} className="stroke-[2.5]" /> <span>+8.4% quarterly</span>
            </div>
          </div>
        </motion.div>

        {/* Active Openings */}
        <motion.div 
          whileHover={{ y: -6, scale: 1.02 }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className={`p-6 rounded-3xl border shadow-[0_4px_20px_rgba(0,0,0,0.01)] transition-all hover:shadow-[0_12px_30px_rgba(139,92,246,0.15)] ${surfaceClass}`}
        >
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-gray-400 font-extrabold tracking-wider uppercase">Active Openings</span>
            <div className="p-2.5 bg-[#8B5CF6]/10 text-[#8B5CF6] rounded-xl">
              <Briefcase size={16} />
            </div>
          </div>
          <div className="mt-4 text-left">
            <h3 className="text-3.5xl font-display font-black text-[#1E1E1E] dark:text-white leading-none">{stats.totalOpenings}</h3>
            <div className="flex items-center gap-1 mt-2 text-[#8B5CF6] text-[10px] font-black uppercase tracking-wider">
              <Layers size={11} /> <span>Cross-dept needs</span>
            </div>
          </div>
        </motion.div>

        {/* Average Readiness */}
        <motion.div 
          whileHover={{ y: -6, scale: 1.02 }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className={`p-6 rounded-3xl border shadow-[0_4px_20px_rgba(0,0,0,0.01)] transition-all hover:shadow-[0_12px_30px_rgba(16,185,129,0.15)] ${surfaceClass}`}
        >
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-gray-400 font-extrabold tracking-wider uppercase">Role Readiness Avg</span>
            <div className="p-2.5 bg-emerald-500/10 text-emerald-500 rounded-xl">
              <Award size={16} />
            </div>
          </div>
          <div className="mt-4 text-left">
            <h3 className="text-3.5xl font-display font-black text-emerald-500 leading-none">{stats.averageReadiness}%</h3>
            <div className="w-full bg-gray-400 bg-opacity-20 rounded-full h-1.5 mt-3.5 overflow-hidden">
              <div 
                className="bg-emerald-500 h-full transition-all duration-500" 
                style={{ width: `${stats.averageReadiness}%` }}
              ></div>
            </div>
          </div>
        </motion.div>

        {/* Predictive Attrition (Muted orange-bronze color used in light theme, soft warm peach in dark) */}
        <motion.div 
          whileHover={{ y: -6, scale: 1.02 }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className={`p-6 rounded-3xl border shadow-[0_4px_20px_rgba(0,0,0,0.01)] transition-all hover:shadow-[0_12px_30px_rgba(249,115,22,0.15)] ${surfaceClass}`}
        >
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-gray-400 font-extrabold tracking-wider uppercase">Attrition Alert Index</span>
            <div className="p-2.5 bg-[#E28743]/10 text-[#E28743] dark:bg-[#FFB27A]/15 dark:text-[#FFB27A] rounded-xl">
              <AlertTriangle size={16} />
            </div>
          </div>
          <div className="mt-4 text-left">
            <h3 className={`text-3.5xl font-display font-black leading-none ${stats.attritionPercentage >= 30 ? 'text-red-400' : 'text-[#E28743] dark:text-[#FFB27A]'}`}>
              {stats.attritionPercentage}%
            </h3>
            <div className="flex items-center gap-1 mt-2 text-[#E28743] dark:text-[#FFB27A] text-[10px] font-black uppercase tracking-wider">
              <TrendingDown size={12} className="stroke-[2.5]" /> <span>{stats.highAttritionCount} key risk heads</span>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Department Performance Indices */}
        <div className={`p-6 rounded-3xl border shadow-[0_8px_30px_rgba(0,0,0,0.01)] lg:col-span-2 text-left flex flex-col justify-between ${surfaceClass}`}>
          <div className="flex justify-between items-center mb-5 flex-wrap gap-3">
            <div>
              <h4 className="font-serif font-black text-sm text-[#1E1E1E] dark:text-white tracking-wider uppercase">
                Department Performance Indices
              </h4>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Historical efficiency benchmarks</span>
            </div>
            
            {/* Chart View Switcher Toggles (Muted soft peach used in dark theme) */}
            <div className={`flex rounded-xl p-1 border border-opacity-40 shrink-0 ${
              theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-[#FCF6F0]/40 border-[#F3EBE5]'
            }`}>
              <button 
                onClick={() => setChartType('bar')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition active:scale-95 ${
                  chartType === 'bar' 
                    ? (theme === 'dark' ? 'bg-[#FFB27A] text-corporate-dark' : 'bg-[#8B5CF6] text-white shadow-sm') 
                    : 'text-gray-400 hover:text-[#1E1E1E] dark:hover:text-white'
                }`}
              >
                Bar Chart
              </button>
              <button 
                onClick={() => setChartType('line')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition active:scale-95 ${
                  chartType === 'line' 
                    ? (theme === 'dark' ? 'bg-[#FFB27A] text-corporate-dark' : 'bg-[#8B5CF6] text-white shadow-sm') 
                    : 'text-gray-400 hover:text-[#1E1E1E] dark:hover:text-white'
                }`}
              >
                Line Area
              </button>
            </div>
          </div>

          <div className="h-80 w-full text-[10px] font-bold">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'bar' ? (
                <BarChart data={charts.departmentPerformance} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#27272A' : '#F3EBE5'} />
                  <XAxis dataKey="name" stroke={theme === 'dark' ? '#71717A' : '#6E6E6E'} tickLine={false} />
                  <YAxis domain={[0, 5]} stroke={theme === 'dark' ? '#71717A' : '#6E6E6E'} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="avgScore" radius={[6, 6, 0, 0]}>
                    {charts.departmentPerformance.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              ) : (
                <AreaChart data={charts.departmentPerformance} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#27272A' : '#F3EBE5'} />
                  <XAxis dataKey="name" stroke={theme === 'dark' ? '#71717A' : '#6E6E6E'} tickLine={false} />
                  <YAxis domain={[0, 5]} stroke={theme === 'dark' ? '#71717A' : '#6E6E6E'} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="avgScore" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#areaGradient)" />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Category Distribution */}
        <div className={`p-6 rounded-3xl border shadow-[0_8px_30px_rgba(0,0,0,0.01)] flex flex-col justify-between text-left ${surfaceClass}`}>
          <div>
            <h4 className="font-serif font-black text-sm text-[#1E1E1E] dark:text-white tracking-wider uppercase mb-1">Competency Classification</h4>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Distribution of verified skills</span>
          </div>

          <div className="h-52 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={charts.skillDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  onClick={(event) => {
                    if (event && event.name) {
                      setSelectedSkillCategory(event.name);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {charts.skillDistribution.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS[index % COLORS.length]} 
                      className="transition-all duration-300 hover:opacity-80"
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            
            <div className="absolute text-center select-none pointer-events-none">
              <span className="text-[8.5px] text-gray-400 font-black block leading-none tracking-widest uppercase">Verified Records</span>
              <span className="text-3xl font-serif font-black text-[#1E1E1E] dark:text-white mt-1 block">
                {charts.skillDistribution.reduce((acc, curr) => acc + curr.value, 0)}
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            {charts.skillDistribution.map((entry, index) => (
              <button 
                key={entry.name} 
                onClick={() => setSelectedSkillCategory(entry.name)}
                className={`p-2.5 rounded-2xl border transition-all active:scale-95 text-left flex flex-col justify-between ${
                  selectedSkillCategory === entry.name
                    ? 'border-[#8B5CF6] dark:border-[#FFB27A] bg-[#8B5CF6]/5 dark:bg-[#FFB27A]/10 ring-1 ring-[#8B5CF6] dark:ring-[#FFB27A]'
                    : theme === 'dark' ? 'bg-corporate-dark/30 border-corporate-border/50 hover:bg-gray-800' : 'bg-[#FCF6F0]/20 border-[#F3EBE5]/50 hover:bg-[#FCF6F0]/40'
                }`}
              >
                <div className="flex items-center gap-1.5 truncate">
                  <span className="w-2.5 h-2.5 rounded-full inline-block shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                  <span className="text-[10px] font-black text-[#1E1E1E] dark:text-gray-300 truncate">{entry.name}</span>
                </div>
                <span className="text-[9.5px] font-bold text-gray-400 mt-1 block">{entry.value} skills</span>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Talent Spotlight Drawer (Conditionally opens under graphs) */}
      {selectedSkillCategory && (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-6 rounded-3xl border shadow-xl text-left ${
            theme === 'dark' ? 'bg-[#18181B] border-corporate-border' : 'bg-[#FCF6F0]/40 border-[#F3EBE5]'
          }`}
        >
          <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="text-yellow-400 shrink-0" size={16} />
              <h5 className="text-xs font-black uppercase tracking-wider text-[#8B5CF6] dark:text-[#FFB27A]">
                Talent Spotlight: Verified {selectedSkillCategory} Experts
              </h5>
            </div>
            <button 
              onClick={() => setSelectedSkillCategory(null)}
              className="text-[10px] text-gray-400 font-extrabold hover:underline uppercase tracking-wider shrink-0"
            >
              × Close Spotlight Drawer
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {getEmployeesBySkillCategory(selectedSkillCategory).map((emp, index) => {
              const nameText = emp.firstName ? `${emp.firstName} ${emp.lastName}` : emp.name;
              const initial = emp.firstName ? `${emp.firstName[0]}${emp.lastName[0]}` : emp.name ? emp.name.split(' ').map(n => n[0]).join('') : 'EM';
              return (
                <div 
                  key={emp._id || emp.id || index}
                  className={`p-3.5 rounded-2xl border flex items-center gap-3.5 transition-transform hover:scale-[1.01] ${
                    theme === 'dark' ? 'bg-corporate-surface border-corporate-border/60 text-white' : 'bg-white border-[#F3EBE5] text-[#1E1E1E]'
                  }`}
                >
                  <div className="w-9 h-9 rounded-full bg-[#8B5CF6]/10 dark:bg-[#FFB27A]/10 text-[#8B5CF6] dark:text-[#FFB27A] flex items-center justify-center font-bold text-xs shrink-0 font-display">
                    {initial}
                  </div>
                  <div className="truncate">
                    <h6 className="text-xs font-black truncate">{nameText}</h6>
                    <span className="text-[10px] text-gray-400 block truncate mt-0.5">{emp.currentRole || emp.role || 'Executive Specialist'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Calculator & Promotion Roster */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Bespoke Compensation Simulator */}
        <div className={`p-6 rounded-3xl border shadow-[0_8px_30px_rgba(0,0,0,0.01)] lg:col-span-2 flex flex-col justify-between text-left ${surfaceClass}`}>
          <div>
            <div className="flex justify-between items-start flex-wrap gap-3">
              <div>
                <h4 className="font-serif font-black text-sm text-[#1E1E1E] dark:text-white tracking-wider uppercase">Open Compensation Calculator</h4>
                <p className="text-xs text-gray-400 mt-1">Innova Solutions dynamic, merit-based compensation structure formula.</p>
              </div>
              <span className="bg-[#8B5CF6]/10 text-[#8B5CF6] dark:text-[#FFB27A] dark:bg-[#FFB27A]/15 text-[9.5px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full flex items-center gap-1 shrink-0">
                <DollarSign size={11} /> Policy Transparency
              </span>
            </div>

            {/* Custom styled parameters inputs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              
              {/* Job Grade */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Job Grade Base</label>
                <select 
                  value={grade} 
                  onChange={e => setGrade(e.target.value)}
                  className={`w-full px-3.5 py-3 rounded-xl border text-xs font-semibold focus:outline-none focus:border-[#8B5CF6] cursor-pointer ${
                    theme === 'dark' ? 'bg-corporate-dark border-corporate-border text-white' : 'bg-[#FCF6F0]/40 border-[#F3EBE5]'
                  }`}
                >
                  {Object.keys(gradeBases).map(g => (
                    <option key={g} value={g}>{g} - ${gradeBases[g].toLocaleString()}</option>
                  ))}
                </select>
              </div>

              {/* Tenure Range Custom Input */}
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  <label>Tenure (Years)</label>
                  <span className="font-black text-[#8B5CF6] dark:text-[#FFB27A]">{tenure} yrs (+{tenure * 4}%)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <button 
                    onClick={() => setTenure(prev => Math.max(0, prev - 1))}
                    className={`w-8 h-8 flex items-center justify-center rounded-xl border text-xs font-black transition active:scale-90 ${
                      theme === 'dark' ? 'bg-corporate-dark border-corporate-border hover:bg-gray-800' : 'bg-white border-[#F3EBE5] hover:bg-gray-50'
                    }`}
                  >
                    -
                  </button>
                  <input 
                    type="range" 
                    min="0" 
                    max="15" 
                    value={tenure} 
                    onChange={e => setTenure(Number(e.target.value))}
                    className="w-full h-1.5 bg-gray-400 bg-opacity-20 rounded-lg appearance-none cursor-pointer accent-[#8B5CF6] dark:accent-[#FFB27A] focus:outline-none"
                  />
                  <button 
                    onClick={() => setTenure(prev => Math.min(15, prev + 1))}
                    className={`w-8 h-8 flex items-center justify-center rounded-xl border text-xs font-black transition active:scale-90 ${
                      theme === 'dark' ? 'bg-corporate-dark border-corporate-border hover:bg-gray-800' : 'bg-white border-[#F3EBE5] hover:bg-gray-50'
                    }`}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Verified Competencies Custom Input */}
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  <label>Verified Skills</label>
                  <span className="font-black text-emerald-500">{competencies} skills (+{competencies * 5}%)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <button 
                    onClick={() => setCompetencies(prev => Math.max(0, prev - 1))}
                    className={`w-8 h-8 flex items-center justify-center rounded-xl border text-xs font-black transition active:scale-90 ${
                      theme === 'dark' ? 'bg-corporate-dark border-corporate-border hover:bg-gray-800' : 'bg-white border-[#F3EBE5] hover:bg-gray-50'
                    }`}
                  >
                    -
                  </button>
                  <input 
                    type="range" 
                    min="0" 
                    max="8" 
                    value={competencies} 
                    onChange={e => setCompetencies(Number(e.target.value))}
                    className="w-full h-1.5 bg-gray-400 bg-opacity-20 rounded-lg appearance-none cursor-pointer accent-emerald-500 focus:outline-none"
                  />
                  <button 
                    onClick={() => setCompetencies(prev => Math.min(8, prev + 1))}
                    className={`w-8 h-8 flex items-center justify-center rounded-xl border text-xs font-black transition active:scale-95 ${
                      theme === 'dark' ? 'bg-corporate-dark border-corporate-border hover:bg-gray-800' : 'bg-white border-[#F3EBE5] hover:bg-gray-50'
                    }`}
                  >
                    +
                  </button>
                </div>
              </div>

            </div>

            {/* Simulated promotion checkbox */}
            <div className="flex items-center justify-between mt-5 p-3.5 rounded-2xl border border-dashed border-[#8B5CF6]/30 dark:border-[#FFB27A]/30 bg-[#8B5CF6]/5 dark:bg-[#FFB27A]/10">
              <div className="flex items-center gap-2.5">
                <Sparkles className="text-yellow-400 animate-pulse shrink-0" size={16} />
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider block text-[#1E1E1E] dark:text-white">Simulate Promotion Grade Impact</span>
                  <span className="text-[9px] text-gray-400 block mt-0.5">Applies standard +15% operational salary premium</span>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={simulatePromo} 
                  onChange={e => setSimulatePromo(e.target.checked)}
                  className="sr-only peer" 
                />
                <div className="w-9 h-5 bg-gray-300 dark:bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-[#8B5CF6] dark:peer-checked:bg-[#FFB27A]"></div>
              </label>
            </div>

            {/* Dynamic visual math breakdown */}
            <div className={`mt-5 p-4 rounded-2xl text-[11px] font-semibold space-y-1.5 border border-opacity-10 border-gray-400 ${
              theme === 'dark' ? 'bg-corporate-dark/45 text-gray-300' : 'bg-[#FCF6F0]/25 text-[#6E6E6E]'
            }`}>
              <div className="flex justify-between font-mono">
                <span>Grade Base:</span>
                <span>${(gradeBases[grade] || 45000).toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Tenure Multiplier:</span>
                <span>× (1 + {tenure} × 0.04) = × {(1 + tenure * 0.04).toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Competency Index:</span>
                <span>× (1 + {competencies} × 0.05) = × {(1 + competencies * 0.05).toFixed(2)}</span>
              </div>
              {simulatePromo && (
                <div className="flex justify-between font-mono text-[#8B5CF6] dark:text-[#FFB27A]">
                  <span>Promotion Factor:</span>
                  <span>× 1.15 (+15%)</span>
                </div>
              )}
            </div>
          </div>

          {/* Calculator Output with Scenario lock comparison */}
          <div className="mt-6 pt-5 border-t border-opacity-10 border-gray-400 flex flex-col sm:flex-row sm:items-center justify-between gap-5 select-none">
            <div className="space-y-1">
              <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">Estimated Annual Package</span>
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <span className="text-3.5xl font-serif font-black text-[#8B5CF6] dark:text-[#FFB27A]">${calculatedSalary.toLocaleString()}</span>
                {lockedScenario && (
                  <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wider">
                    {calculatedSalary - lockedScenario.calculatedSalary > 0 ? (
                      <span className="text-emerald-500 flex items-center gap-0.5 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                        <TrendingUp size={10} /> +${(calculatedSalary - lockedScenario.calculatedSalary).toLocaleString()} diff
                      </span>
                    ) : calculatedSalary - lockedScenario.calculatedSalary < 0 ? (
                      <span className="text-rose-500 flex items-center gap-0.5 bg-rose-500/10 px-2 py-0.5 rounded-md">
                        <TrendingDown size={10} /> -${Math.abs(calculatedSalary - lockedScenario.calculatedSalary).toLocaleString()} diff
                      </span>
                    ) : (
                      <span className="text-gray-400 bg-gray-500/10 px-2 py-0.5 rounded-md">No Change</span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Lock Action Controls */}
            <div className="flex items-center gap-3 shrink-0">
              {lockedScenario ? (
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-xl text-xs font-bold border text-left flex flex-col justify-center ${
                    theme === 'dark' ? 'bg-corporate-dark border-corporate-border text-gray-400' : 'bg-white border-[#F3EBE5] text-gray-500'
                  }`}>
                    <span className="text-[8px] font-extrabold uppercase tracking-wider block">LOCKED BASELINE</span>
                    <span className="font-mono text-[10px] text-[#1E1E1E] dark:text-white font-black">${lockedScenario.calculatedSalary.toLocaleString()}</span>
                  </div>
                  <button 
                    onClick={() => setLockedScenario(null)}
                    className="p-2.5 rounded-xl border border-rose-500/20 text-rose-500 hover:bg-rose-500/5 transition active:scale-95"
                    title="Unlock Scenario"
                  >
                    <Unlock size={14} />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setLockedScenario({ grade, tenure, competencies, calculatedSalary })}
                  className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 border hover:brightness-95 active:scale-95 ${
                    theme === 'dark' ? 'border-corporate-border text-white hover:bg-gray-800' : 'border-[#F3EBE5] text-[#1E1E1E] hover:bg-gray-50'
                  }`}
                >
                  <Lock size={12} /> Lock Scenario
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Promotion Readiness Pipeline */}
        <div className={`p-6 rounded-3xl border shadow-[0_8px_30px_rgba(0,0,0,0.01)] flex flex-col justify-between text-left ${surfaceClass}`}>
          <div>
            <h4 className="font-serif font-black text-sm text-[#1E1E1E] dark:text-white tracking-wider uppercase mb-1">Promotion Readiness</h4>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Eligible candidates (Perf ≥ 4.0 & Gap ≥ 80%)</span>

            <div className="space-y-3.5 mt-5 max-h-64 overflow-y-auto pr-1">
              {pipelines.promotionReady.length > 0 ? (
                pipelines.promotionReady.map((emp, index) => {
                  const initials = emp.name.split(' ').map(n => n[0]).join('');
                  return (
                    <button 
                      key={emp.id || index}
                      onClick={() => {
                        setSelectedCandidate(emp);
                        setTargetGrade('Grade 2 (Associate)');
                        setPromoNotes('');
                        setPromoStage('idle');
                      }}
                      className={`w-full p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition hover:translate-x-1 ${
                        theme === 'dark' ? 'bg-corporate-dark border-corporate-border/60 hover:bg-gray-800' : 'bg-[#FCF6F0]/20 border-[#F3EBE5] hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <div className="w-8 h-8 rounded-full bg-[#8B5CF6]/10 dark:bg-[#FFB27A]/15 text-[#8B5CF6] dark:text-[#FFB27A] flex items-center justify-center font-bold text-[10px]">
                          {initials}
                        </div>
                        <div className="truncate">
                          <h5 className="font-bold text-xs truncate text-[#1E1E1E] dark:text-white">{emp.name}</h5>
                          <span className="text-[9.5px] text-gray-400 block mt-0.5 truncate">{emp.role}</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md">
                          {emp.readiness}% Ready
                        </span>
                        <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block mt-1.5">Perf: {emp.score}/5.0</span>
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="text-center py-12 text-xs text-gray-400">
                  No active employees currently meet standard promotion thresholds.
                </div>
              )}
            </div>
          </div>

          <button 
            onClick={() => setActivePage('employees')}
            className={`w-full mt-4 text-center py-3 rounded-xl text-xs font-black border hover:brightness-95 active:scale-95 transition-all ${
              theme === 'dark' ? 'border-corporate-border hover:bg-gray-800 text-white' : 'border-[#F3EBE5] hover:bg-gray-50 text-[#1E1E1E]'
            }`}
          >
            Review Employee Profiles
          </button>
        </div>

      </div>

      {/* L&D Dashboard Track */}
      <div className={`p-6 rounded-3xl border shadow-[0_8px_30px_rgba(0,0,0,0.01)] text-left ${surfaceClass}`}>
        <div className="flex justify-between items-center mb-5 flex-wrap gap-2">
          <div>
            <h4 className="font-serif font-black text-sm text-[#1E1E1E] dark:text-white tracking-wider uppercase">Dynamic Upskilling tracks</h4>
            <p className="text-xs text-gray-400 mt-0.5">Upcoming corporate training paths for workforce career elevation.</p>
          </div>
          <button 
            onClick={() => setActivePage('training')}
            className="text-xs font-black text-[#8B5CF6] dark:text-[#FFB27A] hover:underline flex items-center gap-1"
          >
            Go to L&D Portal <ArrowUpRight size={14} className="stroke-[2.5]" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pipelines.upcomingTrainings.map(training => {
            const courseState = enrollmentStates[training.id] || 'idle';
            return (
              <div 
                key={training.id}
                className={`p-4.5 rounded-2xl border flex flex-col justify-between transition-transform hover:scale-[1.01] ${
                  theme === 'dark' ? 'bg-corporate-dark border-corporate-border/60' : 'bg-[#FCF6F0]/20 border-[#F3EBE5]'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start gap-2 text-left">
                    <h5 className="font-black text-xs text-[#8B5CF6] dark:text-[#FFB27A] leading-snug line-clamp-1">{training.title}</h5>
                    <GraduationCap className="text-gray-400 shrink-0" size={16} />
                  </div>
                  <p className="text-[10px] font-bold text-gray-450 uppercase tracking-wider mt-2">Duration: {training.duration} hours</p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-opacity-5 border-gray-400 flex flex-col gap-2.5">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-gray-450 font-black uppercase">ACTIVE WORKERS</span>
                    <span className="font-black bg-[#8B5CF6]/10 text-[#8B5CF6] dark:text-[#FFB27A] dark:bg-[#FFB27A]/15 px-2.5 py-0.5 rounded-full">
                      {training.assignedCount + (courseState === 'enrolled' ? 1 : 0)} Enrolled
                    </span>
                  </div>

                  {/* Interactive enrollment action */}
                  {courseState === 'enrolled' ? (
                    <div className="w-full py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-black uppercase rounded-lg flex items-center justify-center gap-1">
                      <CheckCircle size={12} /> Registered & Active
                    </div>
                  ) : courseState === 'loading' ? (
                    <button 
                      disabled
                      className="w-full py-2 bg-gray-500/10 text-gray-450 text-[10px] font-black uppercase rounded-lg cursor-not-allowed flex items-center justify-center gap-1.5"
                    >
                      <svg className="animate-spin h-3 w-3 text-gray-450" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Verifying Seat...
                    </button>
                  ) : (
                    <button 
                      onClick={() => handleRequestEnrollment(training.id)}
                      className={`w-full py-2 rounded-lg text-[10px] font-black uppercase tracking-wider text-center transition active:scale-95 border ${
                        theme === 'dark'
                          ? 'border-corporate-border hover:bg-gray-800 text-white'
                          : 'border-[#F3EBE5] hover:bg-gray-50 text-[#1E1E1E]'
                      }`}
                    >
                      Request Seat Registration
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Client Inquiries Inbox (Visible only to Admin & HR Manager) */}
      {user && (user.role === 'Admin' || user.role === 'HR Manager') && (
        <div className={`p-6 rounded-3xl border shadow-[0_8px_30px_rgba(0,0,0,0.01)] text-left ${surfaceClass}`}>
          <div className="flex justify-between items-center mb-5 flex-wrap gap-3">
            <div>
              <h4 className="font-serif font-black text-sm text-[#1E1E1E] dark:text-white tracking-wider uppercase flex items-center gap-2">
                📥 Client Inquiries Inbox
                <span className="bg-[#8B5CF6]/10 text-[#8B5CF6] dark:text-[#FFB27A] dark:bg-[#FFB27A]/15 text-[9.5px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {inquiries.length} Messages
                </span>
              </h4>
              <p className="text-xs text-gray-400 mt-0.5">Corporate demos and pricing inquiries submitted via the Contact Page.</p>
            </div>
            <button 
              onClick={async () => {
                setLoadingInquiries(true);
                try {
                  const res = await authFetch('/inquiries');
                  if (res.success) setInquiries(res.inquiries);
                } catch (e) {}
                setLoadingInquiries(false);
              }}
              className="text-xs font-black text-[#8B5CF6] dark:text-[#FFB27A] hover:underline shrink-0"
            >
              Refresh Inbox
            </button>
          </div>

          {loadingInquiries ? (
            <div className="text-center py-12 text-xs text-gray-400">Loading inquiries...</div>
          ) : inquiries.length > 0 ? (
            /* Split layout pane */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              
              {/* Inbox list pane */}
              <div className="lg:col-span-1 space-y-3 max-h-[480px] overflow-y-auto pr-1">
                {inquiries.map((inq) => {
                  const isSelected = selectedInquiry && selectedInquiry._id === inq._id;
                  const isReplied = repliedInquiries[inq._id];
                  return (
                    <button
                      key={inq._id}
                      onClick={() => {
                        setSelectedInquiry(inq);
                        setCopilotDraft('');
                        setCopiedDraft(false);
                        setCopilotLoading(false);
                      }}
                      className={`w-full p-4 rounded-2xl border text-left transition-all active:scale-[0.98] ${
                        isSelected
                          ? 'border-[#8B5CF6] dark:border-[#FFB27A] bg-[#8B5CF6]/5 dark:bg-[#FFB27A]/10 ring-1 ring-[#8B5CF6] dark:ring-[#FFB27A]'
                          : theme === 'dark' ? 'bg-corporate-dark border-corporate-border hover:bg-gray-800' : 'bg-[#FCF6F0]/15 border-[#F3EBE5] hover:bg-[#FCF6F0]/30'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <h5 className="font-bold text-xs truncate text-[#1E1E1E] dark:text-white">{inq.name}</h5>
                        {isReplied ? (
                          <span className="bg-emerald-500/10 text-emerald-500 text-[8px] font-black uppercase px-2 py-0.5 rounded shrink-0">
                            Replied
                          </span>
                        ) : (
                          <span className="bg-amber-500/10 text-amber-500 text-[8px] font-black uppercase px-2 py-0.5 rounded shrink-0">
                            New
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-gray-400 block truncate mt-1">{inq.subject}</span>
                      <p className="text-[9.5px] text-gray-400 mt-2 line-clamp-2 truncate">{inq.message}</p>
                    </button>
                  );
                })}
              </div>

              {/* Inquiry detail pane */}
              <div className="lg:col-span-2">
                {selectedInquiry ? (
                  <div className={`p-6 rounded-2xl border text-left space-y-5 ${
                    theme === 'dark' ? 'bg-corporate-dark/45 border-corporate-border' : 'bg-white border-[#F3EBE5]'
                  }`}>
                    <div className="flex justify-between items-start flex-wrap gap-3 pb-3.5 border-b border-opacity-10 border-gray-400">
                      <div>
                        <h5 className="font-serif font-black text-sm text-[#1E1E1E] dark:text-white">{selectedInquiry.name}</h5>
                        <span className="text-[10.5px] text-gray-400 block font-mono">{selectedInquiry.email}</span>
                      </div>
                      <div className="text-right">
                        <span className="bg-[#8B5CF6]/10 text-[#8B5CF6] dark:text-[#FFB27A] dark:bg-[#FFB27A]/15 text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-[#8B5CF6]/20">
                          Subject: {selectedInquiry.subject}
                        </span>
                        <span className="text-[9px] text-gray-400 block mt-1.5 font-mono">{new Date(selectedInquiry.createdAt).toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">CLIENT INQUIRY BODY</span>
                      <p className={`text-[11px] font-semibold leading-relaxed italic p-4 rounded-2xl border select-text ${
                        theme === 'dark' 
                          ? 'bg-black/25 border-corporate-border text-gray-300' 
                          : 'bg-white/60 border-[#F3EBE5] text-[#6E6E6E]'
                      }`}>
                        "{selectedInquiry.message}"
                      </p>
                    </div>

                    {/* AI Copilot Reply Deck */}
                    <div className={`p-4.5 rounded-2xl border ${
                      theme === 'dark' ? 'bg-black/20 border-corporate-border/60' : 'bg-[#FCF6F0]/25 border-[#F3EBE5]'
                    }`}>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[9.5px] font-black text-[#8B5CF6] dark:text-[#FFB27A] uppercase tracking-wider flex items-center gap-1">
                          <Sparkles size={11} className="animate-pulse" /> AI RESPONSE COPILOT
                        </span>
                        {copilotDraft && (
                          <button 
                            onClick={() => {
                              navigator.clipboard.writeText(copilotDraft);
                              setCopiedDraft(true);
                              setTimeout(() => setCopiedDraft(false), 2000);
                            }}
                            className="text-[9.5px] font-black text-[#8B5CF6] dark:text-[#FFB27A] hover:underline uppercase"
                          >
                            {copiedDraft ? '✓ Copied Draft!' : 'Copy Draft'}
                          </button>
                        )}
                      </div>

                      {copilotLoading ? (
                        <div className="py-8 text-center text-xs text-gray-400 flex flex-col items-center justify-center gap-2">
                          <svg className="animate-spin h-5 w-5 text-[#8B5CF6] dark:text-[#FFB27A]" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Drafting professional response criteria...
                        </div>
                      ) : copilotDraft ? (
                        <textarea
                          value={copilotDraft}
                          onChange={(e) => setCopilotDraft(e.target.value)}
                          rows={6}
                          className={`w-full p-3.5 rounded-xl border text-xs font-semibold focus:outline-none focus:border-[#8B5CF6] select-text font-mono leading-relaxed ${
                            theme === 'dark' ? 'bg-corporate-dark border-corporate-border text-white' : 'bg-white border-[#F3EBE5] text-[#1E1E1E]'
                          }`}
                        />
                      ) : (
                        <button
                          onClick={() => handleGenerateAiReply(selectedInquiry)}
                          className="w-full py-3 bg-[#8B5CF6] hover:bg-[#7C3AED] dark:bg-[#E58E26] dark:hover:bg-[#D97706] text-white text-xs font-black rounded-xl transition active:scale-[0.98] uppercase tracking-wider flex items-center justify-center gap-1.5"
                        >
                          ⚡ Generate AI Response Draft
                        </button>
                      )}
                    </div>

                    {/* Action Panel */}
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-[9.5px] font-mono text-gray-400">ID: {selectedInquiry._id}</span>
                      
                      {!repliedInquiries[selectedInquiry._id] && (
                        <button
                          onClick={() => setRepliedInquiries(prev => ({ ...prev, [selectedInquiry._id]: true }))}
                          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black rounded-xl transition active:scale-95 flex items-center gap-1.5"
                        >
                          <Check size={12} className="stroke-[3]" /> Mark Resolved
                        </button>
                      )}
                    </div>

                  </div>
                ) : (
                  <div className="h-full min-h-[300px] border-2 border-dashed border-opacity-15 border-gray-400 rounded-2xl flex flex-col items-center justify-center text-center p-6 text-gray-450">
                    <Mail size={32} className="opacity-40 mb-2" />
                    <p className="text-xs font-bold">Select a message from the Inbox to read client particulars and generate email draft replies.</p>
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div className="text-center py-10 text-xs text-gray-400 border-2 border-dashed border-opacity-10 border-gray-400 rounded-2xl">
              No inquiries found. Messages submitted via the guest Contact form will populate here.
            </div>
          )}
        </div>
      )}

      {/* Promotion Candidate Detailed Dossier Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`relative w-full max-w-xl overflow-hidden rounded-3xl border shadow-2xl p-6.5 text-left ${
              theme === 'dark' ? 'bg-[#1F2937] border-corporate-border text-white' : 'bg-white border-[#F3EBE5] text-[#1E1E1E]'
            }`}
          >
            {/* Header info */}
            <div className="flex justify-between items-start gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#8B5CF6]/15 dark:bg-[#FFB27A]/15 text-[#8B5CF6] dark:text-[#FFB27A] flex items-center justify-center font-bold text-base shrink-0 font-display">
                  {selectedCandidate.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-serif font-black text-base leading-tight">{selectedCandidate.name}</h4>
                  <span className="text-xs text-gray-400 block mt-0.5">{selectedCandidate.role}</span>
                </div>
              </div>
              
              <button 
                onClick={() => setSelectedCandidate(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-white font-bold text-lg p-1"
              >
                ×
              </button>
            </div>

            {promoStage === 'sent' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-4"
              >
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle size={36} />
                </div>
                <div className="space-y-1">
                  <h5 className="font-serif font-black text-base text-emerald-500">Promotion Offer Dispatched!</h5>
                  <p className="text-[11px] text-gray-405 leading-relaxed max-w-xs mx-auto">
                    Official promotional letter mapping key compensation parameters has been sent to {selectedCandidate.name}.
                  </p>
                </div>
                <button 
                  onClick={() => setSelectedCandidate(null)}
                  className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black rounded-xl transition active:scale-95"
                >
                  Close Dossier
                </button>
              </motion.div>
            ) : (
              <div className="mt-5 space-y-5">
                
                {/* Visual score rings */}
                <div className="grid grid-cols-2 gap-4">
                  <div className={`p-3 rounded-xl border text-center ${
                    theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-[#FCF6F0]/20 border-[#F3EBE5]'
                  }`}>
                    <span className="text-[8.5px] text-gray-400 font-extrabold uppercase tracking-wider block">Performance Rating</span>
                    <span className="text-2xl font-serif font-black text-[#8B5CF6] dark:text-[#FFB27A] mt-1.5 block">
                      {selectedCandidate.score} / 5.0
                    </span>
                  </div>
                  <div className={`p-3 rounded-xl border text-center ${
                    theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-[#FCF6F0]/20 border-[#F3EBE5]'
                  }`}>
                    <span className="text-[8.5px] text-gray-400 font-extrabold uppercase tracking-wider block">Role Readiness</span>
                    <span className="text-2xl font-serif font-black text-emerald-500 mt-1.5 block">
                      {selectedCandidate.readiness}% Ready
                    </span>
                  </div>
                </div>

                {/* Candidate Assessment Summary */}
                <div className="space-y-1.5">
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">AI Promotion Assessment Recommendation</span>
                  <p className={`text-[11px] font-semibold leading-relaxed p-4 rounded-xl border select-text ${
                    theme === 'dark' ? 'bg-black/20 border-corporate-border text-gray-300' : 'bg-[#FCF6F0]/10 border-[#F3EBE5] text-[#6E6E6E]'
                  }`}>
                    Candidate {selectedCandidate.name} has demonstrated comprehensive proficiency, maintaining verified competency index scores of {selectedCandidate.readiness}% and high Performance. The promotion path is recommended.
                  </p>
                </div>

                {/* Form parameters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Target Job Grade</label>
                    <select 
                      value={targetGrade} 
                      onChange={e => setTargetGrade(e.target.value)}
                      className={`w-full px-3 py-2.5 rounded-lg border text-xs font-semibold focus:outline-none cursor-pointer ${
                        theme === 'dark' ? 'bg-corporate-dark border-corporate-border text-white' : 'bg-white border-[#F3EBE5] text-[#1E1E1E]'
                      }`}
                    >
                      {Object.keys(gradeBases).slice(1).map(g => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Est. Pro-rated Salary</label>
                    <div className={`w-full px-3 py-2.5 rounded-lg border text-xs font-black bg-gray-500/5 ${
                      theme === 'dark' ? 'border-corporate-border text-white' : 'border-[#F3EBE5] text-[#1E1E1E]'
                    }`}>
                      ${(gradeBases[targetGrade] * 1.1).toLocaleString()} / year
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Promotion Notes / Justification</label>
                  <input 
                    type="text" 
                    value={promoNotes}
                    onChange={e => setPromoNotes(e.target.value)}
                    placeholder="Enter outstanding leadership or competency achievements..."
                    className={`w-full px-3 py-2.5 rounded-lg border text-xs font-semibold focus:outline-none focus:border-[#8B5CF6] ${
                      theme === 'dark' ? 'bg-corporate-dark border-corporate-border text-white' : 'bg-white border-[#F3EBE5] text-[#1E1E1E]'
                    }`}
                  />
                </div>

                {/* Submit actions */}
                <div className="pt-2">
                  {promoStage === 'idle' ? (
                    <button
                      onClick={handleSendPromoOffer}
                      className="w-full py-3 bg-[#8B5CF6] hover:bg-[#7C3AED] dark:bg-[#E58E26] dark:hover:bg-[#D97706] text-white text-xs font-black rounded-xl transition active:scale-[0.98] uppercase tracking-wider flex items-center justify-center gap-1.5"
                    >
                      ⚡ Disseminate Official Promotion Offer
                    </button>
                  ) : (
                    <button 
                      disabled
                      className="w-full py-3 bg-gray-500/10 text-gray-450 text-xs font-black rounded-xl flex items-center justify-center gap-1.5 cursor-not-allowed"
                    >
                      <svg className="animate-spin h-4.5 w-4.5 text-gray-400" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      {promoStage === 'drafting' ? 'Drafting promotion credentials...' : 'Sending encrypted offer details...'}
                    </button>
                  )}
                </div>

              </div>
            )}

          </motion.div>
        </div>
      )}

    </div>
  );
}
