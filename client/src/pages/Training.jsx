import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, Award, PlayCircle, PlusCircle, CheckCircle, Clock, 
  ChevronRight, Sparkles, User, Settings, Info, AlertCircle, X, Check
} from 'lucide-react';

export default function Training() {
  const { authFetch, user: currentUser, theme } = useContext(AppContext);
  const [trainings, setTrainings] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [myEmpProfile, setMyEmpProfile] = useState(null);
  
  // Assign modal state
  const [assignModal, setAssignModal] = useState(false);
  const [selectedTrainingId, setSelectedTrainingId] = useState('');
  const [selectedEmpId, setSelectedEmpId] = useState('');

  // Course progress adjuster modal state
  const [adjustModal, setAdjustModal] = useState(false);
  const [adjustTraining, setAdjustTraining] = useState(null);
  const [adjustProgressValue, setAdjustProgressValue] = useState(0);

  const [notifMsg, setNotifMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const fetchTrainingData = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const trainRes = await authFetch('/training');
      const empRes = await authFetch('/employees');

      if (trainRes.success && empRes.success) {
        setTrainings(trainRes.data);
        setEmployees(empRes.data);

        // For employee viewport, find linked profile
        if (currentUser && currentUser.role === 'Employee') {
          const profile = empRes.data.find(emp => emp.userId === currentUser.id);
          setMyEmpProfile(profile);
        }

        if (trainRes.data.length > 0) setSelectedTrainingId(trainRes.data[0]._id);
        if (empRes.data.length > 0) setSelectedEmpId(empRes.data[0]._id);
      }
    } catch (err) {
      setErrorMsg('Connection failed.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrainingData();
  }, [currentUser]);

  const handleAssignTraining = async (e) => {
    e.preventDefault();
    if (!selectedTrainingId || !selectedEmpId) return;
    setErrorMsg('');
    setNotifMsg('');

    try {
      const res = await authFetch('/training/assign', {
        method: 'POST',
        body: JSON.stringify({
          employeeId: selectedEmpId,
          trainingId: selectedTrainingId
        })
      });

      if (res.success) {
        setAssignModal(false);
        setNotifMsg('🎉 Course assigned successfully! Worker notified.');
        fetchTrainingData();
        setTimeout(() => setNotifMsg(''), 4000);
      } else {
        setErrorMsg(res.message || 'Course already assigned to this worker.');
      }
    } catch (err) {
      setErrorMsg('API error.');
    }
  };

  const handleOpenProgressAdjuster = (training, currentProgress) => {
    setAdjustTraining(training);
    setAdjustProgressValue(currentProgress);
    setAdjustModal(true);
  };

  const handleCommitProgress = async () => {
    if (!adjustTraining) return;
    setErrorMsg('');
    setNotifMsg('');

    try {
      const res = await authFetch('/training/progress', {
        method: 'POST',
        body: JSON.stringify({
          trainingId: adjustTraining._id,
          progress: adjustProgressValue
        })
      });

      if (res.success) {
        setAdjustModal(false);
        if (adjustProgressValue >= 100) {
          setNotifMsg('🎉 Course 100% completed! Core skills upgraded inside profile!');
        } else {
          setNotifMsg('👍 Training course progress committed successfully.');
        }
        fetchTrainingData();
        setTimeout(() => setNotifMsg(''), 5000);
      } else {
        setErrorMsg(res.message || 'Failed to update progress.');
      }
    } catch (err) {
      setErrorMsg('API failure.');
    }
  };

  const isHR = currentUser?.role === 'HR' || currentUser?.role === 'Admin';
  const surfaceClass = theme === 'dark' 
    ? 'bg-corporate-surface border-corporate-border' 
    : 'bg-corporate-lightSurface border-corporate-lightBorder';

  const cardClass = theme === 'dark'
    ? 'bg-corporate-dark border-corporate-border'
    : 'bg-corporate-lightBg border-corporate-lightBorder';

  // Get employee name helper
  const getEmpName = (id) => {
    const emp = employees.find(e => e._id === id);
    return emp ? `${emp.firstName} ${emp.lastName}` : 'Worker';
  };

  return (
    <div className="space-y-6 pb-10">
      
      {/* Page Header */}
      <div className={`p-6 rounded-3xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${surfaceClass}`}>
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            Learning & Development Portal <Sparkles className="text-corporate-blue animate-pulse" size={18} />
          </h2>
          <p className="text-xs text-gray-400 mt-1">Acquire certifications, track course progressions, and auto-upgrade skills directory.</p>
        </div>
        {isHR && (
          <button 
            onClick={() => setAssignModal(true)}
            className="px-4 py-2.5 bg-corporate-blue hover:bg-blue-600 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-500/15 transition flex items-center gap-1.5 self-start"
          >
            <PlusCircle size={14} /> Assign Learning Path
          </button>
        )}
      </div>

      {notifMsg && (
        <motion.div 
          initial={{ opacity: 0, y: -5 }} 
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl border border-green-500/20 bg-green-500/5 text-center text-xs text-green-400"
        >
          {notifMsg}
        </motion.div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-center text-xs text-red-400">
          {errorMsg}
        </div>
      )}

      {loading ? (
        <div className="space-y-6 animate-pulse">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(n => (
              <div key={n} className="h-48 bg-gray-400 bg-opacity-20 rounded-2xl"></div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          
          {/* Employee Viewport: My Enrolled Paths */}
          {!isHR && (
            <div className="space-y-4">
              <h3 className="font-bold text-xs text-gray-400 tracking-wider uppercase pl-1">My Upskilling Tracks</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {myEmpProfile ? (
                  trainings.filter(t => t.assignedEmployees.some(emp => emp.employeeId === myEmpProfile._id)).length > 0 ? (
                    trainings.filter(t => t.assignedEmployees.some(emp => emp.employeeId === myEmpProfile._id)).map(course => {
                      const assignment = course.assignedEmployees.find(emp => emp.employeeId === myEmpProfile._id);
                      const prog = assignment ? assignment.progress : 0;
                      const completed = assignment ? assignment.completed : false;

                      return (
                        <div 
                          key={course._id}
                          className={`p-5 rounded-2xl border flex flex-col justify-between gap-5 ${surfaceClass}`}
                        >
                          <div className="space-y-2">
                            <div className="flex justify-between items-start gap-3">
                              <h4 className="font-bold text-sm text-corporate-blue leading-snug">{course.title}</h4>
                              {completed ? (
                                <span className="bg-green-500/10 text-green-500 text-[9px] font-extrabold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                  <CheckCircle size={10} /> Certified
                                </span>
                              ) : (
                                <span className="bg-amber-500/10 text-amber-500 text-[9px] font-extrabold px-1.5 py-0.5 rounded flex items-center gap-0.5 animate-pulse">
                                  In Progress
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-400 line-clamp-2">{course.description}</p>
                            
                            <div className="flex flex-wrap gap-1 pt-1.5">
                              {course.skillsTargeted.map(s => (
                                <span key={s} className="text-[9px] bg-corporate-blue/10 text-corporate-blue px-1.5 py-0.5 rounded">
                                  +{s}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-3 pt-3 border-t border-opacity-10 border-gray-400">
                            <div className="flex justify-between text-xs font-semibold">
                              <span className="text-gray-400">Course Progress</span>
                              <span className="text-corporate-blue font-mono">{prog}%</span>
                            </div>
                            <div className="w-full bg-gray-400 bg-opacity-20 h-2 rounded-full overflow-hidden">
                              <div className="h-full bg-corporate-blue transition-all" style={{ width: `${prog}%` }}></div>
                            </div>

                            {!completed && (
                              <button
                                onClick={() => handleOpenProgressAdjuster(course, prog)}
                                className="w-full py-2 bg-corporate-blue hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 mt-2 shadow-md shadow-blue-500/10"
                              >
                                <PlayCircle size={13} /> Update Progress
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="col-span-2 text-center py-14 rounded-2xl border border-dashed border-opacity-20 border-gray-400 bg-gray-400/5 text-xs text-gray-400">
                      <GraduationCap className="mx-auto text-gray-400 mb-2 opacity-50" size={32} />
                      You have not been assigned any upskilling courses by HR yet.
                    </div>
                  )
                ) : (
                  <div className="col-span-2 text-center py-10 text-xs text-gray-400">
                    Linked employee record not detected.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Core Catalog Directory (Visible to all) */}
          <div className="space-y-4">
            <h3 className="font-bold text-xs text-gray-400 tracking-wider uppercase pl-1">Organizational Course Catalog</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {trainings.map(course => (
                <div 
                  key={course._id}
                  className={`p-5 rounded-2xl border flex flex-col justify-between gap-5 ${surfaceClass}`}
                >
                  <div className="space-y-2">
                    <h4 className="font-bold text-xs text-corporate-blue leading-snug line-clamp-1">{course.title}</h4>
                    <p className="text-[11px] text-gray-400 line-clamp-2">{course.description}</p>
                    <p className="text-[10px] text-gray-400 font-mono">Duration: {course.durationHours} hours</p>
                    
                    <div className="flex flex-wrap gap-1 pt-1">
                      {course.skillsTargeted.map(s => (
                        <span key={s} className="text-[9px] bg-gray-400 bg-opacity-10 text-gray-400 px-1.5 py-0.5 rounded">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {isHR && (
                    <div className="pt-3 border-t border-opacity-10 border-gray-400 space-y-2.5">
                      <span className="text-[9px] text-gray-400 font-extrabold uppercase block tracking-wider">Enrolled Workforce</span>
                      
                      <div className="space-y-1.5 max-h-24 overflow-y-auto pr-1 text-[10px]">
                        {course.assignedEmployees.length > 0 ? (
                          course.assignedEmployees.map(assigned => (
                            <div key={assigned.employeeId} className="flex justify-between items-center text-xs p-1.5 rounded bg-gray-400 bg-opacity-5">
                              <span className="font-bold truncate max-w-[120px]">{getEmpName(assigned.employeeId)}</span>
                              <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold ${
                                assigned.completed ? 'bg-green-500/10 text-green-500' : 'bg-corporate-blue/10 text-corporate-blue'
                              }`}>
                                {assigned.progress}%
                              </span>
                            </div>
                          ))
                        ) : (
                          <span className="text-[10px] text-gray-400 block">No workers enrolled.</span>
                        )}
                      </div>
                    </div>
                  )}

                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ASSIGN TRAINING PATH MODAL */}
      <AnimatePresence>
        {assignModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-60 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className={`w-full max-w-sm rounded-3xl border p-5 space-y-4 shadow-2xl relative ${surfaceClass}`}
            >
              
              <div className="flex justify-between items-center border-b border-opacity-10 border-gray-400 pb-2">
                <h4 className="font-bold text-xs text-gray-400 uppercase tracking-wider">Assign Learning Path</h4>
                <button onClick={() => setAssignModal(false)} className="p-1 rounded-lg hover:bg-gray-400 hover:bg-opacity-10">
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleAssignTraining} className="space-y-4 text-xs">
                
                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-400 font-bold block">Select Course</label>
                  <select
                    value={selectedTrainingId}
                    onChange={e => setSelectedTrainingId(e.target.value)}
                    className={`w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-corporate-blue ${
                      theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                    }`}
                  >
                    {trainings.map(t => (
                      <option key={t._id} value={t._id}>{t.title}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-400 font-bold block">Target Worker</label>
                  <select
                    value={selectedEmpId}
                    onChange={e => setSelectedEmpId(e.target.value)}
                    className={`w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-corporate-blue ${
                      theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                    }`}
                  >
                    {employees.map(e => (
                      <option key={e._id} value={e._id}>{e.firstName} {e.lastName} ({e.currentRole})</option>
                    ))}
                  </select>
                </div>

                <div className="pt-3 border-t border-opacity-10 border-gray-400 flex justify-end gap-2 text-[10px]">
                  <button 
                    type="button"
                    onClick={() => setAssignModal(false)}
                    className={`px-3 py-1.5 border rounded-lg font-bold hover:bg-opacity-5 hover:bg-gray-400 ${
                      theme === 'dark' ? 'border-corporate-border' : 'border-corporate-lightBorder'
                    }`}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-3 py-1.5 bg-corporate-blue text-white rounded-lg font-bold hover:bg-blue-600 transition"
                  >
                    Enroll Employee
                  </button>
                </div>

              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PROGRESS ADJUSTER MODAL (EMPLOYEE SIDE) */}
      <AnimatePresence>
        {adjustModal && adjustTraining && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-60 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className={`w-full max-w-sm rounded-3xl border p-5 space-y-4 shadow-2xl relative ${surfaceClass}`}
            >
              
              <div className="flex justify-between items-center border-b border-opacity-10 border-gray-400 pb-2">
                <h4 className="font-bold text-xs text-gray-400 uppercase tracking-wider">Update Progression</h4>
                <button onClick={() => setAdjustModal(false)} className="p-1 rounded-lg hover:bg-gray-400 hover:bg-opacity-10">
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <p>Track your development inside <strong>{adjustTraining.title}</strong>.</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <label className="text-gray-400 font-bold">New Progress Level</label>
                    <span className="text-corporate-blue font-mono font-bold">{adjustProgressValue}%</span>
                  </div>
                  
                  <input 
                    type="range"
                    min="0"
                    max="100"
                    value={adjustProgressValue}
                    onChange={e => setAdjustProgressValue(Number(e.target.value))}
                    className="w-full h-1.5 bg-gray-400 bg-opacity-20 rounded-lg appearance-none cursor-pointer accent-corporate-blue"
                  />
                  
                  {adjustProgressValue >= 100 && (
                    <div className="flex items-center gap-1.5 p-2.5 rounded-xl border border-green-500/20 bg-green-500/5 text-green-500 text-[10px] font-semibold leading-normal">
                      <Award size={15} className="flex-shrink-0 animate-bounce" />
                      <span>Notice: Reaching 100% will immediately up-level target skills in your talent profile.</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-opacity-10 border-gray-400 flex justify-end gap-2 text-[10px]">
                <button 
                  onClick={() => setAdjustModal(false)}
                  className={`px-3 py-1.5 border rounded-lg font-bold hover:bg-opacity-5 hover:bg-gray-400 ${
                    theme === 'dark' ? 'border-corporate-border' : 'border-corporate-lightBorder'
                  }`}
                >
                  Cancel
                </button>
                <button 
                  onClick={handleCommitProgress}
                  className="px-3 py-1.5 bg-corporate-blue text-white rounded-lg font-bold hover:bg-blue-600 transition"
                >
                  Commit Milestone
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
