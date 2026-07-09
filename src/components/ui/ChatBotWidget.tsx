'use client';

import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, ShieldCheck } from 'lucide-react';
import { playKeyPress, playSuccess } from '@/utils/audio';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export default function ChatBotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const quickQuestions = [
    'Tell me about your Career Advisory System',
    'What security tools do you know?',
    'Are you available for internships?',
    'How do I hire you?'
  ];

  // Load welcome message
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: 'Hello! I am Nanthish\'s AI Assistant. Ask me anything about his credentials, security experience, or coding projects.',
        timestamp: new Date()
      }
    ]);
  }, []);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: 'user',
      text: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    playKeyPress();
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      let botResponse = '';
      const prompt = text.toLowerCase();

      if (prompt.includes('career') || prompt.includes('advisory') || prompt.includes('education')) {
        botResponse = 'Nanthish designed the AI-based Career Advisory System. It features AI-driven career recommendations, scholarship analysis, skill gap parsing, and custom roadmap builders using Next.js, Node.js, and Google Gemini API. It is secured with HttpOnly JWT, rate-limiters, and Helmet security headers.';
      } else if (prompt.includes('security') || prompt.includes('tool') || prompt.includes('kali') || prompt.includes('nmap')) {
        botResponse = 'Nanthish has experience in network penetration testing, cryptography, and traffic inspection. His security stack includes Kali Linux, Nmap, Wireshark, Burp Suite, and OWASP Top 10 guidelines. He also built an anomaly detection IDS script in Python.';
      } else if (prompt.includes('intern') || prompt.includes('available') || prompt.includes('hire') || prompt.includes('contact')) {
        botResponse = 'Yes! Nanthish is actively seeking Cyber Security or Software Engineering internships for late 2026. You can reach out directly via email at nanthishvaran17@gmail.com, or check out his Resume tab to download a copy!';
      } else if (prompt.includes('hello') || prompt.includes('hi ') || prompt.includes('hey')) {
        botResponse = 'Hi there! How can I help you learn more about Nanthish\'s cyber security and web development journey today?';
      } else {
        botResponse = 'That is a great question! Nanthish is a III Year CSE student at Nandha Engineering College. He specializes in full-stack engineering and AI-driven defense mechanisms. For specific queries, feel free to email him at nanthishvaran17@gmail.com.';
      }

      setMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'bot',
          text: botResponse,
          timestamp: new Date()
        }
      ]);
      setIsTyping(false);
      playSuccess();
    }, 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage(inputValue);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 select-none">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            playSuccess();
          }}
          className="w-14 h-14 rounded-full bg-cyber-bg border border-cyber-cyan/30 text-cyber-cyan shadow-lg hover:shadow-cyber-cyan/20 flex items-center justify-center hover:scale-105 hover:bg-cyber-cyan/5 hover:border-cyber-cyan transition-all duration-200"
          title="Ask AI Assistant"
          aria-label="Toggle AI Assistant"
        >
          <Bot className="w-6 h-6 animate-pulse" />
        </button>
      )}

      {/* Chat Window Panel */}
      {isOpen && (
        <div className="w-80 md:w-96 h-[480px] rounded-xl border border-cyber-cyan/30 bg-cyber-panel-glow shadow-2xl overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-200">
          
          {/* Header */}
          <div className="px-4 py-3 bg-[#0D1220] border-b border-cyber-cyan/15 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-cyber-cyan shrink-0 animate-bounce" />
              <div>
                <h3 className="text-xs font-mono font-bold text-cyber-text tracking-wider uppercase">Nanthish_AI.bot</h3>
                <div className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-green-400" />
                  <span className="text-[9px] font-mono text-green-400 uppercase tracking-widest">Secure Link</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                setIsOpen(false);
                playKeyPress();
              }}
              className="text-cyber-slate hover:text-red-400 transition-colors p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Log */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-[#080B14]/40 scrollbar-thin">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg p-2.5 text-xs font-mono leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/25 rounded-tr-none'
                      : 'bg-cyber-panel border border-cyber-slate/15 text-cyber-text rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-cyber-panel border border-cyber-slate/15 rounded-lg rounded-tl-none p-2.5 text-xs font-mono text-cyber-cyan flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions */}
          <div className="p-2 bg-[#0D1220]/50 border-t border-cyber-cyan/10 overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-none">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                className="text-[9px] font-mono border border-cyber-cyan/20 rounded-full px-2 py-1 text-cyber-cyan bg-cyber-cyan/5 hover:bg-cyber-cyan/15 hover:border-cyber-cyan transition-colors shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-[#0D1220] border-t border-cyber-cyan/15 flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask a question..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-black/40 text-xs text-cyber-text border border-cyber-cyan/15 rounded-lg px-3 py-2 outline-none focus:border-cyber-cyan/50 font-mono"
            />
            <button
              onClick={() => handleSendMessage(inputValue)}
              className="p-2 rounded-lg bg-cyber-cyan/15 hover:bg-cyber-cyan/25 border border-cyber-cyan/25 text-cyber-cyan hover:scale-105 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
