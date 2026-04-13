import React from 'react';
import { Download, Star, ArrowRight, TrendingUp, Quote, User } from 'lucide-react';

export default function Portfolio({ onNavigate }: { onNavigate: (view: string) => void }) {
  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto pb-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.15em] text-secondary mb-2 block">Our Showcase</span>
          <h1 className="text-5xl md:text-6xl font-extrabold primary-gradient-text leading-tight tracking-tighter">
            Company Portfolio
          </h1>
        </div>
        <button className="flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 active:scale-95 transition-all">
          <Download size={20} />
          Download Portfolio
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
          <PortfolioCard 
            title="Kitchen Renovation" 
            client="John Smith" 
            value="$42,500" 
            rating="5.0" 
            tag="Renovation" 
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuD_rEhiCwyzDBX8rF7bMuAXDe7nwTGpUCc0VlyZuqXH89xP33wpFDsBzWrPJnM-KlBkuRZ3nSYhaRwWmaJVOnIBXM6ZBh41lKTHgUD1BFINi-4FF9R38FEFhfvoYFweBg1tqy7P2ig_rIr8KNBsE9eHj-fTyPkPTb2Mv051qysa8iQXWP5Mp9-z5ni-RW3Ynbp4fewG1yov99Ks86PJZzDsdUXoIqTOzgv3OoWrhNuC_AnXnvdX9xXNOySl1wuKAtxQB_GDXefebWw" 
            onClick={() => onNavigate('project-editor')}
          />
          <PortfolioCard 
            title="Auckland Villa" 
            client="Sarah Williams" 
            value="$185,000" 
            rating="4.9" 
            tag="Exterior" 
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuAj8jldSLkURRsVcsTbIYyNQQ59Yrkf1VWV1rMibamg97-FPaKsjCNNjdzSkICB95ASs2ZDsExJc61lWZ8GrSPqpLTQVch7xJZ_0gPyARhSSDJ8JSlu_HVbCCgIdmX2Y2blaQvJQxDYjeJ2hKJC4kn7uqln_mYptuhXkR70eXTjoeyStyXL2NOPYKJ47Pa7XrD2zA4VhcU-bdt_2I5moLJEX8kJEWvbESnHLYGGQawzmlHHC2Uc4gI9CYiQEWeXNVREcnhP4jYEMkc" 
            onClick={() => onNavigate('project-editor')}
          />
          <PortfolioCard 
            title="Modern Ensuite" 
            client="David Chen" 
            value="$28,900" 
            rating="5.0" 
            tag="Bathroom" 
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuCK9Zdu0GWOj1gvWH-uC6a0e8DonJvvo5qA8amEAOYhUnQ05EAvMERTeJk2virfLZceoHt4ogCoXlzZ7HQo2894z-53mx1fKTCFXi_lxe9Wlyn6XuxbLKCs1xvJR8LvdRon5CUlWVXSBxucl-rixQnIrylVPO6ynmxqDfcvBKeGs3p1W1wD9Yw_gBml8Io2pThVxdZoWcRuhFqnXQswvoSPZ3iDmVIR7t19hyLiERJdb_IbgYPUzRZf12Hi7ozB_Sk5tzgYhjNsfao" 
            onClick={() => onNavigate('project-editor')}
          />
          <PortfolioCard 
            title="Deck Expansion" 
            client="Mike Ross" 
            value="$15,200" 
            rating="4.8" 
            tag="Outdoor" 
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuARZcUuGiA53rwehwPCk4lo19FXPiPK82rxf8Ndahcl3fVV-_8Io9SvjtYUOVK9zyaB6vtqc8Q1RKpCARRfKTuefbVraiVyPQZRAt4sOQC9sJL3FMJwImprH6cbPd-Lzor66t-qVx7-pKywYBy7d__m6QiaqPSqGwdW2UU9VRoV_EJXIH4l3V3WwXcDcZu9xdgMomvVIfVyzpOPRjlayWmFiq5zWiLcjuha9Y7_MPtStMbwRoq1rVWAZdY-JHkGh_LQpeKawD6q6vo" 
            onClick={() => onNavigate('project-editor')}
          />
        </div>

        <aside className="space-y-8">
          <div className="bg-surface-container-low p-8 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="text-amber-600" size={20} />
                <h4 className="font-bold text-on-background uppercase tracking-widest text-xs">AI Performance</h4>
              </div>
              <div className="space-y-8">
                <div>
                  <p className="text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-widest">Conversion Rate</p>
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-extrabold text-on-background">84.2%</span>
                    <span className="text-emerald-600 text-sm font-bold mb-1 flex items-center">
                      <TrendingUp size={16} className="mr-1" /> +5.4%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-container-highest rounded-full mt-3">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '84%' }}></div>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-widest">Total Revenue</p>
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-extrabold text-on-background">$1.2M</span>
                  </div>
                  <p className="text-[10px] text-on-surface-variant mt-2 italic">From portfolio-linked quotes</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-widest">Avg Rating</p>
                  <div className="flex items-center gap-2">
                    <span className="text-4xl font-extrabold text-on-background">4.92</span>
                    <div className="flex text-amber-500">
                      <Star size={20} fill="currentColor" />
                      <Star size={20} fill="currentColor" />
                      <Star size={20} fill="currentColor" />
                      <Star size={20} fill="currentColor" />
                      <Star size={20} fill="currentColor" className="opacity-50" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-primary p-8 rounded-xl text-on-primary">
            <Quote size={40} className="mb-4 opacity-50" />
            <p className="text-lg font-medium leading-relaxed mb-6">
              "The transparency in their quotes and the high-quality finish on our kitchen was beyond expectation."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfR2MmQMjW3dopViumcXGmV-89I77y6lNLN_AR0L2zXRDTwCqss9YIYfrvX0I3Hbio_RSBGLY8lJR21LwzSZb_cu-cqtgUApGL9WReAyclsuqRfU5FDSl11iSIQgGrwCtnYdrYnaIqGzQtKbiZfzjRHSXw8C0K_Y5GVeGy65ItHyYu3FOfEbxy1HdcaCGU2tKRBxkbDkYunuWxSKlvjsZxQz3hiSMvQbPWr9r9PpTl0nJCLRZYWDdmV4381x7i7Hysq6fofYesXO4" 
                  alt="Client" 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="text-sm font-bold">Emma Thompson</p>
                <p className="text-[10px] opacity-70 uppercase tracking-widest">Homeowner, Remuera</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function PortfolioCard({ title, client, value, rating, tag, img, onClick }: any) {
  return (
    <div className="group relative surface-container-lowest glass-card rounded-xl overflow-hidden shadow-sm transition-all hover:-translate-y-2">
      <div className="relative h-72 overflow-hidden">
        <img 
          src={img} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <Star size={14} className="text-amber-500" fill="currentColor" />
          <span className="text-sm font-bold text-on-background">{rating}</span>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="bg-primary text-on-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">{tag}</span>
        </div>
      </div>
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-2xl font-bold text-on-background mb-1">{title}</h3>
            <p className="text-on-surface-variant flex items-center gap-2 text-sm">
              <User size={16} /> {client}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase text-on-surface-variant mb-1">Total Value</p>
            <p className="text-xl font-extrabold text-primary tracking-tight">{value}</p>
          </div>
        </div>
        <button 
          onClick={onClick}
          className="w-full mt-4 flex justify-center items-center gap-2 py-4 rounded-lg bg-surface-container-low text-primary font-bold hover:bg-primary hover:text-white transition-colors"
        >
          View Details <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
