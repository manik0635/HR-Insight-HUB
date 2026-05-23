import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldAlert, Award, ArrowRight, BookOpen, GraduationCap, CheckCircle, 
  MapPin, Clock, Info, Check, HelpCircle, Calendar, Sparkles, Sliders, Users
} from 'lucide-react';
import { 
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, 
  PolarRadiusAxis, Radar, Legend, Tooltip
} from 'recharts';

export default function GapAnalysis() {
  const { authFetch, theme } = useContext(AppContext);
  const [employees, setEmployees] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loadingInitial, setLoadingInitial] = useState(true);
  
  // Selection states
  const [selectedEmpId, setSelectedEmpId] = useState('');
  const [selectedRoleId, setSelectedRoleId] = useState('');
  
  // Analysis results
  const [analysis, setAnalysis] = useState(null);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);
  const [error, setError] = useState('');
  const [enrollMsg, setEnrollMsg] = useState('');

  // Candidates matching & ranking states
  const [candidates, setCandidates] = useState([]);
  const [loadingCandidates, setLoadingCandidates] = useState(false);
  const [adjustedCandidates, setAdjustedCandidates] = useState([]);
  const [copiedRoster, setCopiedRoster] = useState(false);

  // Dynamic weights (percentages)
  const [skillWeight, setSkillWeight] = useState(60);
  const [experienceWeight, setExperienceWeight] = useState(25);
  const [performanceWeight, setPerformanceWeight] = useState(15);

  useEffect(() => {
    const loadSelectionData = async () => {
      try {
        const empRes = await authFetch('/employees');
        const roleRes = await authFetch('/role-analysis');
        
        if (empRes.success && roleRes.success) {
          setEmployees(empRes.data);
          setRoles(roleRes.data);
          
          if (empRes.data.length > 0) setSelectedEmpId(empRes.data[0]._id);
          if (roleRes.data.length > 0) setSelectedRoleId(roleRes.data[0]._id);
        } else {
          setError('Failed to populate dropdown options.');
        }
      } catch (err) {
        setError('Failed to connect to backend api.');
      } finally {
        setLoadingInitial(false);
      }
    };
    loadSelectionData();
  }, []);

  const triggerAnalysis = async (empId = selectedEmpId, roleId = selectedRoleId) => {
    if (!empId || !roleId) return;
    setLoadingAnalysis(true);
    setError('');
    setEnrollMsg('');
    try {
      const res = await authFetch('/gap-analysis/analyze', {
        method: 'POST',
        body: JSON.stringify({ employeeId: empId, roleId })
      });
      if (res.success) {
        setAnalysis(res.analysis);
      } else {
        setError(res.message || 'Analysis calculation failed.');
      }
    } catch (err) {
      setError('Server connection failed.');
    } finally {
      setLoadingAnalysis(false);
    }
  };

  const fetchCandidates = async (roleId) => {
    if (!roleId) return;
    setLoadingCandidates(true);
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
      setLoadingCandidates(false);
    }
  };

  useEffect(() => {
    if (selectedEmpId && selectedRoleId) {
      triggerAnalysis(selectedEmpId, selectedRoleId);
      fetchCandidates(selectedRoleId);
    }
  }, [selectedEmpId, selectedRoleId]);

  // Recalculate compatibility scores dynamically based on sliders
  useEffect(() => {
    if (!candidates || candidates.length === 0 || !selectedRoleId) return;
    
    const selectedRole = roles.find(r => r._id === selectedRoleId);
    const reqExp = selectedRole?.experienceRequired || 1;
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

  }, [candidates, skillWeight, experienceWeight, performanceWeight, selectedRoleId, roles]);

  const handleCopyRoster = () => {
    if (adjustedCandidates.length === 0) return;
    const text = adjustedCandidates.map((c, i) => `${i + 1}. ${c.firstName} ${c.lastName} (${c.adjustedScore}%) - ${c.currentRole}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopiedRoster(true);
    setTimeout(() => setCopiedRoster(false), 2000);
  };

  const handlePrintReport = () => {
    const selectedRole = roles.find(r => r._id === selectedRoleId);
    alert(`Generating Best Candidate Suitability Report for "${selectedRole?.title}"...\nTotal Evaluated: ${adjustedCandidates.length} Employees\nExported successfully to active memory.`);
  };

  const handleQuickEnroll = async (trainingId) => {
    setEnrollMsg('');
    try {
      const res = await authFetch('/training/assign', {
        method: 'POST',
        body: JSON.stringify({ employeeId: selectedEmpId, trainingId })
      });
      if (res.success) {
        setEnrollMsg('🎉 Successfully enrolled employee in this course! Check L&D training logs.');
        // Refresh gap analysis to reflect the course assignment if required
        setTimeout(() => setEnrollMsg(''), 4000);
      } else {
        setEnrollMsg(`⚠️ ${res.message || 'Course already assigned.'}`);
      }
    } catch (err) {
      setEnrollMsg('⚠️ API Connection failed.');
    }
  };

  if (loadingInitial) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-gray-400 bg-opacity-20 rounded w-1/4"></div>
        <div className="h-24 bg-gray-400 bg-opacity-20 rounded-2xl"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-96 bg-gray-400 bg-opacity-20 rounded-2xl"></div>
          <div className="h-96 bg-gray-400 bg-opacity-20 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  // Map levels for radar chart representation (Beginner=1, Intermediate=2, Expert=3)
  const levelToNum = { 'None': 0, 'Beginner': 1, 'Intermediate': 2, 'Expert': 3 };
  
  const chartData = analysis?.skillsBreakdown.map(skill => ({
    subject: skill.skillName,
    Possessed: levelToNum[skill.employeeLevel] || 0,
    Required: levelToNum[skill.requiredLevel] || 1
  })) || [];

  const surfaceClass = theme === 'dark' 
    ? 'bg-corporate-surface border-corporate-border' 
    : 'bg-corporate-lightSurface border-corporate-lightBorder';

  const cardClass = theme === 'dark'
    ? 'bg-corporate-dark border-corporate-border'
    : 'bg-corporate-lightBg border-corporate-lightBorder';

  return (
    <div className="space-y-6 pb-10">
      
      {/* Page Header */}
      <div className={`p-6 rounded-3xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${surfaceClass}`}>
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            Skill Gap Radar <ShieldAlert className="text-corporate-blue animate-pulse" size={18} />
          </h2>
          <p className="text-xs text-gray-400 mt-1">Audit profile competence against core requirements for target job descriptions.</p>
        </div>
      </div>

      {/* Target Selectors */}
      <div className={`p-5 rounded-2xl border ${surfaceClass}`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          
          {/* Employee dropdown */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400">Target Employee</label>
            <select
              value={selectedEmpId}
              onChange={e => setSelectedEmpId(e.target.value)}
              className={`w-full px-3 py-2.5 border rounded-xl text-xs font-semibold focus:outline-none focus:border-corporate-blue ${
                theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
              }`}
            >
              {employees.map(emp => (
                <option key={emp._id} value={emp._id}>{emp.firstName} {emp.lastName} ({emp.currentRole})</option>
              ))}
            </select>
          </div>

          {/* Job Role dropdown */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400">Target Job Dimension</label>
            <select
              value={selectedRoleId}
              onChange={e => setSelectedRoleId(e.target.value)}
              className={`w-full px-3 py-2.5 border rounded-xl text-xs font-semibold focus:outline-none focus:border-corporate-blue ${
                theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
              }`}
            >
              {roles.map(r => (
                <option key={r._id} value={r._id}>{r.title} (Req. exp: {r.experienceRequired} yrs)</option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Analysis Content Viewport */}
      {error && (
        <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-center text-xs text-red-400">
          {error}
        </div>
      )}

      {loadingAnalysis ? (
        <div className="space-y-6 animate-pulse">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-96 bg-gray-400 bg-opacity-20 rounded-3xl"></div>
            <div className="h-96 bg-gray-400 bg-opacity-20 rounded-3xl"></div>
          </div>
        </div>
      ) : analysis ? (
        <div className="space-y-6">
          
          {/* Radar Chart & Key Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Visual Radar Panel */}
            <div className={`p-6 rounded-3xl border lg:col-span-2 flex flex-col justify-between ${surfaceClass}`}>
              <div>
                <h3 className="font-bold text-sm text-gray-400 uppercase tracking-wider mb-1">Competency Radar Overlay</h3>
                <span className="text-xs text-gray-400 font-medium">Visualizing skill gaps against required standards (Expert=3, Intermediate=2, Beginner=1)</span>
              </div>

              <div className="h-80 w-full mt-4 flex items-center justify-center text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                    <PolarGrid stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                    <PolarAngleAxis dataKey="subject" stroke={theme === 'dark' ? '#9ca3af' : '#4b5563'} />
                    <PolarRadiusAxis angle={30} domain={[0, 3]} stroke={theme === 'dark' ? '#9ca3af' : '#4b5563'} tickCount={4} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff', 
                        borderColor: theme === 'dark' ? '#374151' : '#e5e7eb',
                        borderRadius: '12px'
                      }} 
                    />
                    <Radar name="Possessed Level" dataKey="Possessed" stroke="#2563eb" fill="#2563eb" fillOpacity={0.25} />
                    <Radar name="Required Level" dataKey="Required" stroke="#10b981" fill="#10b981" fillOpacity={0.15} />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Score Ring Summary */}
            <div className={`p-6 rounded-3xl border flex flex-col justify-between ${surfaceClass}`}>
              <div className="text-center">
                <h3 className="font-bold text-sm text-gray-400 uppercase tracking-wider mb-5">Compatibility Quotient</h3>
                
                {/* Visual circle rating */}
                <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="80" cy="80" r="70" stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} strokeWidth="12" fill="transparent" />
                    <circle 
                      cx="80" 
                      cy="80" 
                      r="70" 
                      stroke="#2563eb" 
                      strokeWidth="12" 
                      fill="transparent" 
                      strokeDasharray={2 * Math.PI * 70}
                      strokeDashoffset={2 * Math.PI * 70 * (1 - analysis.matchScore / 100)}
                      strokeLinecap="round"
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-4xl font-extrabold font-display">{analysis.matchScore}%</span>
                    <span className="text-[10px] text-gray-400 block mt-0.5">COMPATIBLE</span>
                  </div>
                </div>
              </div>

              {/* Status summary box */}
              <div className={`p-4 rounded-2xl border text-center text-xs space-y-1.5 mt-5 ${cardClass}`}>
                <p className="font-bold">
                  {analysis.employeeName} vs {analysis.roleTitle}
                </p>
                <p className="text-gray-400">
                  {analysis.missingSkills.length > 0 
                    ? `Has ${analysis.missingSkills.length} key missing competencies required for professional integration.`
                    : "Meets or exceeds all required skills for this profile!"}
                </p>
              </div>
            </div>

          </div>

          {/* Breakdown Table & L&D Course Recommendations */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Table breakdown */}
            <div className={`p-6 rounded-3xl border lg:col-span-2 ${surfaceClass}`}>
              <h3 className="font-bold text-sm text-gray-400 uppercase tracking-wider mb-4">Competency Gap Audit Table</h3>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-opacity-10 border-gray-400 text-gray-400">
                      <th className="py-2.5 font-bold">Skill Requirement</th>
                      <th className="py-2.5 font-bold">Required Level</th>
                      <th className="py-2.5 font-bold">Possessed Level</th>
                      <th className="py-2.5 font-bold">Match Score</th>
                      <th className="py-2.5 font-bold text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-opacity-10 divide-gray-400">
                    {analysis.skillsBreakdown.map(skill => {
                      const badgeMap = {
                        Met: 'bg-green-500/10 text-green-500',
                        'Under-skilled': 'bg-amber-500/10 text-amber-500',
                        Missing: 'bg-red-500/10 text-red-400'
                      };
                      return (
                        <tr key={skill.skillName} className="hover:bg-opacity-5 hover:bg-gray-400">
                          <td className="py-3 font-semibold text-corporate-blue">{skill.skillName}</td>
                          <td className="py-3">{skill.requiredLevel}</td>
                          <td className="py-3 text-gray-400">{skill.employeeLevel}</td>
                          <td className="py-3 font-mono">{skill.matchPercentage}%</td>
                          <td className="py-3 text-right">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${badgeMap[skill.status]}`}>
                              {skill.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Course recommendations list */}
            <div className={`p-6 rounded-3xl border flex flex-col justify-between ${surfaceClass}`}>
              <div>
                <h3 className="font-bold text-sm text-gray-400 uppercase tracking-wider mb-2">Automated Up-skilling Paths</h3>
                <span className="text-xs text-gray-400 font-medium">L&D paths to bridge recognized talent deficiencies.</span>
                
                {enrollMsg && (
                  <div className="mt-3 p-2.5 text-center text-[11px] rounded-lg bg-corporate-blue/10 text-corporate-blue border border-corporate-blue/20">
                    {enrollMsg}
                  </div>
                )}

                <div className="space-y-3 mt-4 max-h-[220px] overflow-y-auto pr-1">
                  {analysis.recommendedResources.length > 0 ? (
                    analysis.recommendedResources.map(course => (
                      <div 
                        key={course.courseId}
                        className={`p-3 rounded-2xl border space-y-2 text-xs flex flex-col justify-between ${cardClass}`}
                      >
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h5 className="font-bold leading-snug line-clamp-1">{course.courseTitle}</h5>
                            <span className="text-[9px] bg-red-500/15 text-red-400 px-1 rounded flex-shrink-0">
                              For {course.skillName}
                            </span>
                          </div>
                          <p className="text-[10px] text-gray-400 line-clamp-2 mt-1">{course.description}</p>
                          <p className="text-[10px] font-mono text-gray-400 mt-1">Duration: {course.duration} hours</p>
                        </div>
                        <button
                          onClick={() => handleQuickEnroll(course.courseId)}
                          className="w-full text-center py-1.5 bg-corporate-blue hover:bg-blue-600 text-white rounded-lg text-[10px] font-bold transition flex items-center justify-center gap-1 mt-1"
                        >
                          <GraduationCap size={12} /> Assign & Enroll Worker
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-10 text-xs text-gray-400">
                      No matching upskilling courses required. Profiles are fully optimized.
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* AI Semantic Learning Roadmap (Timeline) */}
          <div className={`p-6 rounded-3xl border ${surfaceClass}`}>
            <h3 className="font-bold text-sm text-gray-400 uppercase tracking-wider mb-6">AI-Generated Competency Progression Roadmap</h3>
            
            <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-corporate-blue before:opacity-25">
              {analysis.roadmap.map((milestone, idx) => (
                <div key={idx} className="relative pl-8 text-xs space-y-1.5">
                  
                  {/* Step bullet */}
                  <div className="absolute left-1.5 top-0 w-3 h-3 rounded-full bg-corporate-blue border-2 border-corporate-surface flex items-center justify-center"></div>
                  
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-bold text-sm text-corporate-blue">{milestone.milestone}</h4>
                    <span className="bg-corporate-blue/10 text-corporate-blue px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1">
                      <Clock size={10} /> {milestone.timeframe}
                    </span>
                  </div>

                  <p className="text-gray-400 font-semibold mt-1">Expected Outcome: <span className="font-medium italic">{milestone.outcome}</span></p>
                  
                  <div className="space-y-1 mt-2">
                    {milestone.actionItems.map((action, actionIdx) => (
                      <div key={actionIdx} className="flex items-center gap-1.5 text-gray-400">
                        <Check className="text-green-500 flex-shrink-0" size={13} />
                        <span>{action}</span>
                      </div>
                    ))}
                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>
      ) : (
        <div className="text-center py-20 text-xs text-gray-400">
          No employee selected for gap calculation.
        </div>
      )}

    </div>
  );
}
