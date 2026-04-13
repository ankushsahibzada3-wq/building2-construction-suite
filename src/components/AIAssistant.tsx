import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Paperclip, Sparkles } from 'lucide-react';

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello Fox! I'm your Building2 AI Assistant. How can I help you with your projects today?", sender: 'ai', time: '09:00 AM' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const newUserMsg = { 
      id: Date.now(), 
      text: input, 
      sender: 'user', 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };
    
    setMessages(prev => [...prev, newUserMsg]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: "I'm analyzing your request. As an AI assistant in this demo, I can help you draft quotes, check compliance, or summarize project data. What specific details would you like to explore?",
        sender: 'ai',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1000);
  };

  const suggestions = [
    "Draft a quote for a kitchen reno",
    "Check NZ building code for retaining walls",
    "Summarize expenses for Alpha Site"
  ];

  return (
    <div className="flex flex-col h-full max-w-5xl mx-auto p-4 md:p-6 pb-32 md:pb-6">
      <header className="mb-6 flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl primary-gradient-bg flex items-center justify-center text-white shadow-lg">
          <Bot size={28} />
        </div>
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-on-background">AI Assistant</h2>
          <p className="text-sm text-on-surface-variant font-medium">Your intelligent construction co-pilot</p>
        </div>
      </header>

      <div className="flex-1 bg-surface-container-lowest rounded-3xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-4 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 ${msg.sender === 'user' ? 'bg-slate-200 text-slate-600' : 'primary-gradient-bg text-white'}`}>
                {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div className="flex items-center gap-2 mb-1 px-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                    {msg.sender === 'user' ? 'You' : 'Building2 AI'}
                  </span>
                  <span className="text-[10px] text-slate-400">{msg.time}</span>
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.sender === 'user' 
                    ? 'bg-primary text-white rounded-tr-sm' 
                    : 'bg-surface-container-low text-on-background rounded-tl-sm border border-slate-100'
                }`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-6 bg-white border-t border-slate-100">
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {suggestions.map((s, i) => (
                <button 
                  key={i}
                  onClick={() => setInput(s)}
                  className="text-xs font-medium px-4 py-2 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-primary/10 hover:text-primary transition-colors border border-slate-200 flex items-center gap-1.5"
                >
                  <Sparkles size={14} className="text-amber-500" />
                  {s}
                </button>
              ))}
            </div>
          )}
          <form onSubmit={handleSend} className="relative flex items-end gap-2">
            <div className="relative flex-1 bg-surface-container-low rounded-2xl border border-slate-200 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 transition-all">
              <button type="button" className="absolute left-3 bottom-3 p-1.5 text-slate-400 hover:text-primary transition-colors">
                <Paperclip size={20} />
              </button>
              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask anything about your projects..." 
                className="w-full bg-transparent border-none rounded-2xl pl-12 pr-4 py-4 text-sm focus:ring-0 outline-none resize-none min-h-[56px] max-h-32 custom-scrollbar"
                rows={1}
              />
            </div>
            <button 
              type="submit"
              disabled={!input.trim()}
              className="w-14 h-14 shrink-0 primary-gradient-bg rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
            >
              <Send size={20} className={input.trim() ? 'translate-x-0.5 -translate-y-0.5' : ''} />
            </button>
          </form>
          <div className="text-center mt-3">
            <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest flex items-center justify-center gap-1">
              <Bot size={12} /> AI can make mistakes. Verify important information.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
