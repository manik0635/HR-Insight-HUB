import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  LayoutDashboard, Users, ShieldAlert, Award, 
  GraduationCap, Bot, User, Sun, Moon, LogOut, 
  Menu, X, Bell, FileText, Settings, BarChart2, MessageSquare,
  Calendar, ThumbsUp, Trophy
} from 'lucide-react';

export default function Layout({ children, activePage, setActivePage }) {
  const { user, theme, toggleTheme, logout } = useContext(AppContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifDropdown, setNotifDropdown] = useState(false);

  const navigation = [
    { name: 'Dashboard', icon: LayoutDashboard, page: 'dashboard' },
    { name: 'Messages', icon: MessageSquare, page: 'messages' },
    { name: 'Employees', icon: Users, page: 'employees' },
    { name: 'Gap Analysis', icon: ShieldAlert, page: 'gap-analysis' },
    { name: 'Role Analysis', icon: Award, page: 'role-analysis' },
    { name: 'Rewards', icon: Trophy, page: 'rewards' },
    { name: 'Recruitment', icon: FileText, page: 'recruitment' },
    { name: 'Training Portal', icon: GraduationCap, page: 'training' },
    { name: 'Leave Management', icon: Calendar, page: 'leave' },
    { name: 'AI HR Chatbot', icon: Bot, page: 'chatbot' },
    { name: 'Settings', icon: Settings, page: 'settings' }
  ];

  const handleLogout = () => {
    logout();
    setActivePage('home');
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-corporate-dark text-corporate-text' : 'bg-corporate-lightBg text-corporate-lightText'}`}>
      
      {/* Mobile Top Bar */}
      <header className={`md:hidden flex items-center justify-between px-4 py-3 border-b ${theme === 'dark' ? 'bg-corporate-surface border-corporate-border' : 'bg-corporate-lightSurface border-corporate-lightBorder'}`}>
        <div className="flex items-center space-x-2">
          <div className="bg-gradient-to-br from-[#8B5CF6] to-[#F97316] text-white p-1.5 rounded-lg shadow-sm">
            <BarChart2 size={18} />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-[#1E1E1E] dark:text-white">HR Insight</span>
        </div>
        <div className="flex items-center space-x-3">
          <button onClick={toggleTheme} className="p-1.5 rounded-lg hover:bg-opacity-10 hover:bg-gray-400">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setSidebarOpen(true)} className="p-1.5 rounded-lg hover:bg-opacity-10 hover:bg-gray-400">
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 flex flex-col border-r ${
        theme === 'dark' 
          ? 'bg-corporate-surface border-corporate-border' 
          : 'bg-corporate-lightSurface border-[#F3EBE5]'
      }`}>
        {/* Sidebar Header */}
        <div className="p-5 flex items-center justify-between border-b border-opacity-10 border-gray-400">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-[#8B5CF6] to-[#F97316] text-white p-2.5 rounded-xl shadow-md">
              <BarChart2 size={22} />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-serif font-black text-lg tracking-tight text-[#1E1E1E] dark:text-white leading-none">HR Insight</span>
              <span className="text-[9px] font-black uppercase tracking-widest text-[#8B5CF6] mt-0.5">HUB</span>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden p-1.5 rounded-lg hover:bg-opacity-10 hover:bg-gray-400">
            <X size={20} />
          </button>
        </div>

        {/* User profile card */}
        <div 
          onClick={() => { setActivePage('profile'); setSidebarOpen(false); }}
          className={`p-4 mx-4 mt-5 rounded-2xl flex items-center space-x-3 border cursor-pointer hover:scale-[1.01] hover:brightness-95 transition-all ${
            theme === 'dark' ? 'bg-corporate-dark border-corporate-border hover:bg-corporate-dark/80' : 'bg-[#FCF6F0] border-[#F3EBE5] hover:bg-[#FCF6F0]/80'
          }`}
        >
          <div className={`p-2.5 rounded-xl ${
            theme === 'dark' ? 'bg-corporate-blue bg-opacity-20 text-corporate-blue' : 'bg-[#8B5CF6]/10 text-[#8B5CF6]'
          }`}>
            <User size={20} />
          </div>
          <div className="truncate text-left">
            <h4 className="font-bold text-sm truncate">{user ? user.firstName : 'Admin'}</h4>
            <span className="text-xs text-gray-400 font-semibold">{user ? (user.role === 'Employee' ? 'Worker' : user.role) : 'Administrator'}</span>
          </div>
        </div>

        {/* Sidebar Links */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navigation.map(item => {
            const Icon = item.icon;
            const active = activePage === item.page;
            return (
              <button
                key={item.page}
                onClick={() => { setActivePage(item.page); setSidebarOpen(false); }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  active 
                    ? theme === 'dark'
                      ? 'bg-corporate-blue text-white shadow-md shadow-blue-500/10' 
                      : 'bg-gradient-to-r from-[#8B5CF6] to-[#F97316] text-white shadow-lg shadow-[#8B5CF6]/15 hover:scale-[1.01]' 
                    : theme === 'dark'
                      ? 'text-gray-400 hover:bg-corporate-dark hover:text-white'
                      : 'text-[#6E6E6E] hover:bg-[#FCF6F0] hover:text-[#1E1E1E]'
                }`}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom controls */}
        <div className="p-4 border-t border-opacity-10 border-gray-400 space-y-2">
          <button 
            onClick={toggleTheme} 
            className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              theme === 'dark' ? 'text-gray-400 hover:bg-corporate-dark hover:text-white' : 'text-[#6E6E6E] hover:bg-[#FCF6F0] hover:text-[#1E1E1E]'
            }`}
          >
            <div className="flex items-center space-x-3">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </div>
            <div className="w-8 h-4 bg-gray-300 dark:bg-gray-650 rounded-full relative p-0.5">
              <div className={`w-3 h-3 bg-white rounded-full transition-transform ${theme === 'dark' ? 'translate-x-4' : 'translate-x-0'}`}></div>
            </div>
          </button>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500 hover:bg-opacity-10 transition-colors"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="md:pl-64 flex flex-col min-h-screen">
        
        {/* Top Header Bar */}
        <header className={`hidden md:flex items-center justify-between px-8 py-5 border-b ${
          theme === 'dark' ? 'bg-corporate-surface border-corporate-border' : 'bg-corporate-lightSurface border-[#F3EBE5]'
        }`}>
          <div className="text-left">
            <h1 className="font-serif font-black text-2xl tracking-tight text-[#1E1E1E] dark:text-white">
              {activePage.charAt(0).toUpperCase() + activePage.slice(1).replace('-', ' ')}
            </h1>
            <p className="text-xs text-gray-400 font-semibold mt-0.5">Workforce intelligence & competency matching portal</p>
          </div>

          <div className="flex items-center space-x-4">
            {/* Quick Stats Indicator */}
            <div className={`flex items-center space-x-2 border px-3.5 py-1.5 rounded-xl shadow-xs ${
              theme === 'dark' 
                ? 'bg-corporate-blue bg-opacity-10 border-corporate-blue border-opacity-20 text-corporate-blue' 
                : 'bg-[#8B5CF6]/10 border-[#8B5CF6]/20 text-[#8B5CF6]'
            }`}>
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[10px] font-black uppercase tracking-wider">AI Engines Online</span>
            </div>

            {/* Notifications toggle */}
            <div className="relative">
              <button 
                onClick={() => setNotifDropdown(!notifDropdown)}
                className={`p-2 rounded-xl border relative transition-colors ${
                  theme === 'dark' ? 'border-corporate-border hover:bg-corporate-dark' : 'border-[#F3EBE5] bg-white hover:bg-corporate-lightBg text-[#1E1E1E]'
                }`}
              >
                <Bell size={18} />
                <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-red-500 border border-white"></span>
              </button>
              
              {notifDropdown && (
                <div className={`absolute right-0 mt-2 w-80 rounded-2xl shadow-xl border overflow-hidden z-50 ${
                  theme === 'dark' ? 'bg-corporate-surface border-corporate-border' : 'bg-corporate-lightSurface border-[#F3EBE5]'
                }`}>
                  <div className="px-4 py-3 border-b border-opacity-10 border-gray-400 flex items-center justify-between">
                    <h4 className="font-bold text-sm">System Notifications</h4>
                    <span className={`text-xs hover:underline cursor-pointer ${theme === 'dark' ? 'text-corporate-blue' : 'text-[#8B5CF6]'}`}>Mark read</span>
                  </div>
                  <div className="max-h-60 overflow-y-auto divide-y divide-opacity-10 divide-gray-400 text-left">
                    <div className="p-3.5 hover:bg-opacity-5 hover:bg-gray-400">
                      <p className="text-xs font-bold">New Course Assigned</p>
                      <p className="text-[11px] text-gray-400 mt-1">HR assigned 'React 19 Deep Dive' to Manik Tyagi to bridge technical gaps.</p>
                    </div>
                    <div className="p-3.5 hover:bg-opacity-5 hover:bg-gray-400">
                      <p className="text-xs font-bold">High Attrition Risk Alert</p>
                      <p className="text-[11px] text-gray-400 mt-1">Key developer Manik Tyagi has high retention risk (42%) due to compensation benchmarking.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* User Profile display */}
            <div className={`flex items-center space-x-3 pl-4 border-l ${theme === 'dark' ? 'border-corporate-border' : 'border-[#F3EBE5]'}`}>
              <div className={`w-10 h-10 rounded-xl font-display font-black text-sm flex items-center justify-center ${
                theme === 'dark' ? 'bg-corporate-blue bg-opacity-15 text-corporate-blue' : 'bg-[#8B5CF6]/15 text-[#8B5CF6]'
              }`}>
                {user ? user.firstName.charAt(0) : 'A'}
              </div>
              <div className="text-left">
                <p className="text-sm font-black leading-none text-[#1E1E1E] dark:text-white">{user ? `${user.firstName} ${user.lastName}` : 'Admin'}</p>
                <span className={`text-[9.5px] font-black tracking-wider uppercase mt-1 inline-block ${
                  theme === 'dark' ? 'text-corporate-blue' : 'text-[#8B5CF6]'
                }`}>{user ? (user.role === 'Employee' ? 'Worker' : user.role) : 'Administrator'}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content viewport Container */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>

    </div>
  );
}
