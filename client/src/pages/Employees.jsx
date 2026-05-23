import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Filter, Plus, User, Briefcase, Award, GraduationCap, 
  Trash2, X, Check, Eye, AlertCircle, Sparkles, PlusCircle, CheckCircle
} from 'lucide-react';

export default function Employees() {
  const { authFetch, user: currentUser, theme } = useContext(AppContext);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Search and Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [skillFilter, setSkillFilter] = useState('');
  
  // Selected Employee for inspect view
  const [selectedEmp, setSelectedEmp] = useState(null);
  
  // Modal states
  const [createModal, setCreateModal] = useState(false);
  const [newEmpForm, setNewEmpForm] = useState({
    firstName: '',
    lastName: '',
    departmentId: 'dept_eng',
    currentRole: '',
    experienceYears: '',
    skills: [],
    education: []
  });
  
  const [skillInput, setSkillInput] = useState({ skillName: 'React', level: 'Beginner' });
  const [eduInput, setEduInput] = useState({ degree: '', fieldOfStudy: '', school: '', year: '' });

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

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const q = new URLSearchParams();
      if (searchTerm) q.append('search', searchTerm);
      if (deptFilter) q.append('department', deptFilter);
      if (skillFilter) q.append('skill', skillFilter);
      
      const res = await authFetch(`/employees?${q.toString()}`);
      if (res.success) {
        setEmployees(res.data);
        if (res.data.length > 0 && !selectedEmp) {
          // Auto-select first employee for side inspector
          setSelectedEmp(res.data[0]);
        }
      } else {
        setError(res.message || 'Failed to list employee directory');
      }
    } catch (err) {
      setError('Connection failed. Please verify server status.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [searchTerm, deptFilter, skillFilter]);

  const handleCreateEmployee = async (e) => {
    e.preventDefault();
    if (!newEmpForm.firstName || !newEmpForm.lastName || !newEmpForm.currentRole) {
      alert('Please fill out all mandatory fields.');
      return;
    }

    try {
      const res = await authFetch('/employees', {
        method: 'POST',
        body: JSON.stringify(newEmpForm)
      });

      if (res.success) {
        setCreateModal(false);
        // Reset form
        setNewEmpForm({
          firstName: '',
          lastName: '',
          departmentId: 'dept_eng',
          currentRole: '',
          experienceYears: '',
          skills: [],
          education: []
        });
        fetchEmployees();
      } else {
        alert(res.message || 'Failed to create employee profile.');
      }
    } catch (err) {
      alert('Network error. Check backend server.');
    }
  };

  const handleDeleteEmployee = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee profile? This action is permanent.')) return;
    try {
      const res = await authFetch(`/employees/${id}`, {
        method: 'DELETE'
      });
      if (res.success) {
        if (selectedEmp?._id === id) {
          setSelectedEmp(null);
        }
        fetchEmployees();
      } else {
        alert(res.message || 'Unauthorized or failed to delete.');
      }
    } catch (err) {
      alert('Network error.');
    }
  };

  const addSkillToForm = () => {
    const exists = newEmpForm.skills.some(s => s.skillName.toLowerCase() === skillInput.skillName.toLowerCase());
    if (exists) return;
    setNewEmpForm({
      ...newEmpForm,
      skills: [...newEmpForm.skills, skillInput]
    });
  };

  const removeSkillFromForm = (name) => {
    setNewEmpForm({
      ...newEmpForm,
      skills: newEmpForm.skills.filter(s => s.skillName !== name)
    });
  };

  const addEduToForm = () => {
    if (!eduInput.degree || !eduInput.school || !eduInput.year) return;
    setNewEmpForm({
      ...newEmpForm,
      education: [...newEmpForm.education, { ...eduInput, year: Number(eduInput.year) }]
    });
    setEduInput({ degree: '', fieldOfStudy: '', school: '', year: '' });
  };

  const removeEduFromForm = (idx) => {
    setNewEmpForm({
      ...newEmpForm,
      education: newEmpForm.education.filter((_, i) => i !== idx)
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

  // Attendance indicators helper (creates a grid of present/absent checks)
  const renderAttendanceGrid = () => {
    const days = Array.from({ length: 28 }, (_, i) => ({
      day: i + 1,
      present: Math.random() > 0.08 // 92% attendance mock
    }));

    return (
      <div className="grid grid-cols-7 gap-1.5 mt-2">
        {days.map(d => (
          <div 
            key={d.day} 
            title={`Day ${d.day}: ${d.present ? 'Present' : 'Absent'}`}
            className={`w-6 h-6 rounded-md flex items-center justify-center text-[9px] font-bold ${
              d.present 
                ? 'bg-green-500/10 text-green-500 border border-green-500/20' 
                : 'bg-red-500/10 text-red-400 border border-red-500/20'
            }`}
          >
            {d.day}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-10">
      
      {/* Page Header */}
      <div className={`p-6 rounded-3xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${surfaceClass}`}>
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            Workforce Directory <Sparkles className="text-corporate-blue" size={18} />
          </h2>
          <p className="text-xs text-gray-400 mt-1">Audit, register, and evaluate organizational talent profiles.</p>
        </div>
        {isHR && (
          <button 
            onClick={() => setCreateModal(true)}
            className="px-4 py-2.5 bg-corporate-blue hover:bg-blue-600 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-500/15 transition flex items-center gap-1.5 self-start"
          >
            <Plus size={14} /> Register Employee
          </button>
        )}
      </div>

      {/* Directory Search Filters */}
      <div className={`p-4 rounded-2xl border flex flex-wrap gap-4 items-center justify-between ${surfaceClass}`}>
        
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3.5 top-3 text-gray-400" size={16} />
          <input 
            type="text"
            placeholder="Search by employee name or title..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className={`w-full pl-10 pr-4 py-2 rounded-xl border text-xs focus:outline-none focus:border-corporate-blue ${
              theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
            }`}
          />
        </div>

        {/* Filter dropdowns */}
        <div className="flex gap-3 flex-wrap items-center">
          <div className="flex items-center space-x-1.5">
            <Briefcase size={14} className="text-gray-400" />
            <select
              value={deptFilter}
              onChange={e => setDeptFilter(e.target.value)}
              className={`px-3 py-2 border rounded-xl text-xs focus:outline-none focus:border-corporate-blue ${
                theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
              }`}
            >
              <option value="">All Departments</option>
              {departments.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-1.5">
            <Filter size={14} className="text-gray-400" />
            <select
              value={skillFilter}
              onChange={e => setSkillFilter(e.target.value)}
              className={`px-3 py-2 border rounded-xl text-xs focus:outline-none focus:border-corporate-blue ${
                theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
              }`}
            >
              <option value="">All Skills</option>
              {skillPool.map(sk => (
                <option key={sk} value={sk}>{sk}</option>
              ))}
            </select>
          </div>
        </div>

      </div>

      {/* Directory Grid with Inspector Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Employees List */}
        <div className="lg:col-span-2 space-y-4 max-h-[600px] overflow-y-auto pr-1">
          {loading ? (
            [1, 2, 3].map(n => (
              <div key={n} className={`p-5 rounded-2xl border animate-pulse h-28 ${surfaceClass}`}></div>
            ))
          ) : employees.length > 0 ? (
            employees.map(emp => {
              const isSelected = selectedEmp?._id === emp._id;
              return (
                <motion.div
                  key={emp._id}
                  whileHover={{ y: -1 }}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer flex justify-between items-center gap-4 ${
                    isSelected 
                      ? 'border-corporate-blue bg-corporate-blue bg-opacity-[0.03]' 
                      : surfaceClass
                  }`}
                  onClick={() => setSelectedEmp(emp)}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-corporate-blue/10 text-corporate-blue text-sm font-bold flex items-center justify-center">
                      {emp.firstName.charAt(0)}{emp.lastName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm flex items-center gap-1.5">
                        {emp.firstName} {emp.lastName}
                        {emp.performanceScore >= 4.5 && (
                          <span className="bg-amber-500/10 text-amber-500 text-[9px] font-extrabold px-1 rounded">Q1 STAR</span>
                        )}
                      </h4>
                      <span className="text-xs text-gray-400 block mt-0.5">{emp.currentRole}</span>
                      <span className="text-[10px] text-gray-400 font-semibold uppercase mt-1 block">
                        {getDeptName(emp.departmentId)} • {emp.experienceYears} yrs experience
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 flex-shrink-0">
                    <div className="text-right">
                      <span className="bg-corporate-blue bg-opacity-10 text-corporate-blue text-[10px] font-extrabold px-2 py-0.5 rounded">
                        Readiness: {emp.roleReadinessScore}%
                      </span>
                      <div className="text-[10px] text-gray-400 mt-1">
                        Attrition Hazard: <span className={emp.attritionRisk >= 40 ? 'text-red-400 font-bold' : 'text-green-500'}>{emp.attritionRisk}%</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-1.5">
                      <button 
                        onClick={(e) => { e.stopPropagation(); setSelectedEmp(emp); }}
                        className={`p-1.5 rounded-lg border hover:bg-corporate-blue hover:text-white transition ${
                          isSelected ? 'border-corporate-blue text-corporate-blue' : 'border-gray-400 border-opacity-20'
                        }`}
                        title="View Details"
                      >
                        <Eye size={14} />
                      </button>
                      {isHR && (
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleDeleteEmployee(emp._id); }}
                          className="p-1.5 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition"
                          title="Remove Profile"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="text-center py-12 rounded-2xl border border-dashed border-opacity-20 border-gray-400 bg-gray-400/5">
              <User className="mx-auto text-gray-400 mb-2 opacity-50" size={32} />
              <p className="text-xs text-gray-400">No employee profiles match the selected criteria.</p>
            </div>
          )}
        </div>

        {/* Inspector Sidebar */}
        <div className="lg:col-span-1">
          {selectedEmp ? (
            <motion.div 
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`p-6 rounded-3xl border space-y-6 ${surfaceClass}`}
            >
              
              {/* Profile Card Header */}
              <div className="text-center pb-5 border-b border-opacity-10 border-gray-400">
                <div className="w-16 h-16 rounded-2xl bg-corporate-blue text-white font-display font-bold text-lg flex items-center justify-center mx-auto mb-3 shadow-md shadow-blue-500/10">
                  {selectedEmp.firstName.charAt(0)}{selectedEmp.lastName.charAt(0)}
                </div>
                <h3 className="font-bold text-base leading-snug">{selectedEmp.firstName} {selectedEmp.lastName}</h3>
                <span className="text-xs text-corporate-blue font-bold tracking-wider uppercase mt-1 inline-block">{selectedEmp.currentRole}</span>
                <span className="text-[10px] text-gray-400 block mt-0.5">{getDeptName(selectedEmp.departmentId)}</span>
              </div>

              {/* Performance Indicator */}
              <div className="grid grid-cols-2 gap-4">
                <div className={`p-3 rounded-xl text-center border ${cardClass}`}>
                  <span className="text-[10px] text-gray-400 font-extrabold uppercase">Performance Index</span>
                  <div className="font-extrabold text-lg mt-1 text-corporate-blue flex items-center justify-center gap-1">
                    <Award size={14} /> {selectedEmp.performanceScore} / 5.0
                  </div>
                </div>
                <div className={`p-3 rounded-xl text-center border ${cardClass}`}>
                  <span className="text-[10px] text-gray-400 font-extrabold uppercase">Attrition Risk</span>
                  <div className={`font-extrabold text-lg mt-1 flex items-center justify-center gap-1 ${
                    selectedEmp.attritionRisk >= 40 ? 'text-red-400' : 'text-green-500'
                  }`}>
                    <AlertCircle size={14} /> {selectedEmp.attritionRisk}%
                  </div>
                </div>
              </div>

              {/* Verified Competencies */}
              <div className="space-y-2">
                <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Skills Directory</h5>
                <div className="space-y-2">
                  {selectedEmp.skills && selectedEmp.skills.length > 0 ? (
                    selectedEmp.skills.map(s => {
                      const widthMap = { Beginner: '33%', Intermediate: '66%', Expert: '100%' };
                      const colorMap = { Beginner: 'bg-amber-400', Intermediate: 'bg-corporate-blue', Expert: 'bg-green-500' };
                      return (
                        <div key={s.skillName} className="text-xs space-y-1">
                          <div className="flex justify-between font-semibold">
                            <span>{s.skillName}</span>
                            <span className="text-[10px] text-gray-400">{s.level}</span>
                          </div>
                          <div className="w-full bg-gray-400 bg-opacity-20 h-1.5 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${colorMap[s.level] || 'bg-corporate-blue'} transition-all`} 
                              style={{ width: widthMap[s.level] || '50%' }}
                            ></div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <span className="text-xs text-gray-400 block">No skills associated yet.</span>
                  )}
                </div>
              </div>

              {/* Education Directory */}
              <div className="space-y-2 pt-2">
                <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Academic Record</h5>
                <div className="space-y-2">
                  {selectedEmp.education && selectedEmp.education.length > 0 ? (
                    selectedEmp.education.map((edu, index) => (
                      <div key={index} className={`p-3 rounded-xl border flex items-start gap-2.5 ${cardClass}`}>
                        <GraduationCap className="text-corporate-blue flex-shrink-0 mt-0.5" size={15} />
                        <div className="text-xs truncate">
                          <p className="font-bold truncate">{edu.degree} in {edu.fieldOfStudy}</p>
                          <span className="text-[10px] text-gray-400 block">{edu.school} ({edu.year})</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <span className="text-xs text-gray-400 block">No educational credentials compiled.</span>
                  )}
                </div>
              </div>

              {/* Attendance Checklist */}
              <div className="space-y-2 pt-2">
                <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Attendance Grid (Current Month)</h5>
                {renderAttendanceGrid()}
              </div>

            </motion.div>
          ) : (
            <div className="text-center py-20 text-xs text-gray-400">
              Select an employee profile to audit individual talent indicators.
            </div>
          )}
        </div>

      </div>

      {/* CREATE EMPLOYEE MODAL */}
      <AnimatePresence>
        {createModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-60 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className={`w-full max-w-2xl rounded-3xl border p-6 space-y-6 shadow-2xl overflow-hidden relative ${surfaceClass}`}
            >
              
              {/* Modal Header */}
              <div className="flex justify-between items-center border-b border-opacity-10 border-gray-400 pb-3">
                <h3 className="font-bold text-base flex items-center gap-1.5">
                  Talent Registration Form <Sparkles className="text-corporate-blue" size={16} />
                </h3>
                <button onClick={() => setCreateModal(false)} className="p-1 rounded-lg hover:bg-gray-400 hover:bg-opacity-10">
                  <X size={18} />
                </button>
              </div>

              {/* Form Body */}
              <form onSubmit={handleCreateEmployee} className="space-y-5">
                
                {/* Basic Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400">First Name <span className="text-red-400">*</span></label>
                    <input 
                      type="text" 
                      required
                      value={newEmpForm.firstName}
                      onChange={e => setNewEmpForm({ ...newEmpForm, firstName: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:border-corporate-blue ${
                        theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                      }`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400">Last Name <span className="text-red-400">*</span></label>
                    <input 
                      type="text" 
                      required
                      value={newEmpForm.lastName}
                      onChange={e => setNewEmpForm({ ...newEmpForm, lastName: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:border-corporate-blue ${
                        theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400">Department</label>
                    <select 
                      value={newEmpForm.departmentId}
                      onChange={e => setNewEmpForm({ ...newEmpForm, departmentId: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:border-corporate-blue ${
                        theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                      }`}
                    >
                      {departments.map(d => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400">Current Role <span className="text-red-400">*</span></label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. React Developer"
                      value={newEmpForm.currentRole}
                      onChange={e => setNewEmpForm({ ...newEmpForm, currentRole: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:border-corporate-blue ${
                        theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                      }`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400">Experience (Years)</label>
                    <input 
                      type="number" 
                      min="0"
                      value={newEmpForm.experienceYears}
                      onChange={e => setNewEmpForm({ ...newEmpForm, experienceYears: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:border-corporate-blue ${
                        theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                      }`}
                    />
                  </div>
                </div>

                {/* Add Skills Sub-Section */}
                <div className={`p-4 rounded-2xl border space-y-3 ${cardClass}`}>
                  <div className="flex justify-between items-center border-b border-opacity-10 border-gray-400 pb-1.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider">Associate Skills</h4>
                    <span className="text-[10px] text-gray-400">Verify competency tags</span>
                  </div>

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
                      <label className="text-[10px] text-gray-400 block">Expertise Level</label>
                      <select 
                        value={skillInput.level}
                        onChange={e => setSkillInput({ ...skillInput, level: e.target.value })}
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
                      <PlusCircle size={13} /> Add
                    </button>
                  </div>

                  {/* Skills lists showcase */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {newEmpForm.skills.map(s => (
                      <span 
                        key={s.skillName}
                        className="bg-corporate-blue bg-opacity-10 text-corporate-blue text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1"
                      >
                        {s.skillName} ({s.level.charAt(0)})
                        <button type="button" onClick={() => removeSkillFromForm(s.skillName)} className="hover:text-red-400 text-gray-400">
                          <X size={10} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Add Education credentials */}
                <div className={`p-4 rounded-2xl border space-y-3 ${cardClass}`}>
                  <div className="flex justify-between items-center border-b border-opacity-10 border-gray-400 pb-1.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider">Academic Background</h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400">Degree</label>
                      <input 
                        type="text" 
                        placeholder="e.g. B.Tech"
                        value={eduInput.degree}
                        onChange={e => setEduInput({ ...eduInput, degree: e.target.value })}
                        className={`w-full px-2 py-1.5 border rounded-lg text-xs focus:outline-none ${
                          theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                        }`}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400">Field</label>
                      <input 
                        type="text" 
                        placeholder="Computer Science"
                        value={eduInput.fieldOfStudy}
                        onChange={e => setEduInput({ ...eduInput, fieldOfStudy: e.target.value })}
                        className={`w-full px-2 py-1.5 border rounded-lg text-xs focus:outline-none ${
                          theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                        }`}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400">School/College</label>
                      <input 
                        type="text" 
                        placeholder="LPU University"
                        value={eduInput.school}
                        onChange={e => setEduInput({ ...eduInput, school: e.target.value })}
                        className={`w-full px-2 py-1.5 border rounded-lg text-xs focus:outline-none ${
                          theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                        }`}
                      />
                    </div>
                    <div className="space-y-1 flex gap-2 items-center">
                      <div className="flex-1">
                        <label className="text-[10px] text-gray-400">Year</label>
                        <input 
                          type="number" 
                          placeholder="2024"
                          value={eduInput.year}
                          onChange={e => setEduInput({ ...eduInput, year: e.target.value })}
                          className={`w-full px-2 py-1.5 border rounded-lg text-xs focus:outline-none ${
                            theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                          }`}
                        />
                      </div>
                      <button 
                        type="button" 
                        onClick={addEduToForm}
                        className="px-2.5 py-2.5 bg-corporate-blue text-white rounded-lg text-xs font-semibold flex items-center justify-center self-end"
                        title="Add Education"
                      >
                        <PlusCircle size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 mt-2">
                    {newEmpForm.education.map((edu, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs p-2 rounded-lg bg-gray-400 bg-opacity-5">
                        <span className="font-medium truncate">{edu.degree} in {edu.fieldOfStudy} - {edu.school} ({edu.year})</span>
                        <button type="button" onClick={() => removeEduFromForm(idx)} className="text-red-400 hover:text-red-500 ml-2">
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
                    Register Profile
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
