import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, User, Mail, Phone, MapPin, Calendar,
  Edit, Check, AlertCircle, X, Download, ShieldAlert, RefreshCw
} from 'lucide-react';
import { jsPDF } from 'jspdf';

export default function Profile() {
  const { theme, user, authFetch } = useContext(AppContext);

  // Raw employee profile state loaded from server
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  // Edit form states
  const [editPhone, setEditPhone] = useState('');
  const [editLocation, setEditLocation] = useState('');

  // Fetch linked employee profile from server
  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await authFetch('/employees');
      if (res && res.success && res.data) {
        // Find employee linked to active user ID
        const matched = res.data.find(emp => emp.userId === user?.id);
        if (matched) {
          setEmployee(matched);
          setEditPhone(matched.phone || '+91 98765 43210');
          setEditLocation(matched.location || 'Noida, India (Hybrid)');
        }
      }
    } catch (err) {
      console.error('Error fetching employee profile:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [user]);

  // Derived dynamic profile details based on active account
  const getProfileData = () => {
    const defaults = {
      firstName: user?.firstName || 'System',
      lastName: user?.lastName || 'Admin',
      currentRole: user?.role === 'Admin' ? 'System Administrator' : user?.role === 'HR' ? 'HR Director' : 'Senior Specialist',
      department: user?.role === 'Admin' ? 'Operations' : user?.role === 'HR' ? 'Human Resources' : 'Engineering',
      manager: user?.role === 'Admin' ? 'Board of Directors' : 'CEO Office',
      email: user?.email || 'admin@hrinsight.com',
      phone: '+91 98765 43210',
      location: 'Noida, India (Hybrid)',
      joiningDate: '15 August 2023',
      baseSalary: '$120,000 p.a.',
      bonus: 'Up to 15%',
      stockOptions: '2,500 units',
      healthInsurance: 'Premium Tier (Self + Family)',
      ldCover: '$1,500 / year'
    };

    // Overlay database values if employee profile is found
    if (employee) {
      const isManik = employee.firstName === 'Manik';
      const isPriya = employee.firstName === 'Priya';
      const isDevendra = employee.firstName === 'Devendra';

      return {
        firstName: employee.firstName,
        lastName: employee.lastName,
        currentRole: employee.currentRole,
        department: isManik ? 'Engineering / Frontend' : isPriya ? 'Product Management' : isDevendra ? 'Engineering / Backend' : 'Operations',
        manager: isManik ? 'Devendra Sharma (Engineering Manager)' : isPriya ? 'Aditya Roy (VP of Product)' : isDevendra ? 'Alice Johnson (Director of Eng)' : 'HR Directorate',
        email: user?.email || employee.email || 'user@hrinsight.com',
        phone: employee.phone || (isManik ? '+91 98765 43210' : isPriya ? '+91 98765 12345' : isDevendra ? '+91 98765 56789' : '+1 (555) 123-4567'),
        location: employee.location || (isManik ? 'Noida, India (Hybrid)' : isPriya ? 'Bangalore, India (Remote)' : isDevendra ? 'Delhi, India (On-site)' : 'San Francisco, CA (Hybrid)'),
        joiningDate: isManik ? '15 August 2024' : isPriya ? '10 January 2023' : isDevendra ? '01 June 2020' : '05 November 2024',
        baseSalary: isManik ? '$85,000 p.a.' : isPriya ? '$110,000 p.a.' : isDevendra ? '$140,000 p.a.' : '$95,000 p.a.',
        bonus: isManik ? 'Up to 10%' : isPriya ? 'Up to 15%' : isDevendra ? 'Up to 20%' : 'Up to 12%',
        stockOptions: isManik ? '1,200 units' : isPriya ? '2,000 units' : isDevendra ? '4,500 units' : '1,500 units',
        healthInsurance: isPriya ? 'Platinum Tier (Self + Family)' : 'Premium Tier (Self + Family)',
        ldCover: isManik ? '$1,000 / year' : isPriya ? '$1,500 / year' : isDevendra ? '$2,000 / year' : '$1,200 / year'
      };
    }

    return defaults;
  };

  const profileData = getProfileData();
  const initials = `${profileData.firstName.charAt(0)}${profileData.lastName.charAt(0)}`.toUpperCase();

  // Save profile updates to backend
  const handleSaveChanges = async (e) => {
    e.preventDefault();
    if (!employee) {
      // Mock update if no backend employee record is registered (e.g. system administrator)
      setSuccessMsg('Profile updated successfully (Sandbox Mode).');
      setEditOpen(false);
      setTimeout(() => setSuccessMsg(null), 3000);
      return;
    }

    setSaveLoading(true);
    setErrorMsg(null);
    try {
      const res = await authFetch(`/employees/${employee._id}`, {
        method: 'PUT',
        body: JSON.stringify({
          phone: editPhone,
          location: editLocation
        })
      });

      if (res && res.success) {
        setEmployee(prev => ({
          ...prev,
          phone: editPhone,
          location: editLocation
        }));
        setSuccessMsg('Profile details updated successfully!');
        setEditOpen(false);
        setTimeout(() => setSuccessMsg(null), 3000);
      } else {
        setErrorMsg(res?.message || 'Failed to update profile. Please try again.');
      }
    } catch (err) {
      console.error('Error saving profile modifications:', err);
      setErrorMsg('A connection error occurred. Please try again.');
    } finally {
      setSaveLoading(false);
    }
  };

  // Compile and trigger download of dynamic compensation letter in premium vector PDF format
  const handleDownloadLetter = () => {
    const doc = new jsPDF();
    
    // Setup visual styles - luxurious deep royal midnight purple header block
    doc.setFillColor(37, 14, 70); 
    doc.rect(0, 0, 210, 40, 'F');
    
    // Title header
    doc.setTextColor(255, 255, 255);
    doc.setFont('times', 'bold');
    doc.setFontSize(22);
    doc.text("INNOVA SOLUTIONS PVT LTD", 105, 18, { align: 'center' });
    
    doc.setFont('times', 'italic');
    doc.setFontSize(10);
    doc.text("Official Compensation & Benefits Statement", 105, 28, { align: 'center' });
    
    // Reset text color to elegant charcoal black
    doc.setTextColor(30, 30, 30);
    
    // Metadata block
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(`Date: May 23, 2026`, 20, 55);
    
    doc.setFont('helvetica', 'bold');
    doc.text("EMPLOYEE STATEMENT PARTICULARS", 20, 68);
    doc.setLineWidth(0.5);
    doc.setDrawColor(220, 220, 220);
    doc.line(20, 71, 190, 71);
    
    doc.setFont('helvetica', 'normal');
    doc.text("Employee Name:", 20, 80);
    doc.setFont('helvetica', 'bold');
    doc.text(`${profileData.firstName} ${profileData.lastName}`, 60, 80);
    
    doc.setFont('helvetica', 'normal');
    doc.text("Current Position:", 20, 88);
    doc.setFont('helvetica', 'bold');
    doc.text(`${profileData.currentRole}`, 60, 88);
    
    doc.setFont('helvetica', 'normal');
    doc.text("Department:", 20, 96);
    doc.setFont('helvetica', 'bold');
    doc.text(`${profileData.department}`, 60, 96);
    
    doc.setFont('helvetica', 'normal');
    doc.text("Date of Joining:", 20, 104);
    doc.setFont('helvetica', 'bold');
    doc.text(`${profileData.joiningDate}`, 60, 104);
    
    // Body greeting
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(`Dear ${profileData.firstName},`, 20, 118);
    
    doc.text("This official letter serves to summarize your annual compensation structure, performance riders,", 20, 126);
    doc.text("and organizational benefits allocated with Innova Solutions Pvt Ltd for the active fiscal period.", 20, 132);
    
    // Section I: Compensation details
    doc.setFont('helvetica', 'bold');
    doc.text("I. COMPENSATION STRUCTURE DISPATCH", 20, 146);
    doc.line(20, 149, 190, 149);
    
    doc.setFont('helvetica', 'normal');
    doc.text("- Annual Base Salary Indexed:", 20, 158);
    doc.setFont('helvetica', 'bold');
    doc.text(`${profileData.baseSalary}`, 85, 158);
    
    doc.setFont('helvetica', 'normal');
    doc.text("- Variable / Bonus Component:", 20, 166);
    doc.setFont('helvetica', 'bold');
    doc.text(`${profileData.bonus}`, 85, 166);
    
    doc.setFont('helvetica', 'normal');
    doc.text("- Stock Options (ESOP Allocation):", 20, 174);
    doc.setFont('helvetica', 'bold');
    doc.text(`${profileData.stockOptions}`, 85, 174);
    
    // Section II: Benefits summary
    doc.setFont('helvetica', 'bold');
    doc.text("II. SYSTEM BENEFITS & COVERAGE COVER", 20, 188);
    doc.line(20, 191, 190, 191);
    
    doc.setFont('helvetica', 'normal');
    doc.text("- Group Health Insurance:", 20, 200);
    doc.setFont('helvetica', 'bold');
    doc.text(`${profileData.healthInsurance}`, 85, 200);
    
    doc.setFont('helvetica', 'normal');
    doc.text("- Learning & Development Cover:", 20, 208);
    doc.setFont('helvetica', 'bold');
    doc.text(`${profileData.ldCover}`, 85, 208);
    
    // Section III: Administrative info
    doc.setFont('helvetica', 'bold');
    doc.text("III. OPERATIONS & COMPLIANCE PARAMS", 20, 222);
    doc.line(20, 225, 190, 225);
    
    doc.setFont('helvetica', 'normal');
    doc.text("Reporting Supervisor:", 20, 234);
    doc.setFont('helvetica', 'bold');
    doc.text(`${profileData.manager}`, 65, 234);
    
    doc.setFont('helvetica', 'normal');
    doc.text("Corporate Registered Email:", 20, 242);
    doc.setFont('helvetica', 'bold');
    doc.text(`${profileData.email}`, 65, 242);
    
    doc.setFont('helvetica', 'normal');
    doc.text("Assigned Work Location:", 20, 250);
    doc.setFont('helvetica', 'bold');
    doc.text(`${profileData.location}`, 65, 250);
    
    // Closing signature
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.text("If you have any questions regarding your payroll processing or equity allocations, please contact the HR operations desk.", 20, 265);
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text("Sincerely,", 20, 276);
    doc.text("HR Operations Directorate", 20, 284);
    doc.setFont('helvetica', 'normal');
    doc.text("Innova Solutions Group Pvt Ltd", 20, 290);
    
    // Save generated PDF
    doc.save(`${profileData.firstName}_${profileData.lastName}_Compensation_Summary.pdf`);
  };

  return (
    <div className="max-w-5xl mx-auto pb-12 text-left">
      
      {/* Title Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-serif font-black tracking-tight text-[#1E1E1E] dark:text-white">
          My Profile
        </h2>
        <p className="text-xs text-gray-400 font-semibold mt-1">Manage your professional identity and view benefits.</p>
      </div>

      {/* Success Banner Alert */}
      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center space-x-3 text-xs font-semibold"
          >
            <div className="p-1 rounded-full bg-emerald-500/15 text-emerald-600">
              <Check size={16} className="stroke-[2.5]" />
            </div>
            <span>{successMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Hero Profile Banner Card */}
      <div className={`rounded-3xl border overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.02)] mb-8 ${
        theme === 'dark' ? 'bg-corporate-surface border-corporate-border' : 'bg-white border-[#F3EBE5]'
      }`}>
        {/* Banner colored block */}
        <div className="h-36 bg-gradient-to-r from-[#8B5CF6] to-[#F97316] dark:from-[#250E46] dark:to-[#3F1404] relative">
          <div className="absolute inset-0 bg-black/10"></div>
        </div>

        {/* Info overlap block */}
        <div className="relative px-6 pb-6 pt-16 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Avatar overlap */}
          <div className={`w-24 h-24 rounded-full border-4 font-display font-black text-3xl text-white flex items-center justify-center shadow-md absolute -top-12 left-6 bg-gradient-to-br from-[#8B5CF6] to-[#F97316] ${
            theme === 'dark' ? 'border-corporate-surface' : 'border-white'
          }`}>
            {initials}
          </div>

          {/* User Name & Details */}
          <div className="pl-0 md:pl-28 text-left mt-2 md:mt-0">
            <h3 className="font-serif font-black text-xl text-[#1E1E1E] dark:text-white">
              {profileData.firstName} {profileData.lastName}
            </h3>
            <p className="text-xs text-gray-400 font-bold mt-1 uppercase tracking-wider">
              {profileData.currentRole}
            </p>
          </div>

          {/* Edit Profile Action */}
          <button
            onClick={() => setEditOpen(true)}
            className="md:self-center shrink-0 px-6 py-2.5 rounded-full text-xs font-black transition-all flex items-center gap-2 bg-[#1E1E1E] dark:bg-white text-white dark:text-[#1E1E1E] hover:brightness-105 active:scale-95 shadow-sm"
          >
            <Edit size={13} />
            <span>Edit Profile</span>
          </button>

        </div>
      </div>

      {/* 2. Grid split details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Column 1: About Card */}
        <div className={`rounded-3xl border p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] ${
          theme === 'dark' ? 'bg-corporate-surface border-corporate-border' : 'bg-white border-[#F3EBE5]'
        }`}>
          <h4 className="font-serif font-black text-lg text-[#1E1E1E] dark:text-white mb-6 border-b border-opacity-10 border-gray-400 pb-3">
            About
          </h4>

          <div className="space-y-5">
            {/* Dept */}
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-500 shrink-0">
                <Briefcase size={16} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-black uppercase text-gray-400 tracking-wider">Department</span>
                <span className="text-xs font-bold text-[#1E1E1E] dark:text-gray-200 mt-0.5">{profileData.department}</span>
              </div>
            </div>

            {/* Manager */}
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500 shrink-0">
                <User size={16} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-black uppercase text-gray-400 tracking-wider">Reporting Manager</span>
                <span className="text-xs font-bold text-[#1E1E1E] dark:text-gray-200 mt-0.5">{profileData.manager}</span>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-teal-500/10 text-teal-500 shrink-0">
                <Mail size={16} />
              </div>
              <div className="flex flex-col text-left truncate">
                <span className="text-[9px] font-black uppercase text-gray-400 tracking-wider">Email</span>
                <span className="text-xs font-bold text-[#1E1E1E] dark:text-gray-200 mt-0.5 truncate">{profileData.email}</span>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-500 shrink-0">
                <Phone size={16} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-black uppercase text-gray-400 tracking-wider">Phone</span>
                <span className="text-xs font-bold text-[#1E1E1E] dark:text-gray-200 mt-0.5">{profileData.phone}</span>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-red-500/10 text-red-500 shrink-0">
                <MapPin size={16} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-black uppercase text-gray-400 tracking-wider">Location</span>
                <span className="text-xs font-bold text-[#1E1E1E] dark:text-gray-200 mt-0.5">{profileData.location}</span>
              </div>
            </div>

            {/* Joining Date */}
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-orange-500/10 text-orange-500 shrink-0">
                <Calendar size={16} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-black uppercase text-gray-400 tracking-wider">Date of Joining</span>
                <span className="text-xs font-bold text-[#1E1E1E] dark:text-gray-200 mt-0.5">{profileData.joiningDate}</span>
              </div>
            </div>

          </div>
        </div>

        {/* Column 2: Compensation Card */}
        <div className={`rounded-3xl border p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between ${
          theme === 'dark' ? 'bg-corporate-surface border-corporate-border' : 'bg-white border-[#F3EBE5]'
        }`}>
          <div className="w-full">
            <h4 className="font-serif font-black text-lg text-[#1E1E1E] dark:text-white mb-6 border-b border-opacity-10 border-gray-400 pb-3">
              Compensation & Benefits Summary
            </h4>

            <div className="space-y-4 text-xs font-semibold select-none">
              {/* Base Salary */}
              <div className="flex justify-between items-center py-2.5 border-b border-gray-100 dark:border-corporate-dark">
                <span className="text-gray-400">Base Salary</span>
                <span className="text-[#1E1E1E] dark:text-white font-black">{profileData.baseSalary}</span>
              </div>

              {/* Bonus */}
              <div className="flex justify-between items-center py-2.5 border-b border-gray-100 dark:border-corporate-dark">
                <span className="text-gray-400">Variable / Bonus Component</span>
                <span className="text-[#1E1E1E] dark:text-white font-black">{profileData.bonus}</span>
              </div>

              {/* Stocks */}
              <div className="flex justify-between items-center py-2.5 border-b border-gray-100 dark:border-corporate-dark">
                <span className="text-gray-400">Stock Options (ESOP)</span>
                <span className="text-[#1E1E1E] dark:text-white font-black">{profileData.stockOptions}</span>
              </div>

              {/* Health */}
              <div className="flex justify-between items-center py-2.5 border-b border-gray-100 dark:border-corporate-dark">
                <span className="text-gray-400">Health Insurance</span>
                <span className="text-[#1E1E1E] dark:text-white font-black">{profileData.healthInsurance}</span>
              </div>

              {/* L&D */}
              <div className="flex justify-between items-center py-2.5">
                <span className="text-gray-400">Learning & Development Cover</span>
                <span className="text-[#1E1E1E] dark:text-white font-black">{profileData.ldCover}</span>
              </div>
            </div>
          </div>

          {/* Download Action */}
          <button
            onClick={handleDownloadLetter}
            className={`w-full py-3.5 rounded-xl border font-black text-xs transition-all flex items-center justify-center gap-2 mt-8 ${
              theme === 'dark'
                ? 'bg-corporate-dark border-corporate-border hover:bg-gray-800 text-white'
                : 'bg-white border-gray-250 hover:bg-gray-50 text-[#1E1E1E]'
            }`}
          >
            <Download size={14} />
            <span>Download Compensation Letter</span>
          </button>
        </div>

      </div>

      {/* 3. Modal for Profile Modifications */}
      <AnimatePresence>
        {editOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            ></motion.div>

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className={`w-full max-w-md rounded-3xl border p-6 shadow-2xl relative z-10 overflow-hidden text-left ${
                theme === 'dark' ? 'bg-corporate-surface border-corporate-border' : 'bg-white border-[#F3EBE5]'
              }`}
            >
              {/* Close trigger */}
              <button
                onClick={() => setEditOpen(false)}
                className={`absolute right-4 top-4 p-1.5 rounded-lg transition-colors ${
                  theme === 'dark' ? 'hover:bg-corporate-dark text-gray-400' : 'hover:bg-gray-100 text-gray-500'
                }`}
              >
                <X size={16} />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-500">
                  <Edit size={20} />
                </div>
                <div>
                  <h3 className="font-serif font-black text-lg text-[#1E1E1E] dark:text-white">Modify Profile Details</h3>
                  <p className="text-[10px] text-gray-400 font-semibold">Update contact credentials and geolocation.</p>
                </div>
              </div>

              {/* Error box */}
              {errorMsg && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 flex items-center space-x-2 text-xs font-semibold">
                  <AlertCircle size={14} />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Edit Form */}
              <form onSubmit={handleSaveChanges} className="space-y-4">
                {/* Phone */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Phone Number</label>
                  <input
                    type="text"
                    required
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className={`text-xs font-semibold p-3.5 rounded-xl border focus:outline-none focus:border-[#8B5CF6] transition-colors ${
                      theme === 'dark' 
                        ? 'bg-corporate-dark border-corporate-border text-white placeholder-gray-500' 
                        : 'bg-[#FCF6F0]/40 border-[#F3EBE5] text-[#1E1E1E] placeholder-gray-400'
                    }`}
                  />
                </div>

                {/* Location */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Location / Workspace</label>
                  <input
                    type="text"
                    required
                    value={editLocation}
                    onChange={(e) => setEditLocation(e.target.value)}
                    className={`text-xs font-semibold p-3.5 rounded-xl border focus:outline-none focus:border-[#8B5CF6] transition-colors ${
                      theme === 'dark' 
                        ? 'bg-corporate-dark border-corporate-border text-white placeholder-gray-500' 
                        : 'bg-[#FCF6F0]/40 border-[#F3EBE5] text-[#1E1E1E] placeholder-gray-400'
                    }`}
                  />
                </div>

                {/* Warning reminder */}
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 flex items-start space-x-2.5 text-[10px] font-semibold leading-relaxed">
                  <ShieldAlert size={14} className="shrink-0 mt-0.5 text-amber-500" />
                  <span>Only phone numbers and workspaces are self-editable. Please contact HR to modify compensation details or structural metrics.</span>
                </div>

                {/* Save */}
                <button
                  type="submit"
                  disabled={saveLoading}
                  className="w-full bg-gradient-to-r from-[#8B5CF6] to-[#F97316] text-white hover:brightness-105 active:scale-95 text-xs font-black py-3.5 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-sm mt-2"
                >
                  {saveLoading ? (
                    <RefreshCw size={14} className="animate-spin" />
                  ) : (
                    <span>Save Updates</span>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
