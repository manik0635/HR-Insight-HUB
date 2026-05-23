import React, { useContext, useState, useEffect, useRef } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Star, Pin, Phone, Video, MoreVertical, 
  Smile, Paperclip, Mic, Send, MessageSquare, Check, 
  CheckCheck, ArrowLeft, RefreshCw, StarOff
} from 'lucide-react';

export default function Messages() {
  const { theme, user } = useContext(AppContext);
  const chatEndRef = useRef(null);

  // Hardcoded premium mock chat threads matching the reference screenshot with Indian professional profiles
  const [chats, setChats] = useState([
    {
      id: 'megha',
      name: 'Meghna Iyer',
      role: 'Web dev, Django Guru',
      description: 'Z478 is aware and is waiting for instructions...',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
      status: 'active 34m ago',
      isOnline: false,
      pinned: true,
      starred: true,
      unread: true,
      messages: [
        { id: 1, sender: 'them', text: 'Hey Rohan, have you collaborated with Amit yet?', time: '10:30 AM', date: 'today' },
        { id: 2, sender: 'them', text: 'So... question. How long has server been unconscious?', time: '10:32 AM', date: 'today' },
        { id: 3, sender: 'me', text: 'Oh my god, Dev. The server is not working and it is showing some problem indication...', time: '10:34 AM', date: 'today' },
        { id: 4, sender: 'them', text: "Why fear when Dev is here... I've taught you well. You have the right instincts...", time: '10:35 AM', date: 'today' }
      ]
    },
    {
      id: 'boyz',
      name: 'The Chai Coders',
      role: 'DevOps & Infrastructure Group',
      description: 'kabir_d, aravind, rahul_sharma',
      avatar: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=150',
      status: 'aravind: sent a message • 34m',
      isOnline: true,
      pinned: true,
      starred: false,
      unread: true,
      messages: [
        { id: 1, sender: 'them', text: 'Server migration scheduled for midnight. Do not deploy!', time: '09:12 AM', date: 'today' },
        { id: 2, sender: 'them', text: 'aravind: Anyone reviewed the new API load metrics?', time: '10:15 AM', date: 'today' }
      ]
    },
    {
      id: 'siddharth',
      name: 'Siddharth Gupta',
      role: 'AI Research Scientist',
      description: 'Optimizing database neural layers...',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150',
      status: 'Sent you a message • 17h',
      isOnline: true,
      pinned: false,
      starred: true,
      unread: true,
      messages: [
        { id: 1, sender: 'them', text: 'Listen here, Manik. I require additional GPU nodes for my neural lattice.', time: 'Yesterday', date: 'yesterday' },
        { id: 2, sender: 'them', text: 'Do not ignore my request or the model training will fail!', time: 'Yesterday', date: 'yesterday' }
      ]
    },
    {
      id: 'gautam',
      name: 'Gautam Nair',
      role: 'Lead Commercial Pilot',
      description: 'Always ready for flight schedules...',
      avatar: 'https://images.unsplash.com/photo-1624561172888-ac93c696e10c?auto=format&fit=crop&q=80&w=150',
      status: 'The silence lmao • 20h',
      isOnline: false,
      pinned: false,
      starred: true,
      unread: false,
      messages: [
        { id: 1, sender: 'them', text: 'Hey pal, did you see the new flight rosters?', time: 'Yesterday', date: 'yesterday' },
        { id: 2, sender: 'me', text: 'Yeah Gautam, looks like you have a flight to Mumbai tomorrow.', time: 'Yesterday', date: 'yesterday' },
        { id: 3, sender: 'them', text: 'The silence lmao. Perfect, Mumbai is great!', time: 'Yesterday', date: 'yesterday' }
      ]
    },
    {
      id: 'harish',
      name: 'Harish Mehta',
      role: 'Senior Consultant & Advisor',
      description: 'Reviewing audit strategies...',
      avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=150',
      status: 'Active • 6m ago',
      isOnline: false,
      pinned: false,
      starred: false,
      unread: false,
      messages: [
        { id: 1, sender: 'them', text: 'Oh hello there, young fella. Do you need any assistance with the quarterly audit report?', time: '3:15 PM', date: 'today' }
      ]
    },
    {
      id: 'aditya',
      name: 'Aditya Verma',
      role: 'Chief Systems Architect',
      description: 'Resolving infrastructure blocks...',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
      status: 'Active • today',
      isOnline: true,
      pinned: false,
      starred: false,
      unread: false,
      messages: [
        { id: 1, sender: 'them', text: 'I have successfully migrated all legacy databases to the new cloud nodes. Success!', time: '4:20 PM', date: 'today' }
      ]
    },
    {
      id: 'chirag',
      name: 'Chirag Bhatt',
      role: 'L&D Coordinator & Trainer',
      description: 'Organizing the training schedules...',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150',
      status: 'Active • 5h ago',
      isOnline: false,
      pinned: false,
      starred: false,
      unread: false,
      messages: [
        { id: 1, sender: 'them', text: 'Oh hello, friends. I dropped my coffee on the laptop keyboard again. Oh, that is a disaster.', time: '1:10 PM', date: 'today' }
      ]
    },
    {
      id: 'chetan',
      name: 'Chetan Sharma',
      role: 'UI/UX Designer & Intern',
      description: 'Sketching new application frames...',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150',
      status: 'Active • today',
      isOnline: true,
      pinned: false,
      starred: true,
      unread: false,
      messages: [
        { id: 1, sender: 'them', text: 'Is there a bug in my React component? I think it broke the slider node!', time: '11:45 AM', date: 'today' }
      ]
    }
  ]);

  const [activeChatId, setActiveChatId] = useState('megha');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All'); // All, Starred, Unread
  const [inputText, setInputText] = useState('');
  const [typingStates, setTypingStates] = useState({}); // Track who is typing
  const [mobileChatView, setMobileChatView] = useState(false); // Mobile drill-down

  const activeChat = chats.find(c => c.id === activeChatId) || chats[0];

  // Auto-scroll to the bottom of the chat area
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat.messages, typingStates]);
  const getMockReply = (chatId, userMessage) => {
    const msg = (userMessage || '').toLowerCase();
    
    // Categorize intent
    let category = 'default';
    if (msg.includes('project') || msg.includes('status') || msg.includes('task') || msg.includes('progress') || msg.includes('work') || msg.includes('update') || msg.includes('deploy') || msg.includes('git') || msg.includes('branch') || msg.includes('code') || msg.includes('commit')) {
      category = 'project';
    } else if (msg.includes('company') || msg.includes('innova') || msg.includes('solutions') || msg.includes('corporate') || msg.includes('firm') || msg.includes('office')) {
      category = 'company';
    } else if (msg.includes('help') || msg.includes('assist') || msg.includes('support') || msg.includes('issue') || msg.includes('problem') || msg.includes('bug') || msg.includes('question') || msg.includes('need')) {
      category = 'help';
    } else if (msg.includes('break') || msg.includes('lunch') || msg.includes('tea') || msg.includes('chai') || msg.includes('coffee') || msg.includes('samosa') || msg.includes('food') || msg.includes('eat') || msg.includes('drink')) {
      category = 'break';
    }

    const responses = {
      megha: {
        project: "I'm currently wrapping up the new Django view controllers for our workforce analytics module on the dev branch. Z478 is stable, and I'll push the hotfixes for our core router by 4:00 PM today. Let me know if you need to review the pull request!",
        company: "Ah, Innova Solutions! Honestly, the work culture here is quite energetic, especially since we started implementing this premium AI-driven HRM platform. Management really encourages us to try modern front-end tech.",
        help: "No worries at all! If there's an issue with the Django endpoints or routing, just send me the error log. Or is it something about the local environment? I'll help you debug it.",
        break: "Oh, I am absolutely down for some masala chai! I've been staring at the Django middleware stack for three hours and my brain is starting to turn into mush. Let's meet at the 3rd floor cafeteria!",
        default: [
          "Understood. The new Django controllers are fully integrated.",
          "Z478 has processed that. What is the next instruction?",
          "Understood. I will push these hotfixes to the dev branch now.",
          "That is actually pretty cool. The new API endpoints are highly optimized now."
        ]
      },
      boyz: {
        project: "aravind: We have scheduled the database migration to the AWS cluster for midnight. Please do NOT merge or deploy any code changes after 9 PM. kabir_d: We also just ran an API load test, and response times are looking rock solid under 200ms.",
        company: "rahul_sharma: Innova Solutions infrastructure is scaled quite robustly now. We've modernized our CI/CD pipelines, making deployments incredibly smooth. It's a great setup to work on!",
        help: "kabir_d: Did you run into a deployment block or a container issue? Send over the docker-compose or Kubernetes logs, and the DevOps squad will look at it right away.",
        break: "aravind: That's our cue! The Chai Coders are always ready for a cutting chai session downstairs. Let's grab some hot samosas too; the migration prep is making us starve!",
        default: [
          "aravind: Understood. Standing by for infrastructure review.",
          "kabir_d: Alright! Let's get these deployment pipelines cleared and built.",
          "rahul_sharma: Yes, yes. We are monitoring the database feeds as we speak."
        ]
      },
      siddharth: {
        project: "The neural lattice training on our workforce pattern model is progressing nicely. Our accuracy just reached 99.8%! However, the model is extremely resource-intensive, which is why I need those extra GPU nodes urgently.",
        company: "Innova Solutions is definitely going in the right direction by investing so heavily in AI and analytics. My predictive models are already generating great insights for human resource forecasting.",
        help: "What kind of assistance do you need? If it's mathematical, data-related, or querying the AI engine, I've got you covered. If it's a simple React bug, maybe ask Chetan!",
        break: "Did someone say samosa or tea break? I need a quick physical break from these hyperparameter tuning graphs. Let's go, but let's make it quick so my model training doesn't run out of memory!",
        default: [
          "Wait, are you sure? Did you really think my neural networks could run on standard CPU clusters?",
          "Victory is mine! I have successfully integrated your logic into the predictive analytics engine.",
          "Excellent. The training accuracy reached 99.8% on the workforce dataset!",
          "Oh, you think you're clever, do you? I've built neural architectures more complex than your entire codebase!"
        ]
      },
      gautam: {
        project: "From a pilot's perspective, this project feels like a perfect pre-flight checklist. The system looks super clean and ready for takeoff! I'll be checking my roster via the portal before my flight tomorrow.",
        company: "Innova Solutions has been doing a fantastic job handling our flight schedules and crew roster analytics. It's great to see a company leverage such sophisticated tech for aviation logistics!",
        help: "Hey pal, need a hand navigating the roster schedules or flight dashboard? Just let me know. I'm currently at the airport lounge, but I've got my laptop with me!",
        break: "Oh, count me in for a break! I have a flight connection to Mumbai tomorrow, but right now, a hot cup of coffee and a light snack sound perfect. Let's sync up before I head to the tarmac.",
        default: [
          "That sounds like an absolute plan, pal. Alright!",
          "Jackpot! Let's schedule that code review immediately after flight check.",
          "Whoa, hold your horses. I've got a flight connection to Mumbai, but I can review it from the lounge!"
        ]
      },
      harish: {
        project: "I'm currently reviewing the strategic audit worksheets. The financial figures and department budgets are looking quite clean, but I'd like to do one final verification before the quarterly review.",
        company: "Innova Solutions has grown leaps and bounds. In my years of advising firms, I must say the operational structure here is very solid, and our new HRM platform will optimize things even further.",
        help: "Oh hello there, young fella. Of course, I am happy to guide you! Whether it's quarterly audit compliance, business strategies, or general advice, just ask.",
        break: "Ah, a perfect suggestion! A hot cup of special masala chai is exactly what we need to clear our minds. I have the spreadsheets ready, let's chat in the quiet lounge.",
        default: [
          "Oh hello there, young fella. That strategy document sounds mighty fine to me...",
          "Let's catch up over some hot masala chai. I have the spreadsheets ready...",
          "My experience is vast, and I surely appreciate you reaching out."
        ]
      },
      aditya: {
        project: "I have successfully migrated all legacy databases to the new cloud nodes. Success! However, I am still monitoring a slight memory leak coming from some deprecated webhook payloads. Keeping a close watch.",
        company: "At Innova Solutions, our architectural standards are extremely high. We are phasing out all legacy tech debt, which makes this a very exciting place for engineers who care about clean code.",
        help: "Got an architectural roadblock or a legacy DB error? Show me the database connection strings or webhook payloads. I will write a quick custom script to debug it.",
        break: "A tea break? Absolutely! My eyes are burning from looking at system monitoring dashboards. Let's grab some snacks and discuss our schema optimization plans.",
        default: [
          "Aha! I knew it! The memory leaks are actually coming from the deprecated webhooks!",
          "I'm launching a script to monitor all network payloads immediately.",
          "I approve of this database refactor. Or do I? Let me check the logs again!"
        ]
      },
      chirag: {
        project: "I'm finalizing the schedules for our upskilling programs for this quarter. All new employee training modules are fully updated. We just need to make sure the server logs don't show any overflows on node 5!",
        company: "Innova Solutions has a beautiful focus on continuous learning and employee growth. Our L&D programs are designed to help everyone master modern tech stacks quickly. Truly a learner's paradise!",
        help: "Of course! Need help setting up your training path or accessing the learning resources? Let me know. I'm always here to help you upskill.",
        break: "Oh, please tell me there is tea! Our pantry is currently running extremely low on tea bags, which is an absolute workplace catastrophe. I will gladly join you for a hot cup of tea!",
        default: [
          "Oh, that training plan is nice. That is very nice indeed.",
          "I have to go now, the server logs are showing an overflow on node 5.",
          "Oh dear, our pantry is running low on tea bags. This is an office catastrophe!"
        ]
      },
      chetan: {
        project: "I am working on the new Figma boards for our feedback sliders and range inputs. It looks super clean! Although, I hope there isn't any bug in the React component that breaks my beautiful layout!",
        company: "Working at Innova Solutions is such a cool learning experience for an intern! The senior devs are super supportive, and they actually let me design key parts of the UI instead of just making coffee.",
        help: "Sure! If you need help with CSS spacing, Figma mockups, or UI component styling, let me know. I can whip up a neat vector asset or layout draft for you!",
        break: "Is it lunch break yet? I have an absolute, non-negotiable craving for hot samosas and cold drinks! Let's run to the canteen before all the fresh samosas are sold out!",
        default: [
          "Wow, that's like, so deep. Can I go back to sketching the new Figma board now?",
          "Our lead developer says if you push to main without review, the database gets corrupted!",
          "Is it lunch break yet? I am craving some hot samosas!"
        ]
      }
    };

    const characterData = responses[chatId] || {
      default: [
        "Message received! Standing by for review.",
        "Acknowledged. Let's discuss this in the tomorrow team sync."
      ]
    };

    if (category !== 'default' && characterData[category]) {
      return characterData[category];
    }

    const defaultList = Array.isArray(characterData.default) ? characterData.default : [characterData.default];
    return defaultList[Math.floor(Math.random() * defaultList.length)];
  };

  // Submit new message
  const handleSendMessage = (e) => {
    e?.preventDefault();
    if (!inputText.trim()) return;

    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMessage = {
      id: Date.now(),
      sender: 'me',
      text: inputText,
      time: currentTime,
      date: 'today'
    };

    // Add user's message, clear input, mark chat as read
    setChats(prevChats => prevChats.map(c => {
      if (c.id === activeChatId) {
        return {
          ...c,
          unread: false,
          messages: [...c.messages, newMessage],
          status: `You: ${inputText.substring(0, 20)}${inputText.length > 20 ? '...' : ''}`
        };
      }
      return c;
    }));

    setInputText('');

    // Trigger typing simulation and response
    setTypingStates(prev => ({ ...prev, [activeChatId]: true }));

    setTimeout(() => {
      setTypingStates(prev => ({ ...prev, [activeChatId]: false }));

      const replyText = getMockReply(activeChatId, inputText);
      const replyMessage = {
        id: Date.now() + 1,
        sender: 'them',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: 'today'
      };

      setChats(prevChats => prevChats.map(c => {
        if (c.id === activeChatId) {
          return {
            ...c,
            messages: [...c.messages, replyMessage],
            status: `${c.name.split(' ')[0]}: ${replyText.substring(0, 20)}${replyText.length > 20 ? '...' : ''}`
          };
        }
        return c;
      }));
    }, 1500 + Math.random() * 1000);
  };

  // Filter & Search chats list
  const filteredChats = chats.filter(chat => {
    // Search query matching
    const matchesSearch = chat.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          chat.role.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    // Category filters
    if (filterType === 'Starred') return chat.starred;
    if (filterType === 'Unread') return chat.unread;
    
    return true;
  });

  // Toggle star
  const toggleStarChat = (chatId, e) => {
    e.stopPropagation();
    setChats(prev => prev.map(c => {
      if (c.id === chatId) return { ...c, starred: !c.starred };
      return c;
    }));
  };

  // Toggle unread
  const selectChat = (chatId) => {
    setActiveChatId(chatId);
    setMobileChatView(true);
    setChats(prev => prev.map(c => {
      if (c.id === chatId) return { ...c, unread: false };
      return c;
    }));
  };

  // UI Theme classes
  const surfaceClass = theme === 'dark' 
    ? 'bg-corporate-surface border-corporate-border' 
    : 'bg-corporate-lightSurface border-corporate-lightBorder';

  const bgClass = theme === 'dark' 
    ? 'bg-corporate-dark' 
    : 'bg-corporate-lightBg';

  const borderClass = theme === 'dark'
    ? 'border-corporate-border'
    : 'border-corporate-lightBorder';

  return (
    <div className={`h-[calc(100vh-140px)] flex rounded-3xl border overflow-hidden relative ${surfaceClass}`}>
      
      {/* LEFT COLUMN: Sidebar Chat List */}
      <div className={`w-full md:w-80 flex flex-col border-r h-full ${borderClass} ${
        mobileChatView ? 'hidden md:flex' : 'flex'
      }`}>
        
        {/* Sidebar Header */}
        <div className="p-4 space-y-4 flex-shrink-0">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-display font-extrabold tracking-tight text-[#1E1E1E] dark:text-white flex items-center gap-2">
              Messages
              <span className="bg-[#8B5CF6]/15 text-[#8B5CF6] text-[10px] font-black px-2 py-0.5 rounded-full">
                {chats.filter(c => c.unread).length} New
              </span>
            </h2>

            {/* Filter Dropdown */}
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className={`text-xs font-semibold px-2 py-1 rounded-lg border focus:outline-none focus:border-[#8B5CF6] cursor-pointer ${
                theme === 'dark' 
                  ? 'bg-corporate-dark border-corporate-border text-white' 
                  : 'bg-white border-[#F3EBE5] text-[#6E6E6E]'
              }`}
            >
              <option value="All">All Chats</option>
              <option value="Starred">Starred</option>
              <option value="Unread">Unread</option>
            </select>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search chats..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full text-xs font-semibold pl-9 pr-4 py-2.5 rounded-xl border focus:outline-none focus:border-[#8B5CF6] transition-all ${
                theme === 'dark' 
                  ? 'bg-corporate-dark border-corporate-border text-white placeholder-gray-500' 
                  : 'bg-[#FCF6F0]/65 border-[#F3EBE5] text-[#1E1E1E] placeholder-gray-400'
              }`}
            />
          </div>
        </div>

        {/* Scrollable Chats List */}
        <div className="flex-1 overflow-y-auto divide-y divide-opacity-10 divide-gray-400 p-2 space-y-1">
          {filteredChats.length > 0 ? (
            filteredChats.map(chat => {
              const isActive = chat.id === activeChatId;
              return (
                <div
                  key={chat.id}
                  onClick={() => selectChat(chat.id)}
                  className={`p-3.5 rounded-2xl flex items-center justify-between gap-3 cursor-pointer transition-all duration-200 group text-left ${
                    isActive 
                      ? theme === 'dark'
                        ? 'bg-corporate-blue bg-opacity-25 border border-corporate-blue/30 shadow-sm'
                        : 'bg-[#8B5CF6]/10 border border-[#8B5CF6]/15'
                      : theme === 'dark'
                        ? 'hover:bg-corporate-dark border border-transparent'
                        : 'hover:bg-[#FCF6F0]/60 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    {/* Avatar with dynamic status dot */}
                    <div className="relative flex-shrink-0">
                      <img 
                        src={chat.avatar} 
                        alt={chat.name} 
                        className="w-10 h-10 rounded-full object-cover border border-gray-400 border-opacity-20 shadow-sm"
                      />
                      {chat.isOnline && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-corporate-surface rounded-full"></span>
                      )}
                    </div>

                    {/* Chat Text Details */}
                    <div className="truncate space-y-0.5">
                      <h4 className="font-bold text-xs truncate flex items-center gap-1.5">
                        {chat.name}
                        {chat.pinned && (
                          <Pin size={10} className="text-[#8B5CF6] flex-shrink-0 transform rotate-45" />
                        )}
                      </h4>
                      <p className="text-[10px] text-gray-400 truncate">{chat.role}</p>
                      <p className={`text-[10px] truncate ${chat.unread ? 'font-black text-[#8B5CF6] dark:text-purple-400' : 'text-gray-500'}`}>
                        {chat.status}
                      </p>
                    </div>
                  </div>

                  {/* Actions & Star indicator */}
                  <div className="flex flex-col items-end flex-shrink-0 gap-1.5 text-right font-mono text-[9px] text-gray-400">
                    <span className="opacity-80">
                      {chat.messages[chat.messages.length - 1]?.time || 'Active'}
                    </span>
                    <div className="flex items-center gap-1">
                      {chat.unread && (
                        <span className="w-2 h-2 rounded-full bg-corporate-blue"></span>
                      )}
                      <button 
                        onClick={(e) => toggleStarChat(chat.id, e)}
                        className={`transition-transform hover:scale-110 ${chat.starred ? 'text-amber-500' : 'text-gray-400 opacity-0 group-hover:opacity-100'}`}
                      >
                        <Star size={11} fill={chat.starred ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-10 text-xs text-gray-400">
              No chats found.
            </div>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: Conversation Thread View */}
      <div className={`flex-1 flex flex-col h-full ${
        mobileChatView ? 'flex' : 'hidden md:flex'
      }`}>
        
        {/* Dynamic Conversation Header */}
        <div className={`p-4 border-b flex justify-between items-center flex-shrink-0 ${borderClass} ${
          theme === 'dark' ? 'bg-corporate-surface' : 'bg-white'
        }`}>
          <div className="flex items-center gap-3 text-left">
            {/* Back button on mobile */}
            <button 
              onClick={() => setMobileChatView(false)}
              className="md:hidden p-1 rounded-lg hover:bg-opacity-10 hover:bg-gray-400 text-gray-400"
            >
              <ArrowLeft size={18} />
            </button>

            {/* Selected user profile details */}
            <div className="relative">
              <img 
                src={activeChat.avatar} 
                alt={activeChat.name} 
                className="w-10 h-10 rounded-full object-cover border border-gray-400 border-opacity-10 shadow-xs"
              />
              {activeChat.isOnline && (
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white dark:border-corporate-surface rounded-full"></span>
              )}
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#1E1E1E] dark:text-white flex items-center gap-1.5">
                {activeChat.name}
                <button onClick={(e) => toggleStarChat(activeChat.id, e)}>
                  <Star 
                    size={13} 
                    className={activeChat.starred ? 'text-amber-500' : 'text-gray-400 hover:text-amber-500'} 
                    fill={activeChat.starred ? 'currentColor' : 'none'} 
                  />
                </button>
              </h3>
              <p className="text-[10px] text-gray-400 font-semibold tracking-wide">
                {activeChat.description}
              </p>
            </div>
          </div>

          {/* Action icons shortcuts (Phone, Video Call, Details) */}
          <div className="flex items-center space-x-2">
            <button className={`p-2 rounded-xl border transition-colors ${
              theme === 'dark' ? 'border-corporate-border hover:bg-corporate-dark' : 'border-[#F3EBE5] hover:bg-corporate-lightBg text-[#6E6E6E]'
            }`} title="Voice Call">
              <Phone size={14} className="stroke-[2.5]" />
            </button>
            <button className={`p-2 rounded-xl border transition-colors ${
              theme === 'dark' ? 'border-corporate-border hover:bg-corporate-dark' : 'border-[#F3EBE5] hover:bg-corporate-lightBg text-[#6E6E6E]'
            }`} title="Video Call">
              <Video size={14} className="stroke-[2.5]" />
            </button>
            <button className={`p-2 rounded-xl border transition-colors ${
              theme === 'dark' ? 'border-corporate-border hover:bg-corporate-dark' : 'border-[#F3EBE5] hover:bg-corporate-lightBg text-[#6E6E6E]'
            }`} title="Chat options">
              <MoreVertical size={14} className="stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Scrollable Conversation Stream */}
        <div className={`flex-1 overflow-y-auto p-4 md:p-6 space-y-4 ${bgClass}`}>
          {activeChat.messages.map((msg, index) => {
            const isMe = msg.sender === 'me';
            return (
              <div
                key={msg.id}
                className={`flex w-full ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-2.5 max-w-[80%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                  {/* Sender photo inside bubble thread */}
                  {!isMe && (
                    <img 
                      src={activeChat.avatar} 
                      alt={activeChat.name} 
                      className="w-7 h-7 rounded-full object-cover border mt-0.5 flex-shrink-0"
                    />
                  )}
                  {isMe && user && (
                    <div className="w-7 h-7 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center font-display font-black text-[9px] mt-0.5 flex-shrink-0">
                      {user.firstName.charAt(0)}
                    </div>
                  )}

                  {/* Message Balloon */}
                  <div className="space-y-1">
                    <div className={`p-3.5 rounded-2xl text-xs font-medium leading-relaxed text-left shadow-sm ${
                      isMe 
                        ? theme === 'dark'
                          ? 'bg-corporate-blue text-white rounded-tr-none'
                          : 'bg-gradient-to-r from-[#8B5CF6] to-[#F97316] text-white rounded-tr-none'
                        : theme === 'dark'
                          ? 'bg-corporate-surface border border-corporate-border text-white rounded-tl-none'
                          : 'bg-white border border-[#F3EBE5] text-[#1E1E1E] rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                    {/* Timestamp and delivery status */}
                    <div className={`flex items-center gap-1 text-[9px] font-bold font-mono text-gray-400 ${
                      isMe ? 'justify-end' : 'justify-start'
                    }`}>
                      <span>{msg.time}</span>
                      {isMe && (
                        <CheckCheck size={10} className="text-corporate-blue" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing State indicator animation */}
          {typingStates[activeChat.id] && (
            <div className="flex w-full justify-start">
              <div className="flex items-center gap-2.5">
                <img 
                  src={activeChat.avatar} 
                  alt={activeChat.name} 
                  className="w-7 h-7 rounded-full object-cover flex-shrink-0"
                />
                <div className={`p-3.5 rounded-2xl rounded-tl-none flex items-center space-x-1 shadow-sm ${
                  theme === 'dark' ? 'bg-corporate-surface text-white' : 'bg-white border border-[#F3EBE5]'
                }`}>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Deck Panel */}
        <div className={`p-4 border-t flex-shrink-0 ${borderClass} ${
          theme === 'dark' ? 'bg-corporate-surface' : 'bg-white'
        }`}>
          <form onSubmit={handleSendMessage} className="flex items-center gap-3">
            
            {/* Action attachments deck */}
            <div className="flex items-center space-x-1 flex-shrink-0">
              <button 
                type="button"
                className={`p-2.5 rounded-xl border transition-colors ${
                  theme === 'dark' ? 'border-corporate-border hover:bg-corporate-dark' : 'border-[#F3EBE5] bg-white hover:bg-corporate-lightBg text-[#6E6E6E]'
                }`}
                title="Emojis"
              >
                <Smile size={15} className="stroke-[2.5]" />
              </button>
              <button 
                type="button"
                className={`p-2.5 rounded-xl border transition-colors ${
                  theme === 'dark' ? 'border-corporate-border hover:bg-corporate-dark' : 'border-[#F3EBE5] bg-white hover:bg-corporate-lightBg text-[#6E6E6E]'
                }`}
                title="Attach file"
              >
                <Paperclip size={15} className="stroke-[2.5]" />
              </button>
            </div>

            {/* Input Element */}
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="What would you like to say?"
                className={`w-full text-xs font-semibold pl-4 pr-10 py-3 rounded-xl border focus:outline-none focus:border-[#8B5CF6] transition-all ${
                  theme === 'dark' 
                    ? 'bg-corporate-dark border-corporate-border text-white placeholder-gray-500' 
                    : 'bg-[#FCF6F0]/50 border-[#F3EBE5] text-[#1E1E1E] placeholder-gray-400'
                }`}
              />
              <button 
                type="button"
                className="absolute right-3 top-3 text-gray-400 hover:text-[#8B5CF6] transition-colors"
                title="Voice input"
              >
                <Mic size={14} className="stroke-[2.5]" />
              </button>
            </div>

            {/* Send circular trigger button */}
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-3 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#F97316] text-white hover:brightness-105 active:scale-95 transition-all shadow-md shadow-[#8B5CF6]/15 disabled:opacity-40 disabled:scale-100 flex-shrink-0"
              title="Send Message"
            >
              <Send size={14} className="stroke-[2.5]" />
            </button>

          </form>
        </div>

      </div>

    </div>
  );
}
