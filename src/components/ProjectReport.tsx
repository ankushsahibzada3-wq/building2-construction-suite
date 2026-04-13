import React from 'react';
import { 
  FileText, 
  Download, 
  ChevronLeft, 
  Sparkles, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  DollarSign,
  BarChart3
} from 'lucide-react';

interface ProjectReportProps {
  onBack: () => void;
}

export default function ProjectReport({ onBack }: ProjectReportProps) {
  return (
    <div className="min-h-full bg-slate-50 p-6 md:p-10 animate-in fade-in duration-500">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="p-2 hover:bg-white rounded-full transition-colors text-slate-500"
            >
              <ChevronLeft size={24} />
            </button>
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest mb-1">
                <FileText size={14} />
                Project Report
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Bayview Apartment Refurb</h1>
            </div>
          </div>
          <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-900/20">
            <Download size={20} />
            Download PDF
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Scope Overview */}
            <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <BarChart3 className="text-primary" size={22} />
                Scope Overview
              </h3>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  The Bayview Apartment Refurbishment project involves a complete interior overhaul of a 120sqm penthouse. 
                  The primary focus is on high-end finishes, modernizing the kitchen and bathroom facilities, and 
                  upgrading the electrical systems to meet current NZ standards.
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 list-none p-0">
                  <li className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl">
                    <CheckCircle2 className="text-emerald-500 shrink-0 mt-1" size={18} />
                    <span className="text-sm font-medium text-slate-700">Full interior repainting with premium matte finish</span>
                  </li>
                  <li className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl">
                    <CheckCircle2 className="text-emerald-500 shrink-0 mt-1" size={18} />
                    <span className="text-sm font-medium text-slate-700">Kitchen cabinetry and island installation</span>
                  </li>
                  <li className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl">
                    <CheckCircle2 className="text-emerald-500 shrink-0 mt-1" size={18} />
                    <span className="text-sm font-medium text-slate-700">Bathroom plumbing and fixture rough-in</span>
                  </li>
                  <li className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl">
                    <CheckCircle2 className="text-emerald-500 shrink-0 mt-1" size={18} />
                    <span className="text-sm font-medium text-slate-700">LED lighting and smart home integration</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Material Costs */}
            <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <DollarSign className="text-primary" size={22} />
                  Material Costs
                </h3>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Market Rates: NZD</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Item</th>
                      <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 text-right">Qty</th>
                      <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 text-right">Rate</th>
                      <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    <ReportRow item="Premium Wall Paint" qty="180 sqm" rate="$42.00" total="$7,560.00" />
                    <ReportRow item="H1.2 Timber Framing" qty="45 m" rate="$18.50" total="$832.50" />
                    <ReportRow item="Custom Kitchen Island" qty="1 sum" rate="$3,200.00" total="$3,200.00" />
                    <ReportRow item="LED Downlights" qty="8 ea" rate="$65.00" total="$520.00" />
                    <ReportRow item="Engineered Oak Flooring" qty="45 sqm" rate="$110.00" total="$4,950.00" />
                  </tbody>
                  <tfoot>
                    <tr className="bg-slate-900 text-white">
                      <td colSpan={3} className="py-4 px-6 font-bold rounded-l-2xl">Total Estimated Cost</td>
                      <td className="py-4 px-6 font-extrabold text-right rounded-r-2xl">$17,062.50</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </section>
          </div>

          {/* Sidebar Content */}
          <div className="space-y-8">
            {/* Timeline */}
            <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Clock className="text-primary" size={20} />
                Project Timeline
              </h3>
              <div className="space-y-6">
                <TimelineItem label="Phase 1: Prep & Demo" duration="3 Days" status="completed" />
                <TimelineItem label="Phase 2: Rough-in" duration="4 Days" status="current" />
                <TimelineItem label="Phase 3: Finishing" duration="5 Days" status="upcoming" />
                <TimelineItem label="Phase 4: Handover" duration="2 Days" status="upcoming" />
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-slate-900">Total Duration</span>
                    <span className="text-lg font-extrabold text-primary">14 Days</span>
                  </div>
                </div>
              </div>
            </section>

            {/* AI Insights */}
            <section className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2 relative z-10">
                <Sparkles className="text-primary" size={20} />
                AI-Driven Insights
              </h3>
              <div className="space-y-4 relative z-10">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="flex items-center gap-2 text-primary mb-2">
                    <TrendingUp size={16} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Cost Efficiency</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Bulk ordering timber and paint through Wellington suppliers could reduce material costs by <span className="text-white font-bold">8.5%</span>.
                  </p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="flex items-center gap-2 text-amber-500 mb-2">
                    <AlertCircle size={16} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Risk Analysis</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Potential delay identified in Phase 2 due to custom cabinetry lead times. Recommend ordering 5 days earlier.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportRow({ item, qty, rate, total }: any) {
  return (
    <tr>
      <td className="py-4 text-sm font-medium text-slate-700">{item}</td>
      <td className="py-4 text-sm text-slate-500 text-right">{qty}</td>
      <td className="py-4 text-sm text-slate-500 text-right">{rate}</td>
      <td className="py-4 text-sm font-bold text-slate-900 text-right">{total}</td>
    </tr>
  );
}

function TimelineItem({ label, duration, status }: any) {
  const statusConfig = {
    completed: { color: 'bg-emerald-500', label: 'Done' },
    current: { color: 'bg-primary animate-pulse', label: 'In Progress' },
    upcoming: { color: 'bg-slate-200', label: 'Scheduled' }
  }[status as 'completed' | 'current' | 'upcoming'];

  return (
    <div className="flex items-start gap-4">
      <div className={`w-2 h-2 rounded-full mt-2 ${statusConfig.color}`}></div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <span className="text-sm font-bold text-slate-700">{label}</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase">{duration}</span>
        </div>
        <span className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">{statusConfig.label}</span>
      </div>
    </div>
  );
}
