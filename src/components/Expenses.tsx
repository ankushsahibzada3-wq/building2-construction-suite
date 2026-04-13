import React, { useState, useRef, useEffect } from 'react';
import { 
  PlusCircle, 
  Receipt, 
  Timer, 
  Brain, 
  ChevronRight, 
  Wrench, 
  ShoppingCart, 
  Truck, 
  Camera, 
  Eye, 
  StopCircle, 
  Edit3,
  X,
  Sparkles,
  BarChart3,
  Target,
  AlertTriangle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  Legend
} from 'recharts';

const budgetData = [
  { name: 'Materials', budget: 0, actual: 0 },
  { name: 'Equipment', budget: 0, actual: 0 },
  { name: 'Subcontractors', budget: 0, actual: 0 },
  { name: 'Fuel/Travel', budget: 0, actual: 0 },
];

const projects = [];

export default function Expenses() {
  const [showCamera, setShowCamera] = useState(false);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Materials');
  const [project, setProject] = useState('prj1');
  const [amount, setAmount] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // AI Categorization Logic
  useEffect(() => {
    const lowerDesc = description.toLowerCase();
    if (lowerDesc.includes('timber') || lowerDesc.includes('paint') || lowerDesc.includes('screw') || lowerDesc.includes('bunnings')) {
      setCategory('Materials');
    } else if (lowerDesc.includes('hire') || lowerDesc.includes('tool') || lowerDesc.includes('drill')) {
      setCategory('Equipment Hire');
    } else if (lowerDesc.includes('plumber') || lowerDesc.includes('electrician') || lowerDesc.includes('labor')) {
      setCategory('Subcontractor');
    } else if (lowerDesc.includes('fuel') || lowerDesc.includes('bp') || lowerDesc.includes('travel')) {
      setCategory('Fuel/Travel');
    }
  }, [description]);

  const startCamera = async () => {
    setShowCamera(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setShowCamera(false);
  };

  const handleScan = () => {
    setIsScanning(true);
    // Simulate AI scanning
    setTimeout(() => {
      setDescription('Bunnings Warehouse - Timber & Screws');
      setAmount('142.50');
      setIsScanning(false);
      stopCamera();
    }, 2000);
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto pb-32 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight primary-gradient-text">Expenses & Flow</h2>
          <p className="text-on-surface-variant mt-2 font-medium">Real-time cost tracking and budget analysis.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <div className="bg-white glass-card px-6 py-4 rounded-2xl flex flex-col shadow-sm border border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Total Spent (MTD)</span>
            <span className="text-2xl font-bold tracking-tighter text-slate-900">$0.00</span>
          </div>
          <div className="bg-white glass-card px-6 py-4 rounded-2xl flex flex-col shadow-sm border border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Budget Remaining</span>
            <span className="text-2xl font-bold tracking-tighter text-emerald-600">$0.00</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Input & Visualization */}
        <div className="lg:col-span-8 space-y-8">
          {/* Budget vs Actual Chart */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <BarChart3 className="text-primary" size={24} />
                Budget vs. Actual Spending
              </h3>
              <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 bg-slate-200 rounded-sm"></div>
                  <span>Budget</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 bg-primary rounded-sm"></div>
                  <span>Actual</span>
                </div>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={budgetData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }} 
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="budget" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={30} />
                  <Bar dataKey="actual" radius={[4, 4, 0, 0]} barSize={30}>
                    {budgetData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.actual > entry.budget ? '#ef4444' : '#4f46e5'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            {budgetData.some(d => d.actual > d.budget) && (
              <div className="mt-6 p-4 bg-red-50 rounded-2xl flex items-center gap-3 border border-red-100">
                <AlertTriangle className="text-red-500" size={20} />
                <p className="text-xs text-red-700 font-medium">
                  Alert: <span className="font-bold">Equipment Hire</span> is currently 22% over budget.
                </p>
              </div>
            )}
          </div>

          {/* Log Expense Form */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2 relative z-10">
              <PlusCircle className="text-primary" size={24} />
              Log New Expense
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Project Link</label>
                <select 
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  className="bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 outline-none font-medium text-sm"
                >
                  {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Date</label>
                <input type="date" defaultValue="2024-05-24" className="bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 outline-none font-medium text-sm" />
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1 flex justify-between">
                  Description
                  {description && (
                    <span className="text-primary flex items-center gap-1 normal-case tracking-normal">
                      <Sparkles size={12} /> AI Categorizing...
                    </span>
                  )}
                </label>
                <input 
                  type="text" 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Bunnings - Timber & Screws" 
                  className="bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 outline-none font-medium text-sm" 
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Category</label>
                <div className="relative">
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 outline-none font-medium text-sm appearance-none"
                  >
                    <option>Materials</option>
                    <option>Equipment Hire</option>
                    <option>Subcontractor</option>
                    <option>Fuel/Travel</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <ChevronRight size={16} className="rotate-90" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Amount (NZD)</label>
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00" 
                  className="bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 outline-none font-bold text-lg" 
                />
              </div>
              <div className="md:col-span-2 flex gap-4 mt-4">
                <button 
                  onClick={startCamera}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <Camera size={20} /> Scan Receipt
                </button>
                <button className="flex-1 primary-gradient-bg text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-95 transition-all">
                  Save Expense
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Recent & Insights */}
        <div className="lg:col-span-4 space-y-8">
          {/* Recent Receipts */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Receipt className="text-secondary" size={24} />
              Recent Receipts
            </h3>
            <div className="space-y-4">
              <p className="text-center text-slate-400 py-8 text-sm italic">No recent receipts logged.</p>
            </div>
            <button className="w-full mt-6 py-4 text-sm font-bold text-primary bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors">
              View All History
            </button>
          </div>

          {/* AI Insights */}
          <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 relative z-10">
              <Brain className="text-emerald-400" size={24} />
              AI Insights
            </h3>
            <div className="space-y-4 relative z-10">
              <div className="p-5 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center gap-2 text-emerald-400 mb-2">
                  <Target size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Saving Opportunity</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Switching to <span className="text-white font-bold">SteelCo NZ</span> for bulk framing could save you <span className="text-emerald-400 font-bold">$1,200</span> on the Skyline project.
                </p>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer">
                <div>
                  <p className="text-sm font-bold">Review Supplier Rates</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Suggested Action</p>
                </div>
                <ChevronRight size={16} className="text-slate-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Camera Modal */}
      {showCamera && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-6">
          <button 
            onClick={stopCamera}
            className="absolute top-6 right-6 p-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-colors"
          >
            <X size={24} />
          </button>
          
          <div className="w-full max-w-md aspect-[3/4] bg-slate-800 rounded-3xl overflow-hidden relative border-2 border-white/20">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full h-full object-cover"
            />
            
            {/* Scanning Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-64 h-80 border-2 border-primary/50 rounded-2xl relative">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-lg"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-lg"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-lg"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-lg"></div>
                
                {isScanning && (
                  <div className="absolute inset-x-0 top-0 h-1 bg-primary shadow-[0_0_15px_rgba(79,70,229,0.8)] animate-scan"></div>
                )}
              </div>
              <p className="text-white/70 text-xs font-bold uppercase tracking-widest mt-6">Align receipt within frame</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center gap-4">
            <button 
              onClick={handleScan}
              disabled={isScanning}
              className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-xl active:scale-90 transition-transform disabled:opacity-50"
            >
              <div className="w-16 h-16 rounded-full border-4 border-slate-900"></div>
            </button>
            <span className="text-white text-sm font-bold">
              {isScanning ? 'AI Processing...' : 'Capture Receipt'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function ReceiptRow({ title, date, amount, project, icon, color, bg }: any) {
  return (
    <div className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all group cursor-pointer border border-transparent hover:border-slate-100">
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-2xl ${bg} ${color} flex items-center justify-center shadow-sm`}>
          {icon}
        </div>
        <div>
          <p className="text-sm font-bold text-slate-900">{title}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">{date}</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span className="text-[10px] text-primary uppercase tracking-widest font-bold">{project}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="font-bold text-slate-900">{amount}</span>
        <button className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-primary transition-all">
          <Eye size={16} />
        </button>
      </div>
    </div>
  );
}

