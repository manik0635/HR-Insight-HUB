import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Award, Briefcase, Plus, Users, Sliders, PlayCircle, BarChart2,
  TrendingUp, Star, Trash2, X, PlusCircle, CheckCircle, Sparkles
} from 'lucide-react';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell
} from 'recharts';

export default function RoleAnalysis() {
  const { authFetch, user: currentUser, theme } = useContext(AppContext);
  const [roles, setRoles] = useState([]);
  const [loadingRoles, setLoadingRoles] = useState(true);
  const [selectedRole, setSelectedRole] = useState(null);
  
  // Matches & rankings
  const [candidates, setCandidates] = useState([]);
  const [loadingMatches, setLoadingMatches] = useState(false);
  const [error, setError] = useState('');

  // Interactive weight adjusters (percentages)
  const [skillWeight, setSkillWeight] = useState(60);
  const [experienceWeight, setExperienceWeight] = useState(25);
  const [performanceWeight, setPerformanceWeight] = useState(15);
  
  // Custom adjusted candidates calculated on-the-fly
  const [adjustedCandidates, setAdjustedCandidates] = useState([]);
  const [copiedRoster, setCopiedRoster] = useState(false);

  // Create role modal states
  const [createModal, setCreateModal] = useState(false);
  const [newRoleForm, setNewRoleForm] = useState({
    title: '',
    departmentId: 'dept_eng',
    description: '',
    experienceRequired: '',
    requiredSkills: [],
    responsibilities: [],
    salaryRange: { min: 60000, max: 100000 }
  });
  const [skillInput, setSkillInput] = useState({ skillName: 'React', minimumLevel: 'Intermediate' });
  const [respInput, setRespInput] = useState('');

  const departments = [
    { id: 'dept_eng', name: 'Engineering' },
    { id: 'dept_prod', name: 'Product Management' },
    { id: 'dept_hr', name: 'Human Resources' }
  ];

  const skillPool = [
    'React', 'Node.js', 'MongoDB', 'Express.js', 'HTML', 'CSS', 
    'Tailwind CSS', 'Python', 'Git & GitHub', 'Scrum & Agile', 
    'Communication', 'Leadership'
  ];

  const fetchRoles = async () => {
    setLoadingRoles(true);
    try {
      const res = await authFetch('/role-analysis');
      if (res.success) {
        setRoles(res.data);
        if (res.data.length > 0 && !selectedRole) {
          setSelectedRole(res.data[0]);
        }
      } else {
        setError('Failed to fetch role directory.');
      }
    } catch (err) {
      setError('Connection failure.');
    } finally {
      setLoadingRoles(false);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchMatches = async (roleId) => {
    if (!roleId) return;
    setLoadingMatches(true);
    try {
      const res = await authFetch(`/role-analysis/match/${roleId}`);
      if (res.success) {
        setCandidates(res.matches);
      } else {
        setCandidates([]);
      }
    } catch (err) {
      setCandidates([]);
    } finally {
      setLoadingMatches(false);
    }
  };

  useEffect(() => {
    if (selectedRole) {
      fetchMatches(selectedRole._id);
    }
  }, [selectedRole]);

  // Recalculate compatibility scores dynamically based on sliders
  useEffect(() => {
    if (!candidates || candidates.length === 0 || !selectedRole) return;
    
    const reqExp = selectedRole.experienceRequired || 1;
    const totalWeight = skillWeight + experienceWeight + performanceWeight;
    
    if (totalWeight === 0) return;

    const modified = candidates.map(c => {
      // Base skill match is standard compatibilityScore
      const skillScore = c.compatibilityScore;
      // Experience suitability score: candidate exp / required exp (max 100%)
      const expScore = Math.min(100, Math.round((c.experienceYears / reqExp) * 100));
      // Performance score: score out of 5 mapped to 100%
      const perfScore = Math.round((c.performanceScore / 5) * 100);

      // Weighted calculation
      const weightedScore = Math.round(
        ((skillScore * skillWeight) + 
         (expScore * experienceWeight) + 
         (perfScore * performanceWeight)) / totalWeight
      );

      return {
        ...c,
        adjustedScore: Math.min(100, weightedScore)
      };
    });

    // Re-sort candidates based on the new custom adjusted compatibility score
    modified.sort((a, b) => b.adjustedScore - a.adjustedScore);
    setAdjustedCandidates(modified);

  }, [candidates, skillWeight, experienceWeight, performanceWeight, selectedRole]);

  const handleCopyRoster = () => {
    if (adjustedCandidates.length === 0) return;
    const text = adjustedCandidates.map((c, i) => `${i + 1}. ${c.firstName} ${c.lastName} (${c.adjustedScore}%) - ${c.currentRole}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopiedRoster(true);
    setTimeout(() => setCopiedRoster(false), 2000);
  };

  const handlePrintReport = () => {
    alert(`Generating Best Candidate Suitability Report for "${selectedRole?.title}"...\nTotal Evaluated: ${adjustedCandidates.length} Employees\nExported successfully to active memory.`);
  };

  const handleCreateRole = async (e) => {
    e.preventDefault();
    if (!newRoleForm.title || newRoleForm.requiredSkills.length === 0) {
      alert('Please enter a role title and specify at least 1 required skill.');
      return;
    }

    try {
      const res = await authFetch('/role-analysis', {
        method: 'POST',
        body: JSON.stringify(newRoleForm)
      });
      if (res.success) {
        setCreateModal(false);
        // Reset
        setNewRoleForm({
          title: '',
          departmentId: 'dept_eng',
          description: '',
          experienceRequired: '',
          requiredSkills: [],
          responsibilities: [],
          salaryRange: { min: 60000, max: 100000 }
        });
        fetchRoles();
      } else {
        alert(res.message || 'Failed to create job role profile.');
      }
    } catch (err) {
      alert('Connection failed.');
    }
  };

  const addSkillToForm = () => {
    const exists = newRoleForm.requiredSkills.some(s => s.skillName.toLowerCase() === skillInput.skillName.toLowerCase());
    if (exists) return;
    setNewRoleForm({
      ...newRoleForm,
      requiredSkills: [...newRoleForm.requiredSkills, skillInput]
    });
  };

  const removeSkillFromForm = (name) => {
    setNewRoleForm({
      ...newRoleForm,
      requiredSkills: newRoleForm.requiredSkills.filter(s => s.skillName !== name)
    });
  };

  const addRespToForm = () => {
    if (!respInput) return;
    setNewRoleForm({
      ...newRoleForm,
      responsibilities: [...newRoleForm.responsibilities, respInput]
    });
    setRespInput('');
  };

  const removeRespFromForm = (idx) => {
    setNewRoleForm({
      ...newRoleForm,
      responsibilities: newRoleForm.responsibilities.filter((_, i) => i !== idx)
    });
  };

  const getDeptName = (id) => {
    const d = departments.find(dept => dept.id === id);
    return d ? d.name : 'Engineering';
  };

  const isHR = currentUser?.role === 'HR' || currentUser?.role === 'Admin';
  const surfaceClass = theme === 'dark' 
    ? 'bg-corporate-surface border-corporate-border' 
    : 'bg-corporate-lightSurface border-corporate-lightBorder';

  const cardClass = theme === 'dark'
    ? 'bg-corporate-dark border-corporate-border'
    : 'bg-corporate-lightBg border-corporate-lightBorder';

  const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

  return (
    <div className="space-y-6 pb-10">
      
      {/* Page Header */}
      <div className={`p-6 rounded-3xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${surfaceClass}`}>
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            Role Suitability Analyzer <Sparkles className="text-corporate-blue animate-pulse" size={18} />
          </h2>
          <p className="text-xs text-gray-400 mt-1">Map and audit employee suitability rankings against target organizational descriptions.</p>
        </div>
        {isHR && (
          <button 
            onClick={() => setCreateModal(true)}
            className="px-4 py-2.5 bg-corporate-blue hover:bg-blue-600 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-500/15 transition flex items-center gap-1.5 self-start"
          >
            <Plus size={14} /> Establish Job Role
          </button>
        )}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Job Roles Directory */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="font-bold text-xs text-gray-400 tracking-wider uppercase pl-1">Organizational Openings</h3>
          
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {loadingRoles ? (
              [1, 2].map(n => (
                <div key={n} className={`p-5 rounded-2xl border animate-pulse h-24 ${surfaceClass}`}></div>
              ))
            ) : roles.length > 0 ? (
              roles.map(role => {
                const isSelected = selectedRole?._id === role._id;
                return (
                  <motion.div
                    key={role._id}
                    whileHover={{ y: -1 }}
                    onClick={() => setSelectedRole(role)}
                    className={`p-4 rounded-2xl border transition cursor-pointer text-left space-y-2 ${
                      isSelected 
                        ? 'border-corporate-blue bg-corporate-blue bg-opacity-[0.03]' 
                        : surfaceClass
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-bold text-xs leading-snug line-clamp-1">{role.title}</h4>
                      <Briefcase className="text-gray-400 flex-shrink-0" size={14} />
                    </div>
                    <span className="text-[10px] text-gray-400 block">
                      {getDeptName(role.departmentId)} • Min Exp: {role.experienceRequired} yrs
                    </span>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {role.requiredSkills.map(sk => (
                        <span key={sk.skillName} className="text-[9px] bg-gray-400 bg-opacity-10 text-gray-400 px-1.5 py-0.5 rounded">
                          {sk.skillName}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="text-center py-10 text-xs text-gray-400">
                No job roles defined.
              </div>
            )}
          </div>
        </div>

        {/* Right Columns: Analysis & Suitability Rankings */}
        <div className="lg:col-span-2 space-y-6">
          {selectedRole ? (
            <div className="space-y-6">
              
              {/* Dynamic Weight Tuning Panel */}
              <div className={`p-5 rounded-3xl border space-y-4 ${surfaceClass}`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-xs text-corporate-blue uppercase tracking-wider">Dynamic Score Weight Tuning</h3>
                    <p className="text-[10px] text-gray-400 mt-0.5">Tune specific dimensions to dynamically adjust compatibility coefficients.</p>
                  </div>
                  <span className="text-[10px] font-bold bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full">
                    Formula Activated
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* Skill match slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold">
                      <label className="text-gray-400">Skill Alignment</label>
                      <span className="text-corporate-blue">{skillWeight}%</span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={skillWeight}
                      onChange={e => setSkillWeight(Number(e.target.value))}
                      className="w-full h-1.5 bg-gray-400 bg-opacity-20 rounded-lg appearance-none cursor-pointer accent-corporate-blue"
                    />
                  </div>

                  {/* Experience slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold">
                      <label className="text-gray-400">Tenure Requirement</label>
                      <span className="text-corporate-blue">{experienceWeight}%</span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={experienceWeight}
                      onChange={e => setExperienceWeight(Number(e.target.value))}
                      className="w-full h-1.5 bg-gray-400 bg-opacity-20 rounded-lg appearance-none cursor-pointer accent-corporate-blue"
                    />
                  </div>

                  {/* Performance slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold">
                      <label className="text-gray-400">Performance Index</label>
                      <span className="text-corporate-blue">{performanceWeight}%</span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={performanceWeight}
                      onChange={e => setPerformanceWeight(Number(e.target.value))}
                      className="w-full h-1.5 bg-gray-400 bg-opacity-20 rounded-lg appearance-none cursor-pointer accent-corporate-blue"
                    />
                  </div>

                </div>
              </div>

              {/* Graphical Candiate Score Distribution */}
              {adjustedCandidates.length > 0 && (
                <div className={`p-6 rounded-3xl border ${surfaceClass}`}>
                  <h3 className="font-bold text-xs text-gray-400 uppercase tracking-wider mb-5">Candidate Suitability Overlay</h3>
                  <div className="h-60 w-full text-xs">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={adjustedCandidates.slice(0, 5)} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                        <XAxis dataKey="firstName" stroke={theme === 'dark' ? '#9ca3af' : '#4b5563'} tickLine={false} />
                        <YAxis domain={[0, 100]} stroke={theme === 'dark' ? '#9ca3af' : '#4b5563'} tickLine={false} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff', 
                            borderColor: theme === 'dark' ? '#374151' : '#e5e7eb',
                            borderRadius: '12px'
                          }} 
                        />
                        <Bar dataKey="adjustedScore" fill="#2563eb" radius={[4, 4, 0, 0]}>
                          {adjustedCandidates.slice(0, 5).map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {/* Ranks list */}
              <div className={`p-6 rounded-3xl border space-y-4 ${surfaceClass}`}>
                <h3 className="font-bold text-xs text-gray-400 uppercase tracking-wider">Internal Candidate Compatibility Audit</h3>
                
                <div className="space-y-3">
                  {loadingMatches ? (
                    <div className="text-center py-6 text-xs text-gray-400 animate-pulse">Running alignment matrices...</div>
                  ) : adjustedCandidates.length > 0 ? (
                    adjustedCandidates.map((c, index) => {
                      const score = c.adjustedScore;
                      let badge = 'bg-red-500/10 text-red-400';
                      if (score >= 80) badge = 'bg-green-500/10 text-green-500';
                      else if (score >= 50) badge = 'bg-amber-500/10 text-amber-500';

                      return (
                        <div 
                          key={c.employeeId}
                          className={`p-4 rounded-2xl border flex items-center justify-between gap-4 ${cardClass}`}
                        >
                          <div className="flex items-center space-x-3.5 truncate">
                            <div className="w-10 h-10 rounded-xl bg-corporate-blue/15 text-corporate-blue text-xs font-bold flex items-center justify-center">
                              #{index + 1}
                            </div>
                            <div className="truncate">
                              <h4 className="font-bold text-xs truncate">{c.firstName} {c.lastName}</h4>
                              <span className="text-[10px] text-gray-400 block mt-0.5">{c.currentRole}</span>
                              <span className="text-[9px] text-gray-400 block mt-0.5">
                                Exp: {c.experienceYears} yrs • Perf rating: {c.performanceScore}/5.0
                              </span>
                            </div>
                          </div>

                          <div className="text-right flex-shrink-0">
                            <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${badge}`}>
                              {score}% Compatible
                            </span>
                            <span className="text-[9px] text-gray-400 block mt-1.5">
                              Skill alignment: {c.compatibilityScore}%
                            </span>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-10 text-xs text-gray-400">
                      No internal candidate alignments detected.
                    </div>
                  )}
                </div>
              </div>

              {/* 🏆 Best Candidate Suitability Ranking Report */}
              {adjustedCandidates.length > 0 && (
                <div className={`p-6 rounded-3xl border space-y-5 ${surfaceClass}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-opacity-10 border-gray-400 pb-4">
                    <div>
                      <h3 className="font-bold text-xs text-corporate-blue uppercase tracking-wider flex items-center gap-1.5">
                        🏆 Best Candidate Suitability Ranking Report
                      </h3>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        Official suitability ranking report for the "{selectedRole?.title}" position.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 self-start sm:self-center">
                      <button
                        onClick={handleCopyRoster}
                        className={`px-3 py-1.5 rounded-xl border text-[10px] font-bold transition-all ${
                          copiedRoster
                            ? 'bg-green-500/10 border-green-500/30 text-green-500'
                            : theme === 'dark'
                            ? 'border-corporate-border hover:bg-corporate-dark text-white'
                            : 'border-[#F3EBE5] bg-white hover:bg-corporate-lightBg text-[#6E6E6E]'
                        }`}
                      >
                        {copiedRoster ? 'Roster Copied!' : 'Copy Roster'}
                      </button>
                      <button
                        onClick={handlePrintReport}
                        className="px-3 py-1.5 bg-corporate-blue hover:bg-blue-600 text-white rounded-xl text-[10px] font-bold transition-all shadow-md shadow-blue-500/15"
                      >
                        Print Report
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-opacity-10 border-gray-400 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                          <th className="pb-3 pl-2">Rank</th>
                          <th className="pb-3">Employee</th>
                          <th className="pb-3 hidden md:table-cell">Current Position</th>
                          <th className="pb-3 text-right pr-2">Suitability Match</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-opacity-5 divide-gray-400">
                        {adjustedCandidates.map((c, index) => {
                          const score = c.adjustedScore;
                          
                          // Color logic for match
                          let barColor = 'bg-red-500';
                          let textColor = 'text-red-500';
                          let bgBadgeColor = 'bg-red-500/10';
                          if (score >= 80) {
                            barColor = 'bg-green-500';
                            textColor = 'text-green-500';
                            bgBadgeColor = 'bg-green-500/10';
                          } else if (score >= 50) {
                            barColor = 'bg-amber-500';
                            textColor = 'text-amber-500';
                            bgBadgeColor = 'bg-amber-500/10';
                          }

                          // Rank badge color logic
                          let rankBadge = theme === 'dark' ? 'bg-corporate-dark text-gray-400' : 'bg-corporate-lightBg text-gray-500';
                          if (index === 0) rankBadge = 'bg-amber-500/15 text-amber-500 border border-amber-500/20'; // Gold
                          else if (index === 1) rankBadge = 'bg-slate-400/15 text-slate-400 border border-slate-400/20'; // Silver
                          else if (index === 2) rankBadge = 'bg-amber-700/15 text-amber-700 border border-amber-700/20'; // Bronze

                          const initials = `${c.firstName.charAt(0)}${c.lastName.charAt(0)}`.toUpperCase();

                          return (
                            <tr 
                              key={c.employeeId} 
                              className={`text-xs transition-colors hover:bg-gray-400 hover:bg-opacity-5 ${
                                index === 0 && (theme === 'dark' ? 'bg-corporate-dark bg-opacity-20' : 'bg-[#FCF6F0]/20')
                              }`}
                            >
                              {/* Rank */}
                              <td className="py-4 pl-2 font-bold font-mono">
                                <span className={`inline-flex items-center justify-center w-6 h-6 rounded-lg font-black text-[10px] ${rankBadge}`}>
                                  {index + 1}
                                </span>
                              </td>

                              {/* Employee Profile */}
                              <td className="py-4 font-bold">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-7 h-7 rounded-full bg-corporate-blue bg-opacity-10 text-corporate-blue text-[9px] font-black flex items-center justify-center border border-corporate-blue/20">
                                    {initials}
                                  </div>
                                  <div>
                                    <span className="block font-bold">{c.firstName} {c.lastName}</span>
                                    <span className="block text-[9px] text-gray-400 font-semibold md:hidden mt-0.5">
                                      {c.currentRole}
                                    </span>
                                  </div>
                                </div>
                              </td>

                              {/* Current Position (hidden on mobile) */}
                              <td className="py-4 text-gray-400 font-semibold hidden md:table-cell">
                                {c.currentRole}
                              </td>

                              {/* Suitability Match bar & text */}
                              <td className="py-4 text-right pr-2">
                                <div className="inline-block text-right">
                                  <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-black tracking-wide ${bgBadgeColor} ${textColor}`}>
                                    {score}% Match
                                  </span>
                                  
                                  {/* Progress micro-bar */}
                                  <div className="w-24 h-1 bg-gray-400 bg-opacity-15 rounded-full overflow-hidden mt-1.5 ml-auto">
                                    <div 
                                      className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                                      style={{ width: `${score}%` }}
                                    ></div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

            </div>
          ) : (
            <div className="text-center py-20 text-xs text-gray-400">
              Select any role on the left directory to examine candidacy metrics.
            </div>
          )}
        </div>

      </div>

      {/* CREATE JOB ROLE MODAL */}
      <AnimatePresence>
        {createModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-60 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className={`w-full max-w-2xl rounded-3xl border p-6 space-y-5 shadow-2xl overflow-hidden relative ${surfaceClass}`}
            >
              
              {/* Modal Header */}
              <div className="flex justify-between items-center border-b border-opacity-10 border-gray-400 pb-3">
                <h3 className="font-bold text-base flex items-center gap-1.5">
                  Establish Job Role Profile <Sparkles className="text-corporate-blue" size={16} />
                </h3>
                <button onClick={() => setCreateModal(false)} className="p-1 rounded-lg hover:bg-gray-400 hover:bg-opacity-10">
                  <X size={18} />
                </button>
              </div>

              {/* Form Body */}
              <form onSubmit={handleCreateRole} className="space-y-5">
                
                {/* Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1 md:col-span-2">
                    <label className="text-xs font-bold text-gray-400">Job Title <span className="text-red-400">*</span></label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Senior Frontend Architect"
                      value={newRoleForm.title}
                      onChange={e => setNewRoleForm({ ...newRoleForm, title: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:border-corporate-blue ${
                        theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                      }`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400">Department</label>
                    <select 
                      value={newRoleForm.departmentId}
                      onChange={e => setNewRoleForm({ ...newRoleForm, departmentId: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:border-corporate-blue ${
                        theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                      }`}
                    >
                      {departments.map(d => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400">Required Experience (Years)</label>
                    <input 
                      type="number" 
                      min="0"
                      value={newRoleForm.experienceRequired}
                      onChange={e => setNewRoleForm({ ...newRoleForm, experienceRequired: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:border-corporate-blue ${
                        theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                      }`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400">Budget Range Min/Max ($)</label>
                    <div className="flex gap-2 items-center">
                      <input 
                        type="number" 
                        placeholder="Min"
                        value={newRoleForm.salaryRange.min}
                        onChange={e => setNewRoleForm({ 
                          ...newRoleForm, 
                          salaryRange: { ...newRoleForm.salaryRange, min: Number(e.target.value) } 
                        })}
                        className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:border-corporate-blue ${
                          theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                        }`}
                      />
                      <span className="text-gray-400">-</span>
                      <input 
                        type="number" 
                        placeholder="Max"
                        value={newRoleForm.salaryRange.max}
                        onChange={e => setNewRoleForm({ 
                          ...newRoleForm, 
                          salaryRange: { ...newRoleForm.salaryRange, max: Number(e.target.value) } 
                        })}
                        className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:border-corporate-blue ${
                          theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400">Job Description</label>
                  <textarea 
                    rows="2"
                    placeholder="Brief description of work scopes..."
                    value={newRoleForm.description}
                    onChange={e => setNewRoleForm({ ...newRoleForm, description: e.target.value })}
                    className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:border-corporate-blue ${
                      theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                    }`}
                  />
                </div>

                {/* Required Skills Sub-Section */}
                <div className={`p-4 rounded-2xl border space-y-3 ${cardClass}`}>
                  <h4 className="text-xs font-bold uppercase tracking-wider border-b border-opacity-10 border-gray-400 pb-1.5">Configure Target Competency Checklist</h4>
                  
                  <div className="flex gap-3 items-end flex-wrap">
                    <div className="space-y-1 flex-1 min-w-[120px]">
                      <label className="text-[10px] text-gray-400 block">Select Skill</label>
                      <select 
                        value={skillInput.skillName}
                        onChange={e => setSkillInput({ ...skillInput, skillName: e.target.value })}
                        className={`w-full px-3 py-1.5 border rounded-lg text-xs focus:outline-none ${
                          theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                        }`}
                      >
                        {skillPool.map(sk => (
                          <option key={sk} value={sk}>{sk}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1 flex-1 min-w-[120px]">
                      <label className="text-[10px] text-gray-400 block">Minimum Expected Level</label>
                      <select 
                        value={skillInput.minimumLevel}
                        onChange={e => setSkillInput({ ...skillInput, minimumLevel: e.target.value })}
                        className={`w-full px-3 py-1.5 border rounded-lg text-xs focus:outline-none ${
                          theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                        }`}
                      >
                        <option value="Beginner">Beginner (1)</option>
                        <option value="Intermediate">Intermediate (2)</option>
                        <option value="Expert">Expert (3)</option>
                      </select>
                    </div>

                    <button 
                      type="button" 
                      onClick={addSkillToForm}
                      className="px-3 py-2 bg-corporate-blue text-white rounded-lg text-xs font-semibold flex items-center gap-1"
                    >
                      <PlusCircle size={13} /> Add Skill
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {newRoleForm.requiredSkills.map(s => (
                      <span 
                        key={s.skillName}
                        className="bg-corporate-blue bg-opacity-10 text-corporate-blue text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1"
                      >
                        {s.skillName} ({s.minimumLevel.charAt(0)})
                        <button type="button" onClick={() => removeSkillFromForm(s.skillName)} className="hover:text-red-400 text-gray-400">
                          <X size={10} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Responsibilities */}
                <div className={`p-4 rounded-2xl border space-y-3 ${cardClass}`}>
                  <h4 className="text-xs font-bold uppercase tracking-wider border-b border-opacity-10 border-gray-400 pb-1.5">Key Responsibilities</h4>
                  
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="e.g. Lead React code appraisals and design review cycles"
                      value={respInput}
                      onChange={e => setRespInput(e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg text-xs focus:outline-none ${
                        theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                      }`}
                    />
                    <button 
                      type="button" 
                      onClick={addRespToForm}
                      className="px-3 py-2 bg-corporate-blue text-white rounded-lg text-xs font-semibold flex items-center justify-center"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <div className="space-y-1.5 max-h-24 overflow-y-auto">
                    {newRoleForm.responsibilities.map((resp, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs p-2 rounded-lg bg-gray-400 bg-opacity-5">
                        <span className="truncate flex-1">{resp}</span>
                        <button type="button" onClick={() => removeRespFromForm(idx)} className="text-red-400 hover:text-red-500 ml-2 flex-shrink-0">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-3 border-t border-opacity-10 border-gray-400 flex justify-end gap-3">
                  <button 
                    type="button" 
                    onClick={() => setCreateModal(false)}
                    className={`px-4 py-2 border rounded-xl text-xs font-semibold hover:bg-opacity-5 hover:bg-gray-400 ${
                      theme === 'dark' ? 'border-corporate-border' : 'border-corporate-lightBorder'
                    }`}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="px-5 py-2 bg-corporate-blue hover:bg-blue-600 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-500/10"
                  >
                    Establish Job Role
                  </button>
                </div>

              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
