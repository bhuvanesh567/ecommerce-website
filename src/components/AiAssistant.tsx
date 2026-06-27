'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '@/context/StoreContext';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, RefreshCw } from 'lucide-react';

export default function AiAssistant() {
  const { chatMessages, sendChatMessage, clearChat, isChatOpen, setChatOpen } = useStore();
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Compute typing state dynamically (typing indicator shows when the last message is from the user)
  const isTyping = chatMessages.length > 0 && chatMessages[chatMessages.length - 1].sender === 'user';

  // Scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendChatMessage(inputText);
    setInputText('');
  };

  const handlePillClick = (text: string) => {
    sendChatMessage(text);
  };

  const suggestionPills = [
    'Suggest a gift under $1,000',
    'Show latest fashion items',
    'Tell me about the Aurelia watch',
    'What is your return policy?',
  ];

  return (
    <>
      {/* Floating Assistant Toggle Button */}
      <motion.button
        onClick={() => setChatOpen(!isChatOpen)}
        className="fixed bottom-6 left-6 z-40 p-4 rounded-full glass hover:border-gold hover:text-gold transition-all text-white bg-black/60 shadow-2xl flex items-center justify-center border border-white/10 cursor-pointer focus:outline-none focus:ring-1 focus:ring-gold glow-gold group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageSquare className="w-5 h-5 group-hover:rotate-6 transition-transform" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-[130px] group-hover:ml-2.5 text-xs font-semibold tracking-widest uppercase transition-all duration-300 whitespace-nowrap">
          Concierge
        </span>
        <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-gold rounded-full animate-ping" />
        <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-gold rounded-full" />
      </motion.button>

      {/* Sliding Drawer */}
      <AnimatePresence>
        {isChatOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setChatOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            />

            {/* Chat Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
              className="fixed left-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#0F0F0F] border-r border-white/10 flex flex-col shadow-2xl text-white"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20">
                    <Sparkles className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold tracking-widest uppercase text-white">
                      Luxora Concierge
                    </h2>
                    <p className="text-[10px] text-emerald-400 font-medium tracking-wide">
                      AI Stylist Online
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={clearChat}
                    className="p-1 text-white/40 hover:text-white hover:bg-white/5 rounded-full transition-all"
                    title="Reset chat"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setChatOpen(false)}
                    className="p-1 text-white/50 hover:text-white hover:bg-white/5 rounded-full transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Chat Message List */}
              <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth no-scrollbar"
              >
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-lg px-4 py-3 text-xs leading-relaxed tracking-wide ${
                        msg.sender === 'user'
                          ? 'bg-white text-black font-semibold shadow-md'
                          : 'glass border border-white/5 text-white/90'
                      }`}
                    >
                      {msg.text.split('\n').map((line, lIdx) => (
                        <p key={lIdx} className={lIdx > 0 ? 'mt-1.5' : ''}>
                          {line}
                        </p>
                      ))}
                      <span
                        className={`block text-[9px] mt-1.5 font-mono ${
                          msg.sender === 'user' ? 'text-black/40 text-right' : 'text-white/40'
                        }`}
                      >
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}

                {/* Simulated Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="glass border border-white/5 rounded-lg px-4 py-3 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Suggestion Pills */}
              {chatMessages.length < 5 && (
                <div className="px-6 py-2 flex gap-2 overflow-x-auto no-scrollbar shrink-0">
                  {suggestionPills.map((pill, idx) => (
                    <button
                      key={idx}
                      onClick={() => handlePillClick(pill)}
                      className="shrink-0 px-3 py-1.5 bg-white/5 border border-white/5 hover:border-gold hover:text-gold text-[10px] tracking-wide rounded-full text-white/70 transition-all font-medium whitespace-nowrap"
                    >
                      {pill}
                    </button>
                  ))}
                </div>
              )}

              {/* Input Form */}
              <form onSubmit={handleSend} className="p-6 border-t border-white/10 bg-[#0A0A0A]">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    placeholder="Ask Luxora Concierge..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 focus:border-gold rounded-full pl-4 pr-12 py-3 text-xs text-white placeholder-white/30 focus:outline-none transition-all"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 p-2 bg-white text-black hover:bg-gold hover:text-black rounded-full transition-all flex items-center justify-center"
                    aria-label="Send message"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
