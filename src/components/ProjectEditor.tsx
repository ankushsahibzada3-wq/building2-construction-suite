import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, FileText, Sparkles, ArrowRight, PlusCircle, Send, Bot, CheckCircle, Ruler, ZoomIn, Hand, Undo, Camera, HardHat, Box, Briefcase, ListTodo, User, Calendar, Trash2, CheckCircle2, Circle, Loader2, Bell, Clock, X, Info, Wand2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function ProjectEditor({ onGenerateReport }: { onGenerateReport?: () => void }) {
  const [activeTab, setActiveTab] = useState('quote');

  return (
    <div className="flex flex-col lg:flex-row h-full">
      <div className="flex-1 p-6 md:p-10 overflow-y-auto pb-32 lg:pb-10">
        <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <nav className="flex items-center gap-2 text-on-surface-variant mb-2 text-xs font-semibold uppercase tracking-wider">
              <span>Projects</span>
              <ChevronRight size={14} />
              <span className="text-primary">New Project Draft</span>
            </nav>
            <h2 className="text-4xl font-extrabold tracking-tight primary-gradient-text">Project Editor</h2>
          </div>
          <div className="flex items-center gap-2 bg-surface-container-low p-1.5 rounded-2xl">
            <TabButton label="Details" active={activeTab === 'details'} onClick={() => setActiveTab('details')} />
            <TabButton label="Quote" icon={<FileText size={18} />} active={activeTab === 'quote'} onClick={() => setActiveTab('quote')} />
            <TabButton label="AI Recommended Tasks" icon={<ListTodo size={18} />} active={activeTab === 'tasks'} onClick={() => setActiveTab('tasks')} />
            <TabButton label="Measurements" active={activeTab === 'measurements'} onClick={() => setActiveTab('measurements')} />
          </div>
        </header>

        {activeTab === 'quote' && <QuoteTab onGenerateReport={onGenerateReport} />}
        {activeTab === 'tasks' && <TasksTab projectId="prj1" />}
        {activeTab === 'measurements' && <MeasurementsTab />}
        {activeTab === 'details' && <div className="p-10 text-center text-on-surface-variant">Details view placeholder</div>}
      </div>

      {/* Right Sidebar AI Assistant */}
      <aside className="w-full lg:w-80 bg-white border-l border-slate-100 flex flex-col h-[50vh] lg:h-auto shrink-0">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="text-primary" size={24} />
            <h3 className="font-bold text-sm uppercase tracking-wider">AI Assistant</h3>
          </div>
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <ChatMessage sender="AI Assistant" message="I've analyzed the material list. NZ Pine prices have fluctuated +5% this month. Would you like me to update the rates for this project?" />
          <ChatMessage sender="You" message="Yes, please update to the latest market rates." isUser />
          <ChatMessage sender="AI Assistant" message={<span>Rates updated. I've also found a local supplier in <span className="font-bold text-primary">Wellington</span> with H1.2 stock ready for next-day delivery.</span>} />
        </div>
        <div className="p-6 border-t border-slate-50">
          <div className="relative">
            <input type="text" placeholder="Ask about materials..." className="w-full bg-slate-50 border-0 rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-primary outline-none pr-12" />
            <button className="absolute right-2 top-2 w-10 h-10 primary-gradient-bg rounded-xl flex items-center justify-center text-white shadow-lg">
              <Send size={18} />
            </button>
          </div>
          <p className="text-[10px] text-center text-on-surface-variant mt-4 font-medium uppercase tracking-widest">Powered by Building2 AI Engine</p>
        </div>
      </aside>
    </div>
  );
}

function TabButton({ label, icon, active, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${active ? 'bg-surface-container-lowest shadow-sm text-primary' : 'text-on-surface-variant hover:bg-surface-container'}`}
    >
      {icon}
      {label}
    </button>
  );
}

function QuoteTab({ onGenerateReport }: { onGenerateReport?: () => void }) {
  const [lineItems, setLineItems] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateQuote = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setLineItems(prev => [
        ...prev,
        { id: 6, category: "Materials", desc: "AI Suggested: Custom Kitchen Island", qty: 1, unit: "sum", rate: 3200, amount: 3200 },
        { id: 7, category: "Labor", desc: "AI Suggested: LED Downlights Installation", qty: 8, unit: "ea", rate: 65, amount: 520 },
        { id: 8, category: "Materials", desc: "AI Suggested: Engineered Oak Flooring", qty: 45, unit: "sqm", rate: 110, amount: 4950 },
        { id: 9, category: "Overheads", desc: "AI Suggested: Waste Disposal & Recycling", qty: 1, unit: "sum", rate: 450, amount: 450 }
      ]);
      setIsGenerating(false);
    }, 2000);
  };

  const categories = ["Labor", "Materials", "Overheads"];
  const totalAmount = lineItems.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button 
          onClick={handleGenerateQuote}
          disabled={isGenerating}
          className="flex items-center justify-between p-6 rounded-3xl bg-white border border-indigo-100 hover:shadow-xl hover:shadow-indigo-500/5 transition-all group disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full primary-gradient-bg flex items-center justify-center text-white ${isGenerating ? 'animate-pulse' : ''}`}>
              <Sparkles size={24} className={isGenerating ? 'animate-spin' : ''} />
            </div>
            <div className="text-left">
              <span className="block text-sm font-bold text-on-background">
                {isGenerating ? 'Analyzing Project...' : 'Generate Quote with AI'}
              </span>
              <span className="block text-xs text-on-surface-variant">
                {isGenerating ? 'Generating preliminary quote' : 'Analyze project details to create a preliminary quote'}
              </span>
            </div>
          </div>
          <ArrowRight className="text-indigo-300 group-hover:text-indigo-600 transition-colors" size={20} />
        </button>
        <button 
          onClick={onGenerateReport}
          className="flex items-center justify-between p-6 rounded-3xl bg-surface-container-lowest border border-slate-100 hover:shadow-xl transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary-container">
              <FileText size={24} />
            </div>
            <div className="text-left">
              <span className="block text-sm font-bold text-on-background">Generate Summary</span>
              <span className="block text-xs text-on-surface-variant">Auto-create client-facing brief</span>
            </div>
          </div>
          <ArrowRight className="text-slate-300 group-hover:text-tertiary transition-colors" size={20} />
        </button>
      </div>

      <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm border border-slate-100">
        <div className="px-8 py-6 flex justify-between items-center border-b border-surface-container">
          <h3 className="font-bold text-lg text-on-background">Quote Breakdown</h3>
          <button className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
            <PlusCircle size={16} /> Add Custom Row
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low">
                <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Description</th>
                <th className="px-4 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant text-center">Qty</th>
                <th className="px-4 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Unit</th>
                <th className="px-4 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant text-right">Rate (NZD)</th>
                <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-low">
              {categories.map(cat => {
                const items = lineItems.filter(item => item.category === cat);
                const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
                if (items.length === 0) return null;

                return (
                  <React.Fragment key={cat}>
                    <tr className="bg-slate-50/50">
                      <td colSpan={5} className="px-8 py-3">
                        <div className="flex items-center gap-2">
                          {cat === 'Labor' && <HardHat size={16} className="text-amber-600" />}
                          {cat === 'Materials' && <Box size={16} className="text-blue-600" />}
                          {cat === 'Overheads' && <Briefcase size={16} className="text-slate-600" />}
                          <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{cat}</span>
                        </div>
                      </td>
                    </tr>
                    {items.map((item) => (
                      <LineItem 
                        key={item.id} 
                        desc={item.desc} 
                        qty={item.qty} 
                        unit={item.unit} 
                        rate={`$${item.rate.toFixed(2)}`} 
                        amount={`$${item.amount.toFixed(2)}`} 
                        isNew={item.id > 5}
                      />
                    ))}
                    <tr className="border-b border-slate-100">
                      <td colSpan={4} className="px-8 py-3 text-right text-xs font-bold text-slate-400 uppercase tracking-widest">
                        {cat} Subtotal
                      </td>
                      <td className="px-8 py-3 text-right text-sm font-bold text-slate-900">
                        ${subtotal.toFixed(2)}
                      </td>
                    </tr>
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="p-8 bg-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-12 bg-emerald-500 rounded-full"></div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Estimated Investment</span>
              <span className="text-3xl font-extrabold text-white tracking-tight">
                ${totalAmount.toLocaleString('en-NZ', { minimumFractionDigits: 2 })} <span className="text-sm font-medium text-slate-400 ml-1">excl. GST</span>
              </span>
            </div>
          </div>
          <button className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-4 rounded-2xl flex items-center gap-2 transition-all active:scale-95 shadow-lg shadow-emerald-500/20">
            <Send size={20} /> Send Quote
          </button>
        </div>
      </div>

      <div className="bg-surface-container-low rounded-3xl p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <Sparkles className="text-primary" size={28} />
            <h3 className="text-2xl font-bold tracking-tight text-on-background">Project Analysis</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Scope Overview</h4>
                <p className="text-on-surface-variant leading-relaxed text-sm">
                  This quote covers high-end interior finishing for a standard 2-bedroom unit. Focused on premium surfaces and NZ-compliant electrical infrastructure. AI identifies potential variations in wall condition that may require additional prep labor.
                </p>
              </div>
              <div>
                <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-2">NZ Building Code Compliance</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-on-surface-variant">
                    <CheckCircle className="text-emerald-500 shrink-0" size={18} />
                    E2/AS1: External moisture risk minimal for current scope.
                  </li>
                  <li className="flex items-start gap-2 text-sm text-on-surface-variant">
                    <CheckCircle className="text-emerald-500 shrink-0" size={18} />
                    G9/AS1: Electrical installs map to NZ Registered Standards.
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-white">
              <h4 className="text-xs font-bold text-on-background uppercase tracking-widest mb-4">Estimated Timeline</h4>
              <div className="space-y-4">
                <TimelineRow label="Prep & First Fix" value="3 Days" />
                <TimelineRow label="Painting & Finishes" value="5 Days" />
                <TimelineRow label="Final Fit-off" value="2 Days" />
                <div className="pt-2 flex justify-between">
                  <span className="text-sm font-bold text-primary">Total Duration</span>
                  <span className="text-sm font-extrabold text-primary">~10 Working Days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LineItem({ desc, qty, unit, rate, amount, isNew }: any) {
  return (
    <tr className={`hover:bg-slate-50 transition-colors ${isNew ? 'bg-indigo-50/50 animate-in fade-in duration-500' : ''}`}>
      <td className="px-8 py-5 font-medium text-on-background flex items-center gap-2">
        {isNew && <Sparkles size={14} className="text-indigo-500 shrink-0" />}
        {desc}
      </td>
      <td className="px-4 py-5 text-center">{qty}</td>
      <td className="px-4 py-5 text-on-surface-variant text-sm">{unit}</td>
      <td className="px-4 py-5 text-right font-medium">{rate}</td>
      <td className="px-8 py-5 text-right font-bold text-on-background">{amount}</td>
    </tr>
  );
}

function SubtaskList({ task, onUpdate }: { task: Task, onUpdate: (updatedTask: Task) => void }) {
  const [newSubtask, setNewSubtask] = useState('');
  const [isSuggesting, setIsSuggesting] = useState(false);

  const handleAddSubtask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubtask) return;
    
    const updatedSubtasks = [...(task.subtasks || []), { id: Date.now(), description: newSubtask, completed: false }];
    
    try {
      const res = await fetch(`/api/tasks/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subtasks: updatedSubtasks })
      });
      const data = await res.json();
      onUpdate(data);
      setNewSubtask('');
    } catch (err) {
      console.error("Failed to add subtask:", err);
    }
  };

  const handleSuggestSubtasks = async () => {
    setIsSuggesting(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Break down the following construction task into 3-5 specific, actionable subtasks: "${task.description}". Return the result as a JSON array of strings.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        }
      });

      const suggestions = JSON.parse(response.text);
      const newSubtasks = suggestions.map((desc: string, index: number) => ({
        id: Date.now() + index,
        description: desc,
        completed: false
      }));

      const updatedSubtasks = [...(task.subtasks || []), ...newSubtasks];
      
      const res = await fetch(`/api/tasks/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subtasks: updatedSubtasks })
      });
      const data = await res.json();
      onUpdate(data);
    } catch (err) {
      console.error("Failed to suggest subtasks:", err);
    } finally {
      setIsSuggesting(false);
    }
  };

  const toggleSubtask = async (subtaskId: number) => {
    const updatedSubtasks = task.subtasks.map(st => 
      st.id === subtaskId ? { ...st, completed: !st.completed } : st
    );
    
    try {
      const res = await fetch(`/api/tasks/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subtasks: updatedSubtasks })
      });
      const data = await res.json();
      onUpdate(data);
    } catch (err) {
      console.error("Failed to toggle subtask:", err);
    }
  };

  const deleteSubtask = async (subtaskId: number) => {
    const updatedSubtasks = task.subtasks.filter(st => st.id !== subtaskId);
    
    try {
      const res = await fetch(`/api/tasks/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subtasks: updatedSubtasks })
      });
      const data = await res.json();
      onUpdate(data);
    } catch (err) {
      console.error("Failed to delete subtask:", err);
    }
  };

  return (
    <div className="mt-4 ml-12 space-y-3 border-l-2 border-slate-100 pl-6 pb-2">
      {(task.subtasks || []).map(st => (
        <div key={st.id} className="flex items-center justify-between group/sub">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => toggleSubtask(st.id)}
              className={`transition-colors ${st.completed ? 'text-emerald-500' : 'text-slate-300 hover:text-primary'}`}
            >
              {st.completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
            </button>
            <span className={`text-xs font-medium ${st.completed ? 'text-slate-400 line-through' : 'text-slate-600'}`}>
              {st.description}
            </span>
          </div>
          <button 
            onClick={() => deleteSubtask(st.id)}
            className="opacity-0 group-hover/sub:opacity-100 p-1 text-slate-300 hover:text-red-500 transition-all"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ))}
      <form onSubmit={handleAddSubtask} className="flex items-center gap-3 mt-2">
        <input 
          type="text" 
          placeholder="Add subtask..." 
          value={newSubtask}
          onChange={e => setNewSubtask(e.target.value)}
          className="bg-transparent border-none text-xs font-medium text-slate-500 focus:ring-0 outline-none p-0 w-full placeholder:text-slate-300"
        />
        <div className="flex items-center gap-2">
          <button type="submit" className="text-primary hover:text-primary-dark transition-colors">
            <PlusCircle size={14} />
          </button>
          <button 
            type="button"
            onClick={handleSuggestSubtasks}
            disabled={isSuggesting}
            className="flex items-center gap-1 text-[10px] font-bold text-indigo-500 hover:text-indigo-600 transition-colors bg-indigo-50 px-2 py-1 rounded-md disabled:opacity-50"
          >
            {isSuggesting ? <Loader2 size={10} className="animate-spin" /> : <Wand2 size={10} />}
            {isSuggesting ? 'Thinking...' : 'AI Suggest'}
          </button>
        </div>
      </form>
    </div>
  );
}

function TimelineRow({ label, value }: any) {
  return (
    <div className="flex justify-between items-end border-b border-slate-100 pb-2">
      <span className="text-sm font-medium text-on-surface-variant">{label}</span>
      <span className="text-sm font-bold text-on-background">{value}</span>
    </div>
  );
}

function ChatMessage({ sender, message, isUser }: any) {
  return (
    <div className={`flex flex-col gap-1 ${isUser ? 'items-end' : ''}`}>
      <span className={`text-[10px] font-bold text-on-surface-variant uppercase ${isUser ? 'mr-3' : 'ml-3'}`}>{sender}</span>
      <div className={`p-4 text-sm leading-relaxed max-w-[90%] ${isUser ? 'primary-gradient-bg text-white rounded-2xl rounded-tr-none shadow-md' : 'bg-slate-50 text-on-background rounded-2xl rounded-tl-none'}`}>
        {message}
      </div>
    </div>
  );
}

function MeasurementsTab() {
  return (
    <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[600px] animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex-1 bg-slate-900 rounded-xl relative overflow-hidden flex items-center justify-center shadow-xl min-h-[400px]">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuANYum1exvBvbaWooFYXGUSrrO8NCBdZoioeK7OXG3fIazUi7Vko7-mXwJScvVjJ6Okc47OT4UAM3QK-XXUtMzMXx37xbELSTBWU6-H20iDP7c7UZrU4LcCDmEm4j-4al-zuD8GZqC5MbvmZ_Y1abZa6vMHCCFHqSxFNWubzWxTbAdRUdEHUC5ioTdpjW0tcwTzyxNqcvFaWwsiFl-AcG2Y-M4o8xnCGDaFSgudC0D9atE_NzzupTsb1VzAC_NEb2bDb0AcC7daCkY" 
          alt="Kitchen" 
          className="w-full h-full object-cover opacity-80" 
          referrerPolicy="no-referrer"
        />
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
          <line x1="200" y1="450" x2="800" y2="450" stroke="#b41340" strokeWidth="3" strokeLinecap="round" />
          <circle cx="200" cy="450" r="6" fill="#b41340" />
          <circle cx="800" cy="450" r="6" fill="#b41340" />
          <rect x="460" y="430" width="80" height="40" rx="20" fill="#b41340" />
          <text x="500" y="456" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">3.5m</text>

          <line x1="250" y1="150" x2="250" y2="450" stroke="#b41340" strokeWidth="3" strokeLinecap="round" />
          <circle cx="250" cy="150" r="6" fill="#b41340" />
          <circle cx="250" cy="450" r="6" fill="#b41340" />
          <rect x="210" y="280" width="80" height="40" rx="20" fill="#b41340" />
          <text x="250" y="306" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">2.4m</text>
        </svg>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-xl rounded-full p-2 flex gap-1 border border-white/20">
          <ToolbarButton icon={<ZoomIn size={20} />} />
          <ToolbarButton icon={<Hand size={20} />} />
          <div className="w-px h-8 bg-white/20 self-center mx-1"></div>
          <ToolbarButton icon={<Ruler size={20} />} active />
          <ToolbarButton icon={<Undo size={20} />} />
        </div>
      </div>
      <div className="w-full lg:w-48 flex flex-col gap-4 overflow-y-auto custom-scrollbar pr-2">
        <h3 className="font-bold text-sm tracking-widest text-on-surface-variant uppercase">Project Media</h3>
        <div>
          <p className="text-[10px] font-bold uppercase mb-2 text-primary tracking-widest">Before Photos</p>
          <div className="grid grid-cols-2 gap-2">
            <Thumbnail src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7toYvcdAHMIKeE-WsIJDftIxjk2WRf3dc-rKrSMICnh3eqYlRCb-jIeS3kJzFar89JmlzXqfTI5TtetX3S-U-38MONqIgNivFGxBcuyELqx27jSmalo1wSkTx8G14-qbHqJFl_Erhd0kgN-Fx22e_mmighv9Q14riWSVHh7vzUZkdSjP7IjCcSQLhmxobR5_SLCbwagL4PH1hPmaDvoCTp87Avv_tqW1oX0DP7iW7h5XgS_6Y6qF2opoW05lxxrxwNPFAFQPXzYw" />
            <Thumbnail src="https://lh3.googleusercontent.com/aida-public/AB6AXuAShH0lzJCeEAzgbDK0Yt7A5IYl46w4uyWZXwIpi4OmXSUPJ3t1GmS7J7NzWBUSI0Y8_bBq-fE8CjibNGLTmL3KE7jBEMF2T-UY1WCZ4eVabYOvNsZNiIv4aUYH_xL1CqY7GPzX1CsSLX57Mn7FY92yeGKX1-_UsX4j1Mw2LeqqAz2QRsg6IS3NUbWEt0kedlElLq3PXDPwX-3vaVVvMN34ZlmwwpwupuGhpkslPTofDUDPWL6NyEuVN4Pwtt_lQ4A7kFYEkIRkMN8" active />
          </div>
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase mb-2 text-secondary tracking-widest">Concept Renders</p>
          <div className="grid grid-cols-2 gap-2">
            <Thumbnail src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeP8IF6hImoNzsjXb9r34iJ7PF_rPUUO93UZ0YVR_WlgQFBQHTm5szTRxKWvKu_lYyA9OTxRAT1VTMoeg2nGE_Hg5yiKW657s6o7adR7iofS5zIWfzr8062GHGjJQ6EQAU0bKF87TmJBxhlYdxS6707TbZ_x_Yj5gd__K1sjNdE-7dINaSeGPV_in9A3UGcZM2rVI7iOO7Fp1d4qNCAwE3vMihEmZ_bRTyGNSCYURstAg8A0hw_Sb0NcVABZfZgY8I1CjbwyqJdL4" />
            <div className="aspect-square rounded-lg border-2 border-dashed border-outline-variant/30 flex items-center justify-center text-outline-variant hover:text-primary hover:border-primary transition-all cursor-pointer">
              <Camera size={20} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToolbarButton({ icon, active }: any) {
  return (
    <button className={`w-12 h-12 flex items-center justify-center rounded-full transition-colors ${active ? 'bg-error text-white' : 'text-white hover:bg-white/20'}`}>
      {icon}
    </button>
  );
}

function Thumbnail({ src, active }: any) {
  return (
    <div className={`aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer relative ${active ? 'border-primary' : 'border-transparent hover:border-primary/50'}`}>
      <img 
        src={src} 
        alt="Thumb" 
        className="w-full h-full object-cover" 
        referrerPolicy="no-referrer"
      />
      {active && (
        <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
          <CheckCircle className="text-white" size={24} />
        </div>
      )}
    </div>
  );
}

interface Subtask {
  id: number;
  description: string;
  completed: boolean;
}

interface Task {
  id: number;
  projectId: string;
  description: string;
  assignedTo: string;
  dueDate: string;
  reminderAt: string | null;
  completed: boolean;
  subtasks: Subtask[];
}

interface Toast {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
}

function TasksTab({ projectId }: { projectId: string }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTask, setNewTask] = useState({ description: '', assignedTo: '', dueDate: '', reminderAt: '' });
  const [isAdding, setIsAdding] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const notifiedTasks = useRef<Set<number>>(new Set());

  useEffect(() => {
    fetchTasks();
  }, [projectId]);

  // Reminder Check Loop
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      tasks.forEach(task => {
        if (task.reminderAt && !task.completed && !notifiedTasks.current.has(task.id)) {
          const reminderTime = new Date(task.reminderAt);
          if (now >= reminderTime) {
            addToast({
              id: `reminder-${task.id}`,
              title: 'Task Reminder',
              message: task.description,
              type: 'info'
            });
            notifiedTasks.current.add(task.id);
          }
        }
      });
    };

    const interval = setInterval(checkReminders, 10000); // Check every 10s
    return () => clearInterval(interval);
  }, [tasks]);

  const addToast = (toast: Toast) => {
    setToasts(prev => [...prev, toast]);
    setTimeout(() => {
      removeToast(toast.id);
    }, 6000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/tasks/${projectId}`);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.description) return;
    setIsAdding(true);
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newTask, projectId })
      });
      const addedTask = await res.json();
      setTasks([...tasks, addedTask]);
      setNewTask({ description: '', assignedTo: '', dueDate: '', reminderAt: '' });
      addToast({
        id: `added-${addedTask.id}`,
        title: 'Task Created',
        message: 'Your new task has been saved successfully.',
        type: 'success'
      });
    } catch (err) {
      console.error("Failed to add task:", err);
    } finally {
      setIsAdding(false);
    }
  };

  const toggleComplete = async (task: Task) => {
    try {
      const res = await fetch(`/api/tasks/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed })
      });
      const updatedTask = await res.json();
      setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
      if (updatedTask.completed) {
        addToast({
          id: `done-${task.id}`,
          title: 'Task Completed',
          message: 'Great job reaching a milestone!',
          type: 'success'
        });
      }
    } catch (err) {
      console.error("Failed to update task:", err);
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
      setTasks(tasks.filter(t => t.id !== id));
      addToast({
        id: `deleted-${id}`,
        title: 'Task Removed',
        message: 'The task has been deleted.',
        type: 'warning'
      });
    } catch (err) {
      console.error("Failed to delete task:", err);
    }
  };

  const handleTaskUpdate = (updatedTask: Task) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      {/* Toast Container */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              className={`pointer-events-auto w-80 p-4 rounded-2xl shadow-2xl border flex items-start gap-4 backdrop-blur-xl ${
                toast.type === 'success' ? 'bg-emerald-50/90 border-emerald-100 text-emerald-900' :
                toast.type === 'warning' ? 'bg-amber-50/90 border-amber-100 text-amber-900' :
                'bg-indigo-50/90 border-indigo-100 text-indigo-900'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                toast.type === 'success' ? 'bg-emerald-500 text-white' :
                toast.type === 'warning' ? 'bg-amber-500 text-white' :
                'bg-indigo-500 text-white'
              }`}>
                {toast.type === 'success' ? <CheckCircle2 size={20} /> : 
                 toast.type === 'warning' ? <Trash2 size={20} /> : 
                 <Bell size={20} />}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-sm">{toast.title}</h4>
                <p className="text-xs opacity-80 mt-0.5">{toast.message}</p>
              </div>
              <button onClick={() => removeToast(toast.id)} className="text-current opacity-40 hover:opacity-100">
                <X size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <PlusCircle className="text-primary" size={24} />
            Quick Task Entry
          </h3>
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full">
            <Sparkles size={14} className="text-primary" />
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">AI Assisted Planning</span>
          </div>
        </div>
        <form onSubmit={handleAddTask} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-4">
            <input 
              type="text" 
              placeholder="What needs to be done?" 
              value={newTask.description}
              onChange={e => setNewTask({...newTask, description: e.target.value})}
              className="w-full bg-slate-50 border-none rounded-2xl p-5 focus:ring-2 focus:ring-primary/20 outline-none font-medium text-base shadow-inner"
            />
          </div>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Assign to..." 
              value={newTask.assignedTo}
              onChange={e => setNewTask({...newTask, assignedTo: e.target.value})}
              className="w-full bg-slate-50 border-none rounded-xl p-4 pl-12 focus:ring-2 focus:ring-primary/20 outline-none font-medium text-sm"
            />
          </div>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="date" 
              value={newTask.dueDate}
              onChange={e => setNewTask({...newTask, dueDate: e.target.value})}
              className="w-full bg-slate-50 border-none rounded-xl p-4 pl-12 focus:ring-2 focus:ring-primary/20 outline-none font-medium text-sm"
            />
          </div>
          <div className="relative">
            <Bell className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="datetime-local" 
              value={newTask.reminderAt}
              onChange={e => setNewTask({...newTask, reminderAt: e.target.value})}
              className="w-full bg-slate-50 border-none rounded-xl p-4 pl-12 focus:ring-2 focus:ring-primary/20 outline-none font-medium text-sm"
            />
            <div className="absolute -top-2 left-4 bg-white px-1 text-[8px] font-bold text-primary uppercase tracking-widest">Set Reminder</div>
          </div>
          <button 
            type="submit"
            disabled={isAdding || !newTask.description}
            className="primary-gradient-bg text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isAdding ? <Loader2 className="animate-spin" size={20} /> : <PlusCircle size={20} />}
            Create Task
          </button>
        </form>
      </div>

      <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
        <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-lg">Active Roadmap</h3>
            <div className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-md uppercase tracking-widest">Live</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Overall Progress</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(tasks.filter(t => t.completed).length / (tasks.length || 1)) * 100}%` }}
                    className="h-full bg-emerald-500"
                  />
                </div>
                <span className="text-xs font-bold text-slate-900">
                  {Math.round((tasks.filter(t => t.completed).length / (tasks.length || 1)) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {loading ? (
          <div className="p-20 flex flex-col items-center justify-center text-slate-400 gap-4">
            <Loader2 className="animate-spin text-primary" size={40} />
            <p className="text-sm font-medium">Syncing with server...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="p-20 text-center text-slate-400">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <ListTodo size={32} className="opacity-20" />
            </div>
            <p className="text-sm font-bold text-slate-900 mb-1">No tasks yet</p>
            <p className="text-xs">Start by adding a task above to build your project roadmap.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {tasks.sort((a, b) => Number(a.completed) - Number(b.completed)).map(task => (
              <motion.div 
                layout
                key={task.id} 
                className={`p-6 flex flex-col hover:bg-slate-50/80 transition-all group border-l-4 ${task.completed ? 'border-transparent' : 'border-primary'}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-5 flex-1">
                    <button 
                      onClick={() => toggleComplete(task)}
                      className={`transition-all transform active:scale-90 ${task.completed ? 'text-emerald-500' : 'text-slate-300 hover:text-primary'}`}
                    >
                      {task.completed ? <CheckCircle2 size={28} /> : <Circle size={28} />}
                    </button>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className={`font-bold text-base ${task.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                          {task.description}
                        </p>
                        {task.reminderAt && !task.completed && (
                          <div className="flex items-center gap-1 px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-[9px] font-bold uppercase tracking-widest">
                            <Bell size={10} /> Reminder Set
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-6 mt-2">
                        <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          <User size={14} className="text-slate-300" /> {task.assignedTo || 'Unassigned'}
                        </span>
                        <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          <Calendar size={14} className="text-slate-300" /> {task.dueDate || 'No date'}
                        </span>
                        {task.reminderAt && (
                          <span className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
                            <Clock size={14} className="text-indigo-200" /> {new Date(task.reminderAt).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => deleteTask(task.id)}
                      className="opacity-0 group-hover:opacity-100 p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
                
                {/* Subtasks Section */}
                <SubtaskList task={task} onUpdate={handleTaskUpdate} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-indigo-500/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center">
              <Bot size={32} className="text-indigo-200" />
            </div>
            <div>
              <h4 className="text-lg font-bold">AI Task Optimizer</h4>
              <p className="text-indigo-200 text-sm">I've noticed you have 3 tasks due this Friday. Would you like me to prioritize them?</p>
            </div>
          </div>
          <button className="bg-white text-indigo-900 font-bold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors whitespace-nowrap">
            Optimize Schedule
          </button>
        </div>
      </div>
    </div>
  );
}
