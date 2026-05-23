import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, Star, Users, Sparkles, Award, 
  Check, Heart, Info, Lock, ShieldAlert
} from 'lucide-react';

export default function Rewards() {
  const { theme, user } = useContext(AppContext);

  // Congratulate button state
  const [congratulated, setCongratulated] = useState(false);
  const [showHearts, setShowHearts] = useState(false);

  // Selected badge details state
  const [selectedBadge, setSelectedBadge] = useState(null);

  // Determine active employee details based on logged-in user
  const isManik = user?.firstName === 'Manik' || user?.email === 'maniktyagi79@gmail.com';
  const isPriya = user?.firstName === 'Priya' || user?.email === 'priya@hrinsight.com';
  const isDevendra = user?.firstName === 'Devendra' || user?.email === 'devendra@hrinsight.com';
  const isAdmin = user?.role === 'Admin' || user?.email === 'admin@hrinsight.com';

  // Badges catalog
  const badgesList = [
    {
      id: 'star',
      name: 'Star Performer',
      icon: Star,
      color: 'text-blue-500 bg-blue-500/10 border-blue-500/25',
      desc: 'Awarded for maintaining a quarterly performance rating above 4.5.',
      date: 'May 15, 2026',
      isUnlocked: isPriya || isAdmin // Priya has 4.8, Manik has 4.2, Devendra has 3.9
    },
    {
      id: 'team',
      name: 'Team Player',
      icon: Users,
      color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/25',
      desc: 'Recognizes outstanding collaboration, peer assistance, and team mentoring.',
      date: 'April 20, 2026',
      isUnlocked: isManik || isPriya || isDevendra || isAdmin // All seeded employees have this unlocked
    },
    {
      id: 'innovator',
      name: 'Innovator',
      icon: Sparkles,
      color: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/25',
      desc: 'Given to team members who successfully architect and ship new feature frameworks or UI/UX optimizations.',
      date: 'May 08, 2026',
      isUnlocked: isManik || isPriya || isDevendra || isAdmin // Seeded employees have shipped features
    },
    {
      id: 'leadership',
      name: 'Leadership',
      icon: Award,
      color: 'text-purple-500 bg-purple-500/10 border-purple-500/25',
      desc: 'Awarded for leading cross-departmental operations, L&D tracks, or managing high-impact engineering milestones.',
      date: 'March 12, 2026',
      isUnlocked: isPriya || isDevendra || isAdmin // Managers/Executives have this unlocked. Manik (Dev I) has it locked.
    }
  ];

  const handleCongratulate = () => {
    setCongratulated(true);
    setShowHearts(true);
    setTimeout(() => {
      setShowHearts(false);
    }, 3000);
  };

  return (
    <div className="max-w-5xl mx-auto pb-12 text-left select-none relative">
      
      {/* Title */}
      <div className="mb-8">
        <h2 className="text-2xl font-serif font-black tracking-tight text-[#1E1E1E] dark:text-white">
          Rewards & Recognition
        </h2>
        <p className="text-xs text-gray-400 font-semibold mt-1">Celebrate achievements and milestones</p>
      </div>

      {/* Confetti-style Floating Hearts overlay */}
      <AnimatePresence>
        {showHearts && (
          <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden flex items-center justify-center">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  opacity: 0, 
                  scale: 0.5,
                  x: 0, 
                  y: 100 
                }}
                animate={{ 
                  opacity: [0, 1, 1, 0], 
                  scale: [0.5, 1.2, 1, 0.8],
                  x: (Math.random() - 0.5) * 400, 
                  y: -250 - Math.random() * 200 
                }}
                transition={{ 
                  duration: 2.5, 
                  ease: 'easeOut',
                  delay: i * 0.1 
                }}
                className="absolute text-red-500"
              >
                <Heart size={28} fill="currentColor" />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        
        {/* Column 1: Employee of the Month Card */}
        <div className="rounded-3xl p-8 flex flex-col items-center justify-between text-center shadow-lg relative overflow-hidden bg-gradient-to-br from-[#8B5CF6] to-[#F97316] dark:from-[#250E46] dark:to-[#3F1404] dark:border dark:border-corporate-border/30 text-white min-h-[460px]">
          
          {/* Subtle background glow node */}
          <div className="absolute -right-24 -top-24 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none"></div>
          <div className="absolute -left-24 -bottom-24 w-64 h-64 rounded-full bg-yellow-500/5 blur-3xl pointer-events-none"></div>

          {/* Golden Trophy Icon */}
          <div className="space-y-1">
            <Trophy size={48} className="text-yellow-400 mx-auto animate-bounce filter drop-shadow-[0_4px_10px_rgba(234,179,8,0.3)]" />
            <h3 className="font-serif font-black text-xl tracking-tight text-white mt-3">
              Employee of the Month
            </h3>
          </div>

          {/* Winner Profile block */}
          <div className="my-6 space-y-4">
            {/* Pulsing avatar */}
            <div className="w-24 h-24 rounded-full border-4 border-yellow-400 bg-gradient-to-br from-[#8B5CF6] to-[#F97316] text-white flex items-center justify-center font-display font-black text-3xl mx-auto shadow-xl transform hover:scale-105 transition-all">
              PN
            </div>
            
            <div>
              <h4 className="font-serif font-black text-lg text-white">Priya Nair</h4>
              <p className="text-[10px] uppercase font-bold tracking-widest text-yellow-300 mt-1">Product Manager</p>
            </div>
          </div>

          {/* Citation citation */}
          <p className="text-xs font-semibold leading-relaxed text-blue-100 italic px-6 max-w-sm">
            "For outstanding contribution to the portal redesign and consistent client satisfaction over Q2."
          </p>

          {/* Congratulate Action Button */}
          <button
            onClick={handleCongratulate}
            disabled={congratulated}
            className={`w-full max-w-xs mt-8 py-3 rounded-full text-xs font-black transition-all flex items-center justify-center gap-2 shadow-md ${
              congratulated
                ? 'bg-emerald-500 text-white cursor-default'
                : 'bg-white hover:bg-gray-100 text-[#8B5CF6] active:scale-95'
            }`}
          >
            {congratulated ? (
              <>
                <Check size={14} className="stroke-[2.5]" />
                <span>Congratulated Priya! ❤️</span>
              </>
            ) : (
              <span>Congratulate Priya</span>
            )}
          </button>

        </div>

        {/* Column 2: My Badges Card */}
        <div className={`rounded-3xl border p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between ${
          theme === 'dark' ? 'bg-corporate-surface border-corporate-border' : 'bg-white border-[#F3EBE5]'
        }`}>
          
          <div className="w-full text-left">
            <h4 className="font-serif font-black text-lg text-[#1E1E1E] dark:text-white mb-6 border-b border-opacity-10 border-gray-400 pb-3">
              My Badges
            </h4>

            {/* Badges icons horizontal layout */}
            <div className="grid grid-cols-4 gap-4 py-2">
              {badgesList.map((badge) => {
                const BadgeIcon = badge.icon;
                const isSelected = selectedBadge?.id === badge.id;
                
                return (
                  <button
                    type="button"
                    key={badge.id}
                    onClick={() => setSelectedBadge(badge)}
                    className={`flex flex-col items-center gap-2 group transition-all focus:outline-none ${
                      badge.isUnlocked ? 'opacity-100' : 'opacity-40 hover:opacity-60'
                    }`}
                  >
                    {/* Badge Icon circle container */}
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center border transition-all ${
                      isSelected
                        ? 'scale-110 shadow-md ring-2 ring-[#8B5CF6]'
                        : 'group-hover:scale-105'
                    } ${
                      badge.isUnlocked 
                        ? badge.color
                        : 'text-gray-400 bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                    }`}>
                      {badge.isUnlocked ? (
                        <BadgeIcon size={22} className="stroke-[2.2]" />
                      ) : (
                        <Lock size={18} className="text-gray-400" />
                      )}
                    </div>

                    {/* Badge Label */}
                    <span className={`text-[9px] font-black text-center truncate w-full ${
                      isSelected ? 'text-[#8B5CF6] dark:text-[#F97316]' : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {badge.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Expanded Badge Details Section */}
          <div className="mt-8">
            <AnimatePresence mode="wait">
              {selectedBadge ? (
                <motion.div
                  key={selectedBadge.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`p-4 rounded-2xl border ${
                    selectedBadge.isUnlocked
                      ? theme === 'dark'
                        ? 'bg-corporate-dark border-corporate-border text-white'
                        : 'bg-[#FCF6F0]/30 border-[#F3EBE5]'
                      : 'bg-red-500/5 border-red-500/10'
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className={`p-1.5 rounded-full shrink-0 ${
                      selectedBadge.isUnlocked ? 'text-[#8B5CF6] dark:text-[#F97316]' : 'text-red-500'
                    }`}>
                      {selectedBadge.isUnlocked ? <Info size={16} /> : <ShieldAlert size={16} />}
                    </div>
                    <span className="text-xs font-black text-[#1E1E1E] dark:text-white">
                      {selectedBadge.name} — {selectedBadge.isUnlocked ? 'Unlocked 🎉' : 'Locked 🔒'}
                    </span>
                  </div>

                  <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed font-semibold pl-8 text-left">
                    {selectedBadge.desc}
                  </p>

                  {selectedBadge.isUnlocked ? (
                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider pl-8 mt-2.5 text-left">
                      Received on: {selectedBadge.date}
                    </p>
                  ) : (
                    <p className="text-[9px] text-red-400 font-bold uppercase tracking-wider pl-8 mt-2.5 text-left">
                      {selectedBadge.id === 'star' 
                        ? 'Unlock by maintaining a quarterly performance evaluation rating above 4.5.'
                        : 'Unlock by leading a cross-functional department milestone.'}
                    </p>
                  )}
                </motion.div>
              ) : (
                <div className={`p-5 text-center rounded-2xl border border-dashed ${
                  theme === 'dark' ? 'border-corporate-border text-gray-500' : 'border-gray-200 text-gray-400'
                }`}>
                  <Info size={20} className="mx-auto mb-2 text-gray-300 dark:text-gray-600" />
                  <p className="text-[10px] font-bold">Select any badge icon above to inspect award details.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>

    </div>
  );
}
