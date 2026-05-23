import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, Clock, CheckCircle2, XCircle, AlertCircle, 
  Search, RotateCcw, PlusCircle, Check, X, Sparkles, User, FileText, BarChart
} from 'lucide-react';

export default function Leave() {
  const { authFetch, user: currentUser, theme } = useContext(AppContext);
  
  // Navigation tabs: 'leave-list' (default), 'apply', 'my-leave', 'entitlements', 'assign'
  const [activeTab, setActiveTab] = useState('leave-list');
  
  // Database datasets
  const [leaves, setLeaves] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [entitlements, setEntitlements] = useState([]);
  
  // Loading & notifications states
  const [loading, setLoading] = useState(true);
  const [entitlementsLoading, setEntitlementsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Current worker's profile
  const [myProfile, setMyProfile] = useState(null);

  // Search filters state (for Leave List tab)
  const [filterFromDate, setFilterFromDate] = useState('2026-01-01');
  const [filterToDate, setFilterToDate] = useState('2026-12-31');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [filterEmployeeName, setFilterEmployeeName] = useState('');

  // Apply Leave form state
  const [applyForm, setApplyForm] = useState({
    leaveType: 'Annual',
    startDate: '',
    endDate: '',
    days: 0,
    comments: ''
  });

  // Assign Leave form state (HR/Admin only)
  const [assignForm, setAssignForm] = useState({
    employeeId: '',
    leaveType: 'Annual',
    startDate: '',
    endDate: '',
    days: 0,
    comments: ''
  });

  const isHR = currentUser?.role === 'HR' || currentUser?.role === 'Admin';
  
  const surfaceClass = theme === 'dark' 
    ? 'bg-corporate-surface border-corporate-border text-white' 
    : 'bg-corporate-lightSurface border-corporate-lightBorder text-[#1E1E1E]';

  const cardClass = theme === 'dark'
    ? 'bg-corporate-dark border-corporate-border'
    : 'bg-corporate-lightBg border-[#F3EBE5]';

  const inputClass = theme === 'dark'
    ? 'bg-corporate-dark border-corporate-border text-white focus:border-corporate-blue'
    : 'bg-white border-[#F3EBE5] text-[#1E1E1E] focus:border-[#8B5CF6]';

  // Fetch initial datasets
  const fetchData = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const empRes = await authFetch('/employees');
      if (empRes.success) {
        setEmployees(empRes.data);
        
        // Match current logged in user to their employee profile
        if (currentUser && currentUser.role === 'Employee') {
          const profile = empRes.data.find(emp => emp.userId === currentUser.id);
          setMyProfile(profile);
          if (profile) {
            fetchEntitlements(profile._id);
          }
        } else if (empRes.data.length > 0) {
          // Default selector for Assign form
          setAssignForm(prev => ({ ...prev, employeeId: empRes.data[0]._id }));
        }
      }

      await fetchLeaveList();
    } catch (err) {
      setErrorMsg('Failed to query organizational databases.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch leaves with current filters
  const fetchLeaveList = async () => {
    try {
      let query = `?fromDate=${filterFromDate}&toDate=${filterToDate}`;
      if (filterStatus !== 'all') query += `&status=${filterStatus}`;
      if (filterType !== 'all') query += `&leaveType=${filterType}`;
      if (filterEmployeeName.trim() !== '') query += `&employeeName=${encodeURIComponent(filterEmployeeName)}`;

      const res = await authFetch(`/leaves${query}`);
      if (res.success) {
        setLeaves(res.data);
      }
    } catch (err) {
      setErrorMsg('Failed to pull leave roster records.');
    }
  };

  // Fetch entitlements for a specific employee
  const fetchEntitlements = async (empId) => {
    if (!empId) return;
    setEntitlementsLoading(true);
    try {
      const res = await authFetch(`/leaves/entitlements/${empId}`);
      if (res.success) {
        setEntitlements(res.entitlements);
      }
    } catch (err) {
      console.error('Error loading leave balances:', err);
    } finally {
      setEntitlementsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentUser]);

  // Execute database search filter changes
  const handleSearch = (e) => {
    e.preventDefault();
    fetchLeaveList();
  };

  // Reset database search filters
  const handleResetFilters = () => {
    setFilterFromDate('2026-01-01');
    setFilterToDate('2026-12-31');
    setFilterStatus('all');
    setFilterType('all');
    setFilterEmployeeName('');
    setTimeout(() => fetchLeaveList(), 50);
  };

  // Apply Date Difference calculations dynamically
  const calculateDays = (start, end) => {
    if (!start || !end) return 0;
    const sDate = new Date(start);
    const eDate = new Date(end);
    if (eDate < sDate) return 0;
    const diffTime = Math.abs(eDate - sDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // Inclusive of final day
  };

  // Form input changes for Apply Leave
  const handleApplyChange = (e) => {
    const { name, value } = e.target;
    setApplyForm(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'startDate' || name === 'endDate') {
        updated.days = calculateDays(updated.startDate, updated.endDate);
      }
      return updated;
    });
  };

  // Form input changes for Assign Leave
  const handleAssignChange = (e) => {
    const { name, value } = e.target;
    setAssignForm(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'startDate' || name === 'endDate') {
        updated.days = calculateDays(updated.startDate, updated.endDate);
      }
      return updated;
    });
  };

  // Submit Apply Leave Request
  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (applyForm.days <= 0) {
      setErrorMsg('Invalid timeline select. End Date must occur after or on Start Date.');
      return;
    }

    try {
      const res = await authFetch('/leaves', {
        method: 'POST',
        body: JSON.stringify(applyForm)
      });

      if (res.success) {
        setSuccessMsg('🎉 Leave request submitted successfully! Pending HR appraisal.');
        setApplyForm({
          leaveType: 'Annual',
          startDate: '',
          endDate: '',
          days: 0,
          comments: ''
        });
        fetchLeaveList();
        if (myProfile) fetchEntitlements(myProfile._id);
        setActiveTab('my-leave');
        setTimeout(() => setSuccessMsg(''), 5000);
      } else {
        setErrorMsg(res.message || 'Failed to file leave application.');
      }
    } catch (err) {
      setErrorMsg('Connection error filing leave request.');
    }
  };

  // Submit Assign Leave (Managers only)
  const handleAssignSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!assignForm.employeeId) {
      setErrorMsg('Please select a target employee.');
      return;
    }
    if (assignForm.days <= 0) {
      setErrorMsg('Invalid timeline. End Date must be after or on Start Date.');
      return;
    }

    try {
      const res = await authFetch('/leaves', {
        method: 'POST',
        body: JSON.stringify({
          ...assignForm,
          status: 'Approved' // Direct manager allocation is pre-approved
        })
      });

      if (res.success) {
        setSuccessMsg(`🎉 Successfully assigned ${assignForm.days} days of ${assignForm.leaveType} leave! Worker notified.`);
        setAssignForm(prev => ({
          ...prev,
          startDate: '',
          endDate: '',
          days: 0,
          comments: ''
        }));
        fetchLeaveList();
        setActiveTab('leave-list');
        setTimeout(() => setSuccessMsg(''), 5000);
      } else {
        setErrorMsg(res.message || 'Failed to assign leave.');
      }
    } catch (err) {
      setErrorMsg('API connection error.');
    }
  };

  // Update Leave Status (Approve/Reject/Cancel)
  const handleUpdateStatus = async (id, status) => {
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await authFetch(`/leaves/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ status })
      });

      if (res.success) {
        setSuccessMsg(`👍 Leave request successfully ${status.toLowerCase()}ed.`);
        fetchLeaveList();
        if (myProfile) fetchEntitlements(myProfile._id);
        setTimeout(() => setSuccessMsg(''), 4000);
      } else {
        setErrorMsg(res.message || 'Action unsuccessful.');
      }
    } catch (err) {
      setErrorMsg('Could not commit status update.');
    }
  };

  return (
    <div className="space-y-6 pb-10">
      
      {/* Dynamic Header Tab Pill Deck */}
      <div className={`p-4 rounded-3xl border flex flex-wrap gap-2 items-center ${surfaceClass}`}>
        <button
          onClick={() => setActiveTab('leave-list')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'leave-list'
              ? theme === 'dark'
                ? 'bg-corporate-blue text-white shadow-md'
                : 'bg-gradient-to-r from-[#8B5CF6] to-[#F97316] text-white shadow-lg shadow-[#8B5CF6]/15'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          Leave List
        </button>
        <button
          onClick={() => setActiveTab('apply')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'apply'
              ? theme === 'dark'
                ? 'bg-corporate-blue text-white shadow-md'
                : 'bg-gradient-to-r from-[#8B5CF6] to-[#F97316] text-white shadow-lg shadow-[#8B5CF6]/15'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          Apply Leave
        </button>
        <button
          onClick={() => {
            setActiveTab('my-leave');
            if (myProfile) fetchEntitlements(myProfile._id);
          }}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'my-leave'
              ? theme === 'dark'
                ? 'bg-corporate-blue text-white shadow-md'
                : 'bg-gradient-to-r from-[#8B5CF6] to-[#F97316] text-white shadow-lg shadow-[#8B5CF6]/15'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          My Leave
        </button>
        <button
          onClick={() => {
            setActiveTab('entitlements');
            if (myProfile) fetchEntitlements(myProfile._id);
          }}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'entitlements'
              ? theme === 'dark'
                ? 'bg-corporate-blue text-white shadow-md'
                : 'bg-gradient-to-r from-[#8B5CF6] to-[#F97316] text-white shadow-lg shadow-[#8B5CF6]/15'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          Entitlements
        </button>
        {isHR && (
          <button
            onClick={() => setActiveTab('assign')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'assign'
                ? theme === 'dark'
                  ? 'bg-corporate-blue text-white shadow-md'
                  : 'bg-gradient-to-r from-[#8B5CF6] to-[#F97316] text-white shadow-lg shadow-[#8B5CF6]/15'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            Assign Leave
          </button>
        )}
      </div>

      {/* Global Alerts Feed */}
      {successMsg && (
        <motion.div 
          initial={{ opacity: 0, y: -5 }} 
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-2xl border border-green-500/20 bg-green-500/5 text-center text-xs text-green-500"
        >
          {successMsg}
        </motion.div>
      )}
      {errorMsg && (
        <div className="p-4 rounded-2xl border border-red-500/20 bg-red-500/5 text-center text-xs text-red-500">
          {errorMsg}
        </div>
      )}

      {/* Tab Area Decoders */}
      <div className="space-y-6">

        {/* 1. LEAVE LIST TAB */}
        {activeTab === 'leave-list' && (
          <div className="space-y-6">
            
            {/* Search Filter Card */}
            <div className={`p-6 rounded-3xl border ${surfaceClass}`}>
              <h3 className="font-bold text-xs text-gray-400 uppercase tracking-wider mb-4">Search Filters</h3>
              
              <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] text-gray-400 font-bold block">From Date</label>
                  <input
                    type="date"
                    value={filterFromDate}
                    onChange={e => setFilterFromDate(e.target.value)}
                    className={`w-full px-3.5 py-2.5 border rounded-2xl focus:outline-none focus:ring-1 focus:ring-corporate-blue ${inputClass}`}
                  />
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] text-gray-400 font-bold block">To Date</label>
                  <input
                    type="date"
                    value={filterToDate}
                    onChange={e => setFilterToDate(e.target.value)}
                    className={`w-full px-3.5 py-2.5 border rounded-2xl focus:outline-none focus:ring-1 focus:ring-corporate-blue ${inputClass}`}
                  />
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] text-gray-400 font-bold block">Show Leave with Status</label>
                  <select
                    value={filterStatus}
                    onChange={e => setFilterStatus(e.target.value)}
                    className={`w-full px-3.5 py-2.5 border rounded-2xl focus:outline-none ${inputClass}`}
                  >
                    <option value="all">-- Select --</option>
                    <option value="Pending Approval">Pending Approval</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] text-gray-400 font-bold block">Leave Type</label>
                  <select
                    value={filterType}
                    onChange={e => setFilterType(e.target.value)}
                    className={`w-full px-3.5 py-2.5 border rounded-2xl focus:outline-none ${inputClass}`}
                  >
                    <option value="all">-- Select --</option>
                    <option value="Annual">Annual</option>
                    <option value="Casual">Casual</option>
                    <option value="Sick">Sick</option>
                    <option value="Maternity">Maternity</option>
                    <option value="Paternity">Paternity</option>
                    <option value="LWP">LWP</option>
                  </select>
                </div>

                {isHR && (
                  <div className="space-y-1.5 text-left sm:col-span-2">
                    <label className="text-[10px] text-gray-400 font-bold block">Employee Name</label>
                    <div className="relative">
                      <Search className="absolute left-3.5 top-3 text-gray-400" size={15} />
                      <input
                        type="text"
                        value={filterEmployeeName}
                        onChange={e => setFilterEmployeeName(e.target.value)}
                        placeholder="Type employee name..."
                        className={`w-full pl-10 pr-4 py-2.5 border rounded-2xl focus:outline-none ${inputClass}`}
                      />
                    </div>
                  </div>
                )}

                <div className={`flex items-end justify-end gap-2.5 pt-4 ${isHR ? 'sm:col-span-2' : 'sm:col-span-4'}`}>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className={`px-4 py-2.5 border rounded-2xl font-bold flex items-center gap-1.5 transition ${
                      theme === 'dark'
                        ? 'border-corporate-border hover:bg-corporate-dark'
                        : 'border-[#F3EBE5] bg-white hover:bg-corporate-lightBg text-[#6E6E6E]'
                    }`}
                  >
                    <RotateCcw size={13} /> Reset
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-corporate-blue hover:bg-blue-600 text-white rounded-2xl font-bold shadow-md shadow-blue-500/10 transition flex items-center gap-1.5"
                  >
                    Search
                  </button>
                </div>
              </form>
            </div>

            {/* Results Grid Table */}
            <div className={`p-6 rounded-3xl border space-y-4 ${surfaceClass}`}>
              <div className="flex justify-between items-center pb-2 border-b border-opacity-10 border-gray-400">
                <h3 className="font-bold text-xs text-corporate-blue uppercase tracking-wider">Leave Records List</h3>
                <span className="text-[10px] text-gray-400">Total Found: {leaves.length} records</span>
              </div>

              {loading ? (
                <div className="text-center py-10 text-xs text-gray-400 animate-pulse">Retrieving leave directory databases...</div>
              ) : leaves.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-opacity-10 border-gray-400 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                        <th className="pb-3 pl-2">Date (Timeline)</th>
                        <th className="pb-3">Employee Name</th>
                        <th className="pb-3">Leave Type</th>
                        <th className="pb-3">Duration (Days)</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3 max-w-[200px] hidden md:table-cell">Comments / Reason</th>
                        <th className="pb-3 text-right pr-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-opacity-5 divide-gray-400">
                      {leaves.map((l) => {
                        let statusColor = 'bg-red-500/10 text-red-400';
                        if (l.status === 'Approved') statusColor = 'bg-green-500/10 text-green-500';
                        else if (l.status === 'Pending Approval') statusColor = 'bg-amber-500/10 text-amber-500';
                        else if (l.status === 'Cancelled') statusColor = 'bg-slate-500/10 text-slate-400';

                        const formattedStart = new Date(l.startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
                        const formattedEnd = new Date(l.endDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

                        const isPending = l.status === 'Pending Approval';
                        const isOwnLeave = myProfile && l.employeeId === myProfile._id;

                        return (
                          <tr key={l._id} className="hover:bg-opacity-5 hover:bg-gray-400 transition-colors">
                            <td className="py-3.5 pl-2 font-semibold">
                              {formattedStart === formattedEnd ? formattedStart : `${formattedStart} - ${formattedEnd}`}
                            </td>
                            <td className="py-3.5 font-bold">
                              {l.firstName} {l.lastName}
                            </td>
                            <td className="py-3.5">
                              <span className="px-2 py-0.5 rounded bg-corporate-blue/10 text-corporate-blue font-semibold text-[10px]">
                                {l.leaveType}
                              </span>
                            </td>
                            <td className="py-3.5 font-mono font-semibold">{l.days} {l.days === 1 ? 'day' : 'days'}</td>
                            <td className="py-3.5">
                              <span className={`px-2 py-1 rounded-lg text-[9px] font-bold ${statusColor}`}>
                                {l.status}
                              </span>
                            </td>
                            <td className="py-3.5 max-w-[200px] text-gray-400 truncate hidden md:table-cell" title={l.comments}>
                              {l.comments || <em className="opacity-50">No reason stated</em>}
                            </td>
                            <td className="py-3.5 text-right pr-2">
                              {isPending && isHR && (
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    onClick={() => handleUpdateStatus(l._id, 'Approved')}
                                    className="p-1 rounded bg-green-500/15 hover:bg-green-500/30 text-green-500 transition"
                                    title="Approve Leave"
                                  >
                                    <Check size={14} />
                                  </button>
                                  <button
                                    onClick={() => handleUpdateStatus(l._id, 'Rejected')}
                                    className="p-1 rounded bg-red-500/15 hover:bg-red-500/30 text-red-500 transition"
                                    title="Reject Leave"
                                  >
                                    <X size={14} />
                                  </button>
                                </div>
                              )}
                              {isPending && !isHR && isOwnLeave && (
                                <button
                                  onClick={() => handleUpdateStatus(l._id, 'Cancelled')}
                                  className="px-2.5 py-1 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold text-[9px] transition"
                                >
                                  Cancel Request
                                </button>
                              )}
                              {!isPending && (
                                <span className="text-[10px] text-gray-400 opacity-60">Completed</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-14 rounded-2xl border border-dashed border-opacity-10 border-gray-400 bg-opacity-5 bg-gray-400">
                  <Calendar className="mx-auto text-gray-400 mb-2 opacity-50" size={32} />
                  <p className="text-xs text-gray-400">No leave records match the specified query filters.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 2. APPLY LEAVE TAB */}
        {activeTab === 'apply' && (
          <div className="max-w-xl mx-auto">
            <div className={`p-6 rounded-3xl border space-y-6 ${surfaceClass}`}>
              <div className="border-b border-opacity-10 border-gray-400 pb-4 text-left">
                <h3 className="font-bold text-sm text-corporate-blue flex items-center gap-1.5">
                  <PlusCircle size={16} /> File New Leave Application
                </h3>
                <p className="text-[11px] text-gray-400 mt-1">Specify leave duration, category, and remarks for appraisal.</p>
              </div>

              <form onSubmit={handleApplySubmit} className="space-y-4 text-xs text-left">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-400 font-bold block">Leave Type</label>
                  <select
                    name="leaveType"
                    value={applyForm.leaveType}
                    onChange={handleApplyChange}
                    className={`w-full px-3.5 py-2.5 border rounded-2xl focus:outline-none ${inputClass}`}
                  >
                    <option value="Annual">Annual Leave</option>
                    <option value="Casual">Casual Leave</option>
                    <option value="Sick">Sick Leave</option>
                    <option value="Maternity">Maternity Leave</option>
                    <option value="Paternity">Paternity Leave</option>
                    <option value="LWP">Leave Without Pay (LWP)</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-gray-400 font-bold block">Start Date</label>
                    <input
                      type="date"
                      name="startDate"
                      required
                      value={applyForm.startDate}
                      onChange={handleApplyChange}
                      className={`w-full px-3.5 py-2.5 border rounded-2xl focus:outline-none ${inputClass}`}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-gray-400 font-bold block">End Date</label>
                    <input
                      type="date"
                      name="endDate"
                      required
                      value={applyForm.endDate}
                      onChange={handleApplyChange}
                      className={`w-full px-3.5 py-2.5 border rounded-2xl focus:outline-none ${inputClass}`}
                    />
                  </div>
                </div>

                {applyForm.days > 0 && (
                  <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }} 
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-3.5 rounded-xl border border-corporate-blue/20 bg-corporate-blue/5 flex items-center justify-between text-corporate-blue text-xs font-semibold"
                  >
                    <span>Computed Duration:</span>
                    <span className="font-bold font-mono">{applyForm.days} {applyForm.days === 1 ? 'Calendar Day' : 'Calendar Days'}</span>
                  </motion.div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-400 font-bold block">Comments / Reason</label>
                  <textarea
                    name="comments"
                    rows="3"
                    value={applyForm.comments}
                    onChange={handleApplyChange}
                    placeholder="Provide specific notes regarding leave reason..."
                    className={`w-full px-3.5 py-2.5 border rounded-2xl focus:outline-none ${inputClass}`}
                  />
                </div>

                <div className="pt-4 border-t border-opacity-10 border-gray-400 flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-corporate-blue hover:bg-blue-600 text-white rounded-2xl font-bold shadow-md shadow-blue-500/10 transition flex items-center gap-1.5"
                  >
                    File Application
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* 3. MY LEAVE TAB */}
        {activeTab === 'my-leave' && (
          <div className="space-y-6">
            <div className={`p-6 rounded-3xl border space-y-4 ${surfaceClass}`}>
              <div className="flex justify-between items-center pb-2 border-b border-opacity-10 border-gray-400">
                <h3 className="font-bold text-xs text-corporate-blue uppercase tracking-wider">My Leave Request History</h3>
                <span className="text-[10px] text-gray-400">{myProfile ? `${myProfile.firstName} ${myProfile.lastName}` : 'Employee'}</span>
              </div>

              {loading ? (
                <div className="text-center py-10 text-xs text-gray-400 animate-pulse">Running alignment matrices...</div>
              ) : leaves.filter(l => myProfile && l.employeeId === myProfile._id).length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-opacity-10 border-gray-400 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                        <th className="pb-3 pl-2">Timeline</th>
                        <th className="pb-3">Leave Type</th>
                        <th className="pb-3">Duration</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3 max-w-[250px] hidden md:table-cell">Remarks</th>
                        <th className="pb-3 text-right pr-2">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-opacity-5 divide-gray-400">
                      {leaves
                        .filter(l => myProfile && l.employeeId === myProfile._id)
                        .map((l) => {
                          let statusColor = 'bg-red-500/10 text-red-400';
                          if (l.status === 'Approved') statusColor = 'bg-green-500/10 text-green-500';
                          else if (l.status === 'Pending Approval') statusColor = 'bg-amber-500/10 text-amber-500';
                          else if (l.status === 'Cancelled') statusColor = 'bg-slate-500/10 text-slate-400';

                          const formattedStart = new Date(l.startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
                          const formattedEnd = new Date(l.endDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

                          const isPending = l.status === 'Pending Approval';

                          return (
                            <tr key={l._id} className="hover:bg-opacity-5 hover:bg-gray-400 transition-colors">
                              <td className="py-3.5 pl-2 font-semibold">
                                {formattedStart === formattedEnd ? formattedStart : `${formattedStart} - ${formattedEnd}`}
                              </td>
                              <td className="py-3.5">
                                <span className="px-2 py-0.5 rounded bg-corporate-blue/10 text-corporate-blue font-semibold text-[10px]">
                                  {l.leaveType}
                                </span>
                              </td>
                              <td className="py-3.5 font-mono font-semibold">{l.days} {l.days === 1 ? 'day' : 'days'}</td>
                              <td className="py-3.5">
                                <span className={`px-2 py-1 rounded-lg text-[9px] font-bold ${statusColor}`}>
                                  {l.status}
                                </span>
                              </td>
                              <td className="py-3.5 max-w-[250px] text-gray-400 truncate hidden md:table-cell">
                                {l.comments || <em className="opacity-50">None specified</em>}
                              </td>
                              <td className="py-3.5 text-right pr-2">
                                {isPending ? (
                                  <button
                                    onClick={() => handleUpdateStatus(l._id, 'Cancelled')}
                                    className="px-2.5 py-1 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold text-[9px] transition"
                                  >
                                    Cancel
                                  </button>
                                ) : (
                                  <span className="text-[10px] text-gray-400 opacity-60">Locked</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-14 rounded-2xl border border-dashed border-opacity-10 border-gray-400 bg-opacity-5 bg-gray-400">
                  <Calendar className="mx-auto text-gray-400 mb-2 opacity-50" size={32} />
                  <p className="text-xs text-gray-400">You have no active or archived leave applications in this directory.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. ENTITLEMENTS TAB */}
        {activeTab === 'entitlements' && (
          <div className="space-y-6">
            <div className={`p-6 rounded-3xl border space-y-6 ${surfaceClass}`}>
              <div className="flex justify-between items-center pb-2 border-b border-opacity-10 border-gray-400">
                <div>
                  <h3 className="font-bold text-xs text-corporate-blue uppercase tracking-wider">Leave Balance Entitlements</h3>
                  <p className="text-[10px] text-gray-400 mt-0.5">Custom gauges showing remaining days out of total annual allocations.</p>
                </div>
                <span className="text-[10px] text-gray-400">{myProfile ? `${myProfile.firstName} ${myProfile.lastName}` : 'Employee'}</span>
              </div>

              {entitlementsLoading ? (
                <div className="text-center py-14 text-xs text-gray-400 animate-pulse">Running metrics analytics...</div>
              ) : entitlements.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
                  {entitlements.map(ent => {
                    const pct = Math.min(100, Math.round((ent.remaining / ent.allocated) * 100));
                    
                    // Circular SVG Gauge Calculations
                    const r = 30;
                    const circ = 2 * Math.PI * r;
                    const offset = circ - (pct / 100) * circ;

                    let strokeColor = 'stroke-green-500';
                    let textClass = 'text-green-500';
                    if (pct < 30) {
                      strokeColor = 'stroke-red-500';
                      textClass = 'text-red-500';
                    } else if (pct < 70) {
                      strokeColor = 'stroke-amber-500';
                      textClass = 'text-amber-500';
                    }

                    return (
                      <div key={ent.leaveType} className={`p-4 rounded-2xl border text-center flex flex-col items-center justify-between gap-4 ${cardClass}`}>
                        <div className="space-y-1">
                          <h4 className="font-bold text-xs">{ent.leaveType} Leave</h4>
                          <span className="text-[9px] text-gray-400 uppercase tracking-widest font-black block">Entitlement</span>
                        </div>

                        {/* Circular ring gauge */}
                        <div className="relative w-16 h-16 flex items-center justify-center">
                          <svg className="w-full h-full transform -rotate-90">
                            <circle
                              cx="32"
                              cy="32"
                              r={r}
                              className="stroke-gray-400 stroke-[4] opacity-20 fill-transparent"
                            />
                            <motion.circle
                              cx="32"
                              cy="32"
                              r={r}
                              className={`${strokeColor} stroke-[4] fill-transparent`}
                              strokeDasharray={circ}
                              initial={{ strokeDashoffset: circ }}
                              animate={{ strokeDashoffset: offset }}
                              transition={{ duration: 1, ease: 'easeOut' }}
                            />
                          </svg>
                          <span className="absolute font-mono font-bold text-xs">{pct}%</span>
                        </div>

                        <div className="space-y-0.5">
                          <span className="text-sm font-black block">{ent.remaining} / {ent.allocated}</span>
                          <span className="text-[9px] text-gray-400 font-bold block">Days Remaining</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-14 text-xs text-gray-400">
                  <AlertCircle className="mx-auto text-gray-400 mb-2 opacity-50" size={32} />
                  No leave entitlements mapping found. Please contact your HR administrator.
                </div>
              )}
            </div>
          </div>
        )}

        {/* 5. ASSIGN LEAVE TAB (HR/ADMIN ONLY) */}
        {activeTab === 'assign' && isHR && (
          <div className="max-w-xl mx-auto">
            <div className={`p-6 rounded-3xl border space-y-6 ${surfaceClass}`}>
              <div className="border-b border-opacity-10 border-gray-400 pb-4 text-left">
                <h3 className="font-bold text-sm text-corporate-blue flex items-center gap-1.5">
                  <User size={16} /> Assign Employee Leave
                </h3>
                <p className="text-[11px] text-gray-400 mt-1">Directly allocate pre-approved leave for any internal workforce member.</p>
              </div>

              <form onSubmit={handleAssignSubmit} className="space-y-4 text-xs text-left">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-400 font-bold block">Select Employee</label>
                  <select
                    name="employeeId"
                    value={assignForm.employeeId}
                    onChange={handleAssignChange}
                    className={`w-full px-3.5 py-2.5 border rounded-2xl focus:outline-none ${inputClass}`}
                  >
                    {employees.map(emp => (
                      <option key={emp._id} value={emp._id}>
                        {emp.firstName} {emp.lastName} ({emp.currentRole})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-400 font-bold block">Leave Type</label>
                  <select
                    name="leaveType"
                    value={assignForm.leaveType}
                    onChange={handleAssignChange}
                    className={`w-full px-3.5 py-2.5 border rounded-2xl focus:outline-none ${inputClass}`}
                  >
                    <option value="Annual">Annual Leave</option>
                    <option value="Casual">Casual Leave</option>
                    <option value="Sick">Sick Leave</option>
                    <option value="Maternity">Maternity Leave</option>
                    <option value="Paternity">Paternity Leave</option>
                    <option value="LWP">Leave Without Pay (LWP)</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-gray-400 font-bold block">Start Date</label>
                    <input
                      type="date"
                      name="startDate"
                      required
                      value={assignForm.startDate}
                      onChange={handleAssignChange}
                      className={`w-full px-3.5 py-2.5 border rounded-2xl focus:outline-none ${inputClass}`}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-gray-400 font-bold block">End Date</label>
                    <input
                      type="date"
                      name="endDate"
                      required
                      value={assignForm.endDate}
                      onChange={handleAssignChange}
                      className={`w-full px-3.5 py-2.5 border rounded-2xl focus:outline-none ${inputClass}`}
                    />
                  </div>
                </div>

                {assignForm.days > 0 && (
                  <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }} 
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-3.5 rounded-xl border border-corporate-blue/20 bg-corporate-blue/5 flex items-center justify-between text-corporate-blue text-xs font-semibold"
                  >
                    <span>Duration Assigned:</span>
                    <span className="font-bold font-mono">{assignForm.days} {assignForm.days === 1 ? 'Calendar Day' : 'Calendar Days'}</span>
                  </motion.div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-400 font-bold block">Administrative Remarks</label>
                  <textarea
                    name="comments"
                    rows="3"
                    value={assignForm.comments}
                    onChange={handleAssignChange}
                    placeholder="Provide notes or reasons for direct leave allocation..."
                    className={`w-full px-3.5 py-2.5 border rounded-2xl focus:outline-none ${inputClass}`}
                  />
                </div>

                <div className="pt-4 border-t border-opacity-10 border-gray-400 flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-corporate-blue hover:bg-blue-600 text-white rounded-2xl font-bold shadow-md shadow-blue-500/10 transition flex items-center gap-1.5"
                  >
                    Assign Leave Allocation
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
