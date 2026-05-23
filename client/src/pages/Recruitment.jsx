import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Search, PlusCircle, CheckCircle, Clock, Calendar, Mail, 
  User, Award, Eye, Settings, Briefcase, Sparkles, Send, Trash2, X
} from 'lucide-react';

export default function Recruitment() {
  const { authFetch, user: currentUser, theme } = useContext(AppContext);
  const [applications, setApplications] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loadingApps, setLoadingApps] = useState(true);
  const [loadingRoles, setLoadingRoles] = useState(true);
  
  // Form parsing states
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [selectedRoleId, setSelectedRoleId] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [parsing, setParsing] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Selected applicant details for popover/modal
  const [selectedApp, setSelectedApp] = useState(null);
  const [schedulerModal, setSchedulerModal] = useState(false);
  const [interviewDate, setInterviewDate] = useState('');

  // Pre-compiled resume presets for instantaneous grading
  const presets = [
    {
      title: 'React Specialist Profile',
      name: 'Priya Sharma',
      email: 'priya@talentsync.io',
      text: 'Priya Sharma is a Lead React developer with 4 years of active experience in building responsive components using Tailwind CSS and React Context. Skilled in Node.js and REST APIs. Proficient in Git & GitHub. Bachelor of Computer Science.'
    },
    {
      title: 'Full-Stack Node.js Engineer',
      name: 'Rohan Gupta',
      email: 'rohan@innovate.dev',
      text: 'Rohan Gupta is a Senior Node.js and Express.js backend specialist. 6+ years of commercial experience in architecting MongoDB databases, REST APIs, and microservices. Expert in Git, Python, and Scrum & Agile methodologies.'
    },
    {
      title: 'Soft Skills Showcase (Soft-Match)',
      name: 'Ananya Sen',
      email: 'ananya@workplace.com',
      text: 'Ananya Sen is a Project Manager with 3 yr experience. Strong expert in Scrum & Agile pipelines, team Communication, and Leadership. Basic knowledge of HTML and CSS. Certified Scrum Master.'
    }
  ];

  const fetchApplications = async () => {
    setLoadingApps(true);
    try {
      const res = await authFetch('/recruitment');
      if (res.success) {
        setApplications(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingApps(false);
    }
  };

  const fetchRoles = async () => {
    setLoadingRoles(true);
    try {
      const res = await authFetch('/role-analysis');
      if (res.success) {
        setRoles(res.data);
        if (res.data.length > 0) {
          setSelectedRoleId(res.data[0]._id);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingRoles(false);
    }
  };

  useEffect(() => {
    fetchApplications();
    fetchRoles();
  }, []);

  const handleApplyPreset = (preset) => {
    setCandidateName(preset.name);
    setCandidateEmail(preset.email);
    setResumeText(preset.text);
  };

  const handleParseResume = async (e) => {
    e.preventDefault();
    if (!candidateName || !candidateEmail || !selectedRoleId || !resumeText) {
      alert('Please fill out all parsing fields.');
      return;
    }

    setParsing(true);
    setError('');
    setSuccessMsg('');
    try {
      const res = await authFetch('/recruitment/parse', {
        method: 'POST',
        body: JSON.stringify({
          candidateName,
          candidateEmail,
          roleId: selectedRoleId,
          resumeText
        })
      });

      if (res.success) {
        setSuccessMsg(`🎉 Success! Candidate ${candidateName} matches ${res.data.matchScore}% of target role! Application created.`);
        // Reset parser input fields
        setCandidateName('');
        setCandidateEmail('');
        setResumeText('');
        fetchApplications();
        setTimeout(() => setSuccessMsg(''), 5000);
      } else {
        setError(res.message || 'Parsing failed.');
      }
    } catch (err) {
      setError('Connection failed.');
    } finally {
      setParsing(false);
    }
  };

  const handleStatusUpdate = async (id, status, details = {}) => {
    try {
      const res = await authFetch(`/recruitment/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ status, ...details })
      });
      if (res.success) {
        setSchedulerModal(false);
        fetchApplications();
      } else {
        alert(res.message || 'Status change unauthorized.');
      }
    } catch (err) {
      alert('Network failure.');
    }
  };

  const getRoleTitle = (id) => {
    const r = roles.find(role => role._id === id);
    return r ? r.title : 'React Developer';
  };

  const isHR = currentUser?.role === 'HR' || currentUser?.role === 'Admin';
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
            AI Resume Analyzer & Pipeline <Sparkles className="text-corporate-blue animate-pulse" size={18} />
          </h2>
          <p className="text-xs text-gray-400 mt-1">Simulate semantic AI resume parsing, candidate scoring, and status screening pipelines.</p>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 rounded-xl border border-green-500/20 bg-green-500/5 text-center text-xs text-green-400">
          {successMsg}
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-center text-xs text-red-400">
          {error}
        </div>
      )}

      {/* Grid view */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Left Side: Parsing Input form */}
        <div className="lg:col-span-2 space-y-6">
          <div className={`p-6 rounded-3xl border space-y-4 ${surfaceClass}`}>
            <h3 className="font-bold text-xs text-gray-400 tracking-wider uppercase border-b border-opacity-10 border-gray-400 pb-2 flex items-center justify-between">
              <span>Resume Parser Terminal</span>
              <Sparkles size={13} className="text-corporate-blue animate-pulse" />
            </h3>

            {/* Quick Fill presets buttons */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-gray-400 font-bold block">Instant Grading Presets (1-Click)</span>
              <div className="flex flex-wrap gap-1.5">
                {presets.map(p => (
                  <button 
                    key={p.title}
                    type="button"
                    onClick={() => handleApplyPreset(p)}
                    className={`px-2 py-1.5 border rounded-lg text-[9px] font-bold hover:border-corporate-blue hover:text-corporate-blue transition ${
                      theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                    }`}
                  >
                    {p.title}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleParseResume} className="space-y-4 text-xs">
              
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400">Candidate Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Manik Tyagi"
                  value={candidateName}
                  onChange={e => setCandidateName(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-corporate-blue ${
                    theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                  }`}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400">Candidate Email</label>
                <input 
                  type="email" 
                  required
                  placeholder="e.g. maniktyagi79@gmail.com"
                  value={candidateEmail}
                  onChange={e => setCandidateEmail(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-corporate-blue ${
                    theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                  }`}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400">Target Opening</label>
                <select
                  value={selectedRoleId}
                  onChange={e => setSelectedRoleId(e.target.value)}
                  className={`w-full px-3 py-2.5 border rounded-xl text-xs font-semibold focus:outline-none focus:border-corporate-blue ${
                    theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                  }`}
                >
                  {loadingRoles ? (
                    <option>Loading organizational roles...</option>
                  ) : (
                    roles.map(r => (
                      <option key={r._id} value={r._id}>{r.title}</option>
                    ))
                  )}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400">Paste Resume Text / Bio <span className="text-[10px] text-gray-400">(Includes dynamic skills classification scanner)</span></label>
                <textarea 
                  rows="5"
                  required
                  placeholder="Paste candidate bio, skills, experience details..."
                  value={resumeText}
                  onChange={e => setResumeText(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-corporate-blue font-mono text-[11px] ${
                    theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={parsing}
                className="w-full py-2.5 bg-corporate-blue hover:bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-blue-500/10 transition"
              >
                <Send size={13} /> {parsing ? 'Scanning Text...' : 'Parse & Score Resume'}
              </button>

            </form>
          </div>
        </div>

        {/* Right Side: Active Applications pipelines */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="font-bold text-xs text-gray-400 tracking-wider uppercase pl-1">Talent Pipeline Indices</h3>
          
          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {loadingApps ? (
              [1, 2, 3].map(n => (
                <div key={n} className={`p-5 rounded-2xl border animate-pulse h-28 ${surfaceClass}`}></div>
              ))
            ) : applications.length > 0 ? (
              applications.map(app => {
                const isShortlisted = app.status === 'Shortlisted';
                const isInterviewing = app.status === 'Interview Scheduled';
                const isOffered = app.status === 'Hired' || app.status === 'Offered';

                let badgeClass = 'bg-gray-400/10 text-gray-400';
                if (isShortlisted) badgeClass = 'bg-blue-500/10 text-corporate-blue';
                else if (isInterviewing) badgeClass = 'bg-purple-500/10 text-purple-400';
                else if (isOffered) badgeClass = 'bg-green-500/10 text-green-500';
                else if (app.status === 'Rejected') badgeClass = 'bg-red-500/10 text-red-400';

                return (
                  <div 
                    key={app._id}
                    className={`p-4 rounded-2xl border transition-all flex flex-col justify-between gap-4 ${surfaceClass}`}
                  >
                    <div className="flex justify-between items-start gap-4">
                      
                      {/* Name / basic info */}
                      <div className="space-y-1">
                        <h4 className="font-bold text-xs flex items-center gap-1.5">
                          {app.candidateName}
                          <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold ${badgeClass}`}>
                            {app.status}
                          </span>
                        </h4>
                        
                        <div className="flex items-center space-x-1.5 text-[10px] text-gray-400 mt-1">
                          <Briefcase size={11} />
                          <span className="font-semibold">{getRoleTitle(app.roleId)}</span>
                        </div>

                        <div className="flex items-center space-x-1.5 text-[10px] text-gray-400">
                          <Mail size={11} />
                          <span>{app.candidateEmail}</span>
                        </div>

                        <div className="flex items-center space-x-1.5 text-[10px] text-gray-400">
                          <Award size={11} />
                          <span>Experience: {app.experienceYears} yrs</span>
                        </div>

                        {app.interviewDate && (
                          <div className="flex items-center space-x-1 text-[9px] bg-purple-500/10 text-purple-400 px-1.5 py-0.5 rounded-lg mt-2.5 self-start font-semibold">
                            <Calendar size={10} /> <span>Interview: {new Date(app.interviewDate).toLocaleString()}</span>
                          </div>
                        )}
                      </div>

                      {/* Score Indicator */}
                      <div className="text-right flex-shrink-0">
                        <span className="bg-corporate-blue bg-opacity-10 text-corporate-blue text-sm font-display font-extrabold px-2.5 py-1 rounded-xl">
                          {app.matchScore}% Match
                        </span>
                        <div className="flex flex-wrap justify-end gap-1 mt-3.5 max-w-[140px]">
                          {app.skills.map(s => (
                            <span key={s} className="bg-gray-400 bg-opacity-[0.06] text-gray-400 text-[8px] px-1 py-0.5 rounded">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Operational controls for HR */}
                    {isHR && app.status !== 'Hired' && app.status !== 'Rejected' && (
                      <div className="pt-3 border-t border-opacity-10 border-gray-400 flex justify-end gap-2 text-[10px]">
                        {app.status !== 'Interview Scheduled' && (
                          <button
                            onClick={() => { setSelectedApp(app); setSchedulerModal(true); }}
                            className="px-2.5 py-1.5 border border-purple-500/20 text-purple-400 hover:bg-purple-500 hover:text-white rounded-lg font-bold transition flex items-center gap-1"
                          >
                            <Calendar size={11} /> Schedule Round
                          </button>
                        )}
                        <button
                          onClick={() => handleStatusUpdate(app._id, 'Hired')}
                          className="px-2.5 py-1.5 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold transition flex items-center gap-1"
                        >
                          <CheckCircle size={11} /> Offer & Hire
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(app._id, 'Rejected')}
                          className="px-2.5 py-1.5 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white rounded-lg font-bold transition flex items-center gap-1"
                        >
                          <X size={11} /> Reject
                        </button>
                      </div>
                    )}

                  </div>
                );
              })
            ) : (
              <div className="text-center py-20 rounded-2xl border border-dashed border-opacity-20 border-gray-400 bg-gray-400/5 text-xs text-gray-400">
                <FileText className="mx-auto text-gray-400 mb-2 opacity-50" size={32} />
                No applications compiled inside database yet.
              </div>
            )}
          </div>
        </div>

      </div>

      {/* SCHEDULER DATE PICKER MODAL */}
      <AnimatePresence>
        {schedulerModal && selectedApp && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-60 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className={`w-full max-w-sm rounded-3xl border p-5 space-y-4 shadow-2xl relative ${surfaceClass}`}
            >
              <div className="flex justify-between items-center pb-2 border-b border-opacity-10 border-gray-400">
                <h4 className="font-bold text-xs text-gray-400 uppercase tracking-wider">Schedule Evaluation</h4>
                <button onClick={() => setSchedulerModal(false)} className="p-1 rounded-lg hover:bg-gray-400 hover:bg-opacity-10">
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <p>Scheduling screening interview for <strong>{selectedApp.candidateName}</strong> for the position of <strong>{getRoleTitle(selectedApp.roleId)}</strong>.</p>
                
                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-400 font-bold">Select Date & Time</label>
                  <input 
                    type="datetime-local"
                    value={interviewDate}
                    onChange={e => setInterviewDate(e.target.value)}
                    className={`w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-corporate-blue ${
                      theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                    }`}
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-opacity-10 border-gray-400 flex justify-end gap-2 text-[10px]">
                <button 
                  onClick={() => setSchedulerModal(false)}
                  className={`px-3 py-1.5 border rounded-lg font-bold hover:bg-opacity-5 hover:bg-gray-400 ${
                    theme === 'dark' ? 'border-corporate-border' : 'border-corporate-lightBorder'
                  }`}
                >
                  Cancel
                </button>
                <button 
                  onClick={() => handleStatusUpdate(selectedApp._id, 'Interview Scheduled', { interviewDate })}
                  className="px-3 py-1.5 bg-corporate-blue text-white rounded-lg font-bold hover:bg-blue-600 transition"
                >
                  Confirm Round
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
