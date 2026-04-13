/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Calculator, 
  Users, 
  Bot, 
  Archive, 
  PlusCircle,
  Settings,
  Bell,
  Search,
  Receipt,
  Lightbulb,
  Briefcase,
  Construction,
  MessageSquare,
  User
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import ProjectEditor from './components/ProjectEditor';
import Portfolio from './components/Portfolio';
import Expenses from './components/Expenses';
import StrategyLab from './components/StrategyLab';
import AIAssistant from './components/AIAssistant';
import ProjectReport from './components/ProjectReport';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard onNavigate={setCurrentView} />;
      case 'project-editor': return <ProjectEditor onGenerateReport={() => setCurrentView('project-report')} />;
      case 'portfolio': return <Portfolio onNavigate={setCurrentView} />;
      case 'expenses': return <Expenses />;
      case 'strategy': return <StrategyLab />;
      case 'ai-assistant': return <AIAssistant />;
      case 'project-report': return <ProjectReport onBack={() => setCurrentView('project-editor')} />;
      default: return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-sans flex overflow-hidden">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 bg-slate-50 border-r border-slate-200 z-40">
        <div className="p-6 mb-2">
          <h1 className="font-bold text-slate-900 text-xl tracking-tight">Building2</h1>
          <p className="text-xs font-medium text-on-surface-variant uppercase tracking-widest">Construction Suite</p>
        </div>
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} />
          <NavItem icon={<Calculator size={20} />} label="Estimates" active={currentView === 'project-editor'} onClick={() => setCurrentView('project-editor')} />
          <NavItem icon={<Briefcase size={20} />} label="Portfolio" active={currentView === 'portfolio'} onClick={() => setCurrentView('portfolio')} />
          <NavItem icon={<Receipt size={20} />} label="Expenses" active={currentView === 'expenses'} onClick={() => setCurrentView('expenses')} />
          <NavItem icon={<Lightbulb size={20} />} label="Strategy Lab" active={currentView === 'strategy'} onClick={() => setCurrentView('strategy')} />
          <NavItem icon={<Users size={20} />} label="Clients" />
          <NavItem icon={<Bot size={20} />} label="AI Assistant" active={currentView === 'ai-assistant'} onClick={() => setCurrentView('ai-assistant')} />
          <NavItem icon={<Archive size={20} />} label="Archive" />
        </nav>
        <div className="p-4 mt-auto">
          <button 
            onClick={() => setCurrentView('project-editor')}
            className="w-full primary-gradient-bg text-white py-3 rounded-xl font-bold shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <PlusCircle size={18} />
            New Quote
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 flex flex-col h-screen overflow-hidden">
        {/* Topbar */}
        <header className="bg-white/95 backdrop-blur-xl sticky top-0 z-30 border-b border-slate-100 shadow-sm flex justify-between items-center px-6 py-4">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-extrabold bg-gradient-to-r from-indigo-700 to-purple-600 bg-clip-text text-transparent md:hidden">QuotePro</span>
            <div className="hidden lg:flex items-center bg-surface-container-low px-4 py-2 rounded-full">
              <Search size={18} className="text-on-surface-variant mr-2" />
              <input type="text" placeholder="Search..." className="bg-transparent border-none focus:ring-0 text-sm w-48 outline-none" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <Bell size={20} />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <Settings size={20} />
            </button>
            <div className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-white font-bold overflow-hidden border-2 border-white shadow-sm cursor-pointer">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnN5jkT0NeUO2KFsJAW9PSItHDjja5Vp1px8AbVygdHxkSazRocbuw1jPDHthrstZGYpv18tZZBP3UinjnvwLhkZUCABgTtiO0H02t8j97Zu3KZgukQnxzcgp4Gj7VXDDP2VnkMithMhNWkDufci4gYlrqcSV07ZeeWdP2mR3dyt7LjOySzZp4M0hHtUVtpf3CgZO2MiwGB_3z-H5hQ-3zjbVTjhezjCH6B8Qy4xSRWpIWcSQZxUn8Y7uKJgp4e6WTLdDF24_NR_4" 
                alt="User" 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </header>

        {/* Scrollable View Area */}
        <div className="flex-1 overflow-y-auto bg-surface">
          {renderView()}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-xl border-t border-slate-100 z-50 flex justify-around items-center px-4 py-3 pb-safe">
        <MobileNavItem icon={<Construction size={24} />} label="Projects" active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} />
        <MobileNavItem icon={<Calculator size={24} />} label="Estimates" active={currentView === 'project-editor'} onClick={() => setCurrentView('project-editor')} />
        <MobileNavItem icon={<MessageSquare size={24} />} label="AI Chat" active={currentView === 'ai-assistant'} onClick={() => setCurrentView('ai-assistant')} />
        <MobileNavItem icon={<User size={24} />} label="Profile" />
      </nav>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:bg-slate-200/50 hover:translate-x-1'}`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}

function MobileNavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center justify-center p-2 ${active ? 'text-indigo-600' : 'text-slate-400'}`}>
      <div className={`${active ? 'bg-indigo-50 p-2 rounded-full' : ''}`}>
        {icon}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest mt-1 hidden sm:block">{label}</span>
    </button>
  );
}
