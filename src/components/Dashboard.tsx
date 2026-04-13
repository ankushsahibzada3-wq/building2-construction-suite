import React, { useState, useEffect } from 'react';
import { Search, PlusCircle, Copy, Trash2, Image as ImageIcon, ListTodo, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Dashboard({ onNavigate }: { onNavigate: (view: string) => void }) {
  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto pb-32 md:pb-10 space-y-12">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-on-background mb-2">
            Welcome, <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Fox</span>
          </h1>
          <p className="text-on-surface-variant font-medium">Monday, October 23rd, 2023</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <StatCard title="Open Quotes" value="0" color="indigo" />
          <StatCard title="Portfolio" value="0" color="purple" />
          <StatCard title="Avg. Rating" value="0.0" color="emerald" icon="★" />
        </div>
      </header>

      {/* Interactive Image Carousel Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-on-background">Featured Projects</h2>
        <ImageCarousel />
      </section>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-grow w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
          <input 
            type="text" 
            placeholder="Search projects by ID, name or client..." 
            className="w-full pl-12 pr-4 py-4 bg-surface-container-high rounded-xl border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
        </div>
        <HoverButton onClick={() => onNavigate('project-editor')} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          onClick={() => onNavigate('project-editor')}
          className="border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center p-8 text-slate-400 hover:text-primary hover:border-primary transition-colors cursor-pointer min-h-[300px]"
        >
          <PlusCircle size={40} className="mb-2" />
          <p className="font-bold">Start New Draft</p>
        </div>
      </div>
    </div>
  );
}

function ImageCarousel() {
  const images = [
    {
      url: "https://picsum.photos/seed/kitchen/1200/600",
      title: "Modern Kitchen Concept",
      desc: "Sleek lines and premium finishes."
    },
    {
      url: "https://picsum.photos/seed/deck/1200/600",
      title: "Outdoor Living Space",
      desc: "Seamless integration with nature."
    },
    {
      url: "https://picsum.photos/seed/bath/1200/600",
      title: "Luxury Bathroom Suite",
      desc: "Spa-like experience at home."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative group overflow-hidden rounded-2xl aspect-[2/1] md:aspect-[3/1] shadow-xl">
      <div 
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((img, i) => (
          <div key={i} className="w-full h-full shrink-0 relative">
            <img 
              src={img.url} 
              alt={img.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
              <h3 className="text-2xl md:text-3xl font-bold">{img.title}</h3>
              <p className="text-sm md:text-base opacity-90">{img.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/40"
      >
        <ChevronLeft size={24} />
      </button>
      <button 
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/40"
      >
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button 
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`w-2 h-2 rounded-full transition-all ${currentIndex === i ? 'bg-white w-6' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
}

function HoverButton({ onClick }: { onClick: () => void }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button 
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`w-full md:w-auto px-8 py-4 font-bold rounded-xl shadow-lg transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 whitespace-nowrap ${
        isHovered 
          ? 'bg-gradient-to-r from-primary to-secondary text-white scale-105 shadow-primary/30' 
          : 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-emerald-500/20'
      }`}
    >
      <PlusCircle size={20} className={`transition-transform duration-500 ${isHovered ? 'rotate-90' : ''}`} />
      {isHovered ? 'Ready to Build?' : 'Create New Project'}
    </button>
  );
}

function StatCard({ title, value, color, icon }: { title: string, value: string, color: string, icon?: string }) {
  const borderColors: Record<string, string> = {
    indigo: 'border-indigo-500',
    purple: 'border-purple-500',
    emerald: 'border-emerald-500'
  };
  const textColors: Record<string, string> = {
    indigo: 'text-primary',
    purple: 'text-secondary',
    emerald: 'text-emerald-600'
  };

  return (
    <div className={`glass-card p-6 rounded-lg shadow-sm border-l-4 ${borderColors[color]}`}>
      <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">{title}</p>
      <div className="flex items-center gap-1">
        <p className={`text-2xl font-extrabold ${textColors[color]}`}>{value}</p>
        {icon && <span className="text-emerald-500 text-sm ml-1">{icon}</span>}
      </div>
    </div>
  );
}

function ProjectCard({ id, title, client, value, photos, tasks, onClick }: any) {
  return (
    <div onClick={onClick} className="glass-card rounded-xl shadow-sm group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden cursor-pointer">
      <div className="h-2 w-full bg-gradient-to-r from-primary to-secondary"></div>
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-surface-container-low text-on-surface-variant rounded-full">{id}</span>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-2 hover:bg-slate-100 text-outline rounded-lg"><Copy size={16} /></button>
            <button className="p-2 hover:bg-red-50 text-error rounded-lg"><Trash2 size={16} /></button>
          </div>
        </div>
        <h3 className="text-xl font-bold text-on-background mb-1">{title}</h3>
        <p className="text-on-surface-variant text-sm mb-6">Client: {client}</p>
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-outline mb-1">Total Value</p>
            <p className="text-2xl font-extrabold text-emerald-600">{value}</p>
          </div>
          <div className="flex gap-4">
            <div className="text-center">
              <ImageIcon size={20} className="text-primary mx-auto mb-1" />
              <p className="text-[10px] font-bold">{photos}</p>
            </div>
            <div className="text-center">
              <ListTodo size={20} className="text-primary mx-auto mb-1" />
              <p className="text-[10px] font-bold">{tasks}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
