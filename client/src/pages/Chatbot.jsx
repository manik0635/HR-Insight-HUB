import React, { useContext, useEffect, useRef, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, Send, Sparkles, Award, User, HelpCircle, FileText, ArrowRight, X
} from 'lucide-react';

export default function Chatbot() {
  const { authFetch, user: currentUser, theme } = useContext(AppContext);
  const [messages, setMessages] = useState([
    {
      id: 'msg_welcome',
      sender: 'bot',
      text: `Hi ${currentUser ? currentUser.firstName : 'there'}! I am your AI HR Assistant at Innova Solutions. I can audit your skill gaps, suggest targeted training courses, explain our open compensation formula, or answer general FAQs. How can I help you today?`
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [typing, setTyping] = useState(false);
  
  const bottomRef = useRef(null);

  const quickPrompts = [
    { label: '🔍 Check My Skill Gaps', query: 'What are my skill gaps?' },
    { label: '📚 Suggest Training Course', query: 'Suggest an upskilling course' },
    { label: '💰 Show Salary Formula', query: 'Explain the open compensation formula' },
    { label: '🧭 App Navigation FAQ', query: 'Help me navigate the app' }
  ];

  // Scroll to bottom whenever messages list grows
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const handleSendMessage = async (textToSend) => {
    if (!textToSend.trim()) return;

    // Append user message
    const userMsg = {
      id: `msg_user_${Date.now()}`,
      sender: 'user',
      text: textToSend
    };
    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setTyping(true);

    try {
      const res = await authFetch('/chatbot', {
        method: 'POST',
        body: JSON.stringify({ message: textToSend })
      });

      if (res.success) {
        const botMsg = {
          id: `msg_bot_${Date.now()}`,
          sender: 'bot',
          text: res.reply
        };
        setMessages(prev => [...prev, botMsg]);
      } else {
        const errMsg = {
          id: `msg_bot_err_${Date.now()}`,
          sender: 'bot',
          text: '⚠️ Apologies, the AI HR core is currently busy. Please try again in a moment.'
        };
        setMessages(prev => [...prev, errMsg]);
      }
    } catch (err) {
      const errMsg = {
        id: `msg_bot_err_${Date.now()}`,
        sender: 'bot',
        text: '⚠️ Network connection failed.'
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setTyping(false);
    }
  };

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
            AI HR Assistant <Sparkles className="text-corporate-blue animate-pulse" size={18} />
          </h2>
          <p className="text-xs text-gray-400 mt-1">Converse in real-time about performance indexes, training programs, and salary structures.</p>
        </div>
      </div>

      {/* Main chat interface panel */}
      <div className={`flex flex-col h-[520px] rounded-3xl border overflow-hidden ${surfaceClass}`}>
        
        {/* Top title panel */}
        <div className="px-5 py-4 border-b border-opacity-10 border-gray-400 flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-xl bg-corporate-blue/15 text-corporate-blue flex items-center justify-center">
            <Bot size={22} className="animate-pulse" />
          </div>
          <div>
            <h4 className="font-bold text-xs">Innova Career Bot</h4>
            <span className="text-[9px] text-green-500 font-bold uppercase tracking-wider block mt-0.5">
              Online • AI Cognitive Core
            </span>
          </div>
        </div>

        {/* Message Logs */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <AnimatePresence initial={false}>
            {messages.map(msg => {
              const isBot = msg.sender === 'bot';
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${isBot ? 'justify-start' : 'justify-end'} items-start space-x-3`}
                >
                  {isBot && (
                    <div className="w-8 h-8 rounded-lg bg-corporate-blue/10 text-corporate-blue flex-shrink-0 flex items-center justify-center text-xs">
                      <Bot size={16} />
                    </div>
                  )}
                  
                  <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-xs leading-relaxed border ${
                    isBot 
                      ? theme === 'dark' 
                        ? 'bg-corporate-dark border-corporate-border text-corporate-text' 
                        : 'bg-corporate-lightBg border-corporate-lightBorder text-corporate-lightText'
                      : 'bg-corporate-blue text-white border-transparent'
                  }`}>
                    {/* Parse double asterisks or markdown lists in responses */}
                    <div className="whitespace-pre-line font-medium">
                      {msg.text.split('**').map((part, idx) => 
                        idx % 2 === 1 ? <strong key={idx} className={isBot ? 'text-corporate-blue' : 'text-white'}>{part}</strong> : part
                      )}
                    </div>
                  </div>

                  {!isBot && (
                    <div className="w-8 h-8 rounded-lg bg-corporate-blue text-white flex-shrink-0 flex items-center justify-center text-xs font-bold font-display uppercase">
                      {currentUser ? currentUser.firstName.charAt(0) : 'U'}
                    </div>
                  )}
                </motion.div>
              );
            })}

            {/* Typing Indicator */}
            {typing && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start items-center space-x-3"
              >
                <div className="w-8 h-8 rounded-lg bg-corporate-blue/10 text-corporate-blue flex items-center justify-center text-xs">
                  <Bot size={16} />
                </div>
                <div className={`rounded-2xl px-4 py-3 flex space-x-1 border ${
                  theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                }`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce delay-100"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce delay-200"></span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>

        {/* Quick Suggestion buttons */}
        {messages.length < 5 && (
          <div className="px-5 py-2.5 border-t border-opacity-5 border-gray-400 flex flex-wrap gap-1.5">
            {quickPrompts.map(qp => (
              <button 
                key={qp.label}
                type="button"
                onClick={() => handleSendMessage(qp.query)}
                className={`px-2.5 py-1.5 rounded-full border text-[10px] font-bold hover:border-corporate-blue hover:text-corporate-blue transition ${
                  theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
                }`}
              >
                {qp.label}
              </button>
            ))}
          </div>
        )}

        {/* Input box */}
        <div className="p-4 border-t border-opacity-10 border-gray-400 bg-gray-400 bg-opacity-[0.01]">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputVal); }}
            className="flex gap-3"
          >
            <input 
              type="text"
              placeholder="Query the AI HR Assistant..."
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              className={`flex-1 px-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:border-corporate-blue ${
                theme === 'dark' ? 'bg-corporate-dark border-corporate-border' : 'bg-corporate-lightBg border-corporate-lightBorder'
              }`}
            />
            <button
              type="submit"
              disabled={!inputVal.trim()}
              className="px-4 py-2.5 bg-corporate-blue hover:bg-blue-600 disabled:opacity-50 disabled:hover:bg-corporate-blue text-white rounded-xl text-xs font-bold transition flex items-center justify-center"
            >
              <Send size={14} />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
