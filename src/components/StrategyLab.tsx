import React from 'react';
import { Bot, Lightbulb, CheckCircle, ChevronRight, MessageSquare, Send, Users, Calendar, MapPin, FileText } from 'lucide-react';

export default function StrategyLab() {
  return (
    <div className="flex flex-col lg:flex-row h-full">
      <div className="flex-1 p-6 md:p-10 overflow-y-auto pb-32 lg:pb-10">
        <header className="mb-8">
          <nav className="flex items-center gap-2 text-on-surface-variant mb-2 text-xs font-semibold uppercase tracking-wider">
            <span>Strategy Lab</span>
            <ChevronRight size={14} />
            <span className="text-primary">Skyline Residence Phase 2</span>
          </nav>
          <h2 className="text-4xl font-extrabold tracking-tight primary-gradient-text">Project Dashboard</h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm border-t-4 border-indigo-500">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Calendar className="text-indigo-500" size={20} />
              Construction Roadmap
            </h3>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
              <RoadmapStep title="Foundation & Framing" date="Week 1-2" status="completed" />
              <RoadmapStep title="Plumbing & Electrical Rough-in" date="Week 3-4" status="current" />
              <RoadmapStep title="Insulation & Drywall" date="Week 5" status="upcoming" />
              <RoadmapStep title="Interior Finishes" date="Week 6-7" status="upcoming" />
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm border-t-4 border-amber-500">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <MapPin className="text-amber-500" size={20} />
                Key Materials
              </h3>
              <ul className="space-y-4">
                <MaterialItem name="Structural Steel Beams" supplier="SteelCo NZ" status="Delivered" />
                <MaterialItem name="Premium Oak Flooring" supplier="Timberland" status="In Transit" />
                <MaterialItem name="Custom Kitchen Cabinetry" supplier="DesignCraft" status="Ordered" />
              </ul>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm border-t-4 border-emerald-500">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <CheckCircle className="text-emerald-500" size={20} />
                Step-by-Step Quality Guide
              </h3>
              <div className="space-y-4">
                <QualityCheck task="Verify framing squareness before drywall" />
                <QualityCheck task="Pressure test plumbing lines" />
                <QualityCheck task="Inspect electrical wiring against NZECP" />
              </div>
              <button className="w-full mt-6 py-3 text-sm font-bold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors">
                View Full Checklist
              </button>
            </div>
          </div>
        </div>
      </div>

      <aside className="w-full lg:w-80 bg-slate-900 text-white flex flex-col h-[50vh] lg:h-auto shrink-0">
        <div className="p-6 border-b border-slate-800">
          <h3 className="font-bold text-sm uppercase tracking-wider flex items-center gap-2">
            <Users size={18} className="text-indigo-400" /> Active Agents
          </h3>
          <div className="flex gap-2 mt-4">
            <AgentAvatar name="Architect AI" color="bg-indigo-500" active />
            <AgentAvatar name="Estimator Bot" color="bg-emerald-500" />
            <AgentAvatar name="Compliance Checker" color="bg-amber-500" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          <ChatMessage sender="Architect AI" message="I've reviewed the latest structural changes. The load-bearing wall modification requires an updated beam specification." />
          <ChatMessage sender="You" message="Can you generate the updated spec for the engineer?" isUser />
          <ChatMessage sender="Architect AI" message={<span>Certainly. I've drafted the <span className="text-indigo-300 underline cursor-pointer">Beam Specification v2.pdf</span> based on the new load calculations.</span>} />
        </div>
        <div className="p-6 border-t border-slate-800 bg-slate-950">
          <div className="relative">
            <input type="text" placeholder="Collaborate with agents..." className="w-full bg-slate-800 border-0 rounded-2xl px-5 py-4 text-sm text-white focus:ring-2 focus:ring-indigo-500 outline-none pr-12 placeholder:text-slate-500" />
            <button className="absolute right-2 top-2 w-10 h-10 bg-indigo-600 hover:bg-indigo-500 rounded-xl flex items-center justify-center text-white transition-colors">
              <Send size={18} />
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

function RoadmapStep({ title, date, status }: any) {
  const statusColors: any = {
    completed: 'bg-emerald-500',
    current: 'bg-indigo-500 ring-4 ring-indigo-500/20',
    upcoming: 'bg-slate-300'
  };

  return (
    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
      <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-200 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10">
        <div className={`w-3 h-3 rounded-full ${statusColors[status]}`}></div>
      </div>
      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
        <div className="flex items-center justify-between mb-1">
          <h4 className="font-bold text-sm text-on-background">{title}</h4>
        </div>
        <p className="text-xs text-on-surface-variant font-medium uppercase tracking-widest">{date}</p>
      </div>
    </div>
  );
}

function MaterialItem({ name, supplier, status }: any) {
  const statusColors: any = {
    'Delivered': 'text-emerald-600 bg-emerald-50',
    'In Transit': 'text-indigo-600 bg-indigo-50',
    'Ordered': 'text-amber-600 bg-amber-50'
  };

  return (
    <li className="flex items-center justify-between p-3 hover:bg-surface-container-low rounded-lg transition-colors">
      <div>
        <p className="text-sm font-bold text-on-background">{name}</p>
        <p className="text-[10px] text-on-surface-variant uppercase tracking-widest mt-1">{supplier}</p>
      </div>
      <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${statusColors[status]}`}>
        {status}
      </span>
    </li>
  );
}

function QualityCheck({ task }: any) {
  return (
    <div className="flex items-start gap-3 p-3 border border-slate-100 rounded-lg hover:border-emerald-200 transition-colors cursor-pointer group">
      <div className="w-5 h-5 rounded border-2 border-slate-300 flex items-center justify-center mt-0.5 group-hover:border-emerald-500 transition-colors"></div>
      <p className="text-sm text-on-background font-medium">{task}</p>
    </div>
  );
}

function AgentAvatar({ name, color, active }: any) {
  return (
    <div className="relative group cursor-pointer">
      <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center text-white font-bold shadow-lg ${active ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900' : 'opacity-70 hover:opacity-100'} transition-all`}>
        {name.charAt(0)}
      </div>
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-slate-800 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20">
        {name}
      </div>
    </div>
  );
}

function ChatMessage({ sender, message, isUser }: any) {
  return (
    <div className={`flex flex-col gap-1 ${isUser ? 'items-end' : ''}`}>
      <span className={`text-[10px] font-bold text-slate-400 uppercase ${isUser ? 'mr-3' : 'ml-3'}`}>{sender}</span>
      <div className={`p-4 text-sm leading-relaxed max-w-[90%] ${isUser ? 'bg-indigo-600 text-white rounded-2xl rounded-tr-none shadow-md' : 'bg-slate-800 text-slate-200 rounded-2xl rounded-tl-none'}`}>
        {message}
      </div>
    </div>
  );
}
