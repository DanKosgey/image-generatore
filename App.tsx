
import React, { useState } from 'react';
import { 
  Zap, 
  LayoutDashboard, 
  Megaphone, 
  Users, 
  BarChart3, 
  Settings, 
  Menu, 
  X,
  CreditCard,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import AdGenerator from './components/AdGenerator';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'generator' | 'campaigns' | 'pricing'>('generator');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const NavItem = ({ icon: Icon, label, id }: { icon: any, label: string, id: any }) => (
    <button
      onClick={() => {
        setActiveTab(id);
        setIsSidebarOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        activeTab === id 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
          : 'text-slate-400 hover:bg-slate-900 hover:text-white'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-200">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-950 border-r border-slate-900 transform transition-transform duration-300 lg:translate-x-0 lg:static ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Pulse<span className="text-blue-500">Ad</span></span>
          </div>

          <nav className="flex-1 space-y-2">
            <NavItem icon={LayoutDashboard} label="Dashboard" id="dashboard" />
            <NavItem icon={Megaphone} label="Ad Generator" id="generator" />
            <NavItem icon={BarChart3} label="Campaigns" id="campaigns" />
            <NavItem icon={Users} label="Target Groups" id="groups" />
            <NavItem icon={CreditCard} label="Billing & Plans" id="pricing" />
          </nav>

          <div className="mt-auto p-4 glass rounded-2xl border-blue-500/20">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 p-0.5">
                <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center font-bold text-sm">AM</div>
              </div>
              <div>
                <p className="text-sm font-bold">Alex Mbauni</p>
                <p className="text-xs text-slate-500">Pro Plan Member</p>
              </div>
            </div>
            <button className="w-full text-xs bg-slate-900 py-2 rounded-lg hover:bg-slate-800 transition">Log Out</button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto overflow-x-hidden relative">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 p-4 flex items-center justify-between">
          <div className="flex items-center gap-4 lg:hidden">
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-slate-900 rounded-lg">
              <Menu className="w-6 h-6" />
            </button>
            <span className="font-bold">PulseAd</span>
          </div>
          
          <div className="hidden md:flex items-center bg-slate-900 rounded-full px-4 py-2 border border-slate-800 max-w-md w-full ml-auto">
             <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">Search Ads...</span>
          </div>

          <div className="flex items-center gap-4 ml-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-sm font-medium">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              AI Online
            </div>
            <button className="p-2 hover:bg-slate-900 rounded-full relative">
              <MessageSquare className="w-5 h-5" />
              <div className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full" />
            </button>
          </div>
        </header>

        {/* Dynamic Section Rendering */}
        <section className="p-4 md:p-8 flex-1">
          {activeTab === 'generator' && <AdGenerator />}
          {activeTab === 'dashboard' && (
             <div className="max-w-6xl mx-auto space-y-8">
               <div className="flex items-center justify-between mb-8">
                 <h1 className="text-3xl font-bold">Welcome back, Alex!</h1>
                 <button className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-lg font-bold hover:bg-blue-500 transition">
                   <Sparkles className="w-4 h-4" /> New Campaign
                 </button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 {[
                   { label: 'Total Messages', value: '1.2M', sub: '+12% this month', icon: Zap },
                   { label: 'Active Agents', value: '14', sub: 'Across 2 channels', icon: Users },
                   { label: 'Avg ROI', value: '342%', sub: 'Based on link clicks', icon: BarChart3 },
                   { label: 'Ad Performance', value: 'Good', sub: '99.9% uptime', icon: Megaphone },
                 ].map((stat, i) => (
                   <div key={i} className="glass p-6 rounded-2xl border-slate-800">
                     <div className="flex items-center justify-between mb-4">
                       <div className="p-2 bg-slate-900 rounded-lg">
                         <stat.icon className="w-5 h-5 text-blue-500" />
                       </div>
                     </div>
                     <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                     <h3 className="text-3xl font-bold mt-1">{stat.value}</h3>
                     <p className="text-xs text-emerald-400 mt-2 font-medium">{stat.sub}</p>
                   </div>
                 ))}
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                 <div className="lg:col-span-2 glass p-8 rounded-3xl space-y-6">
                   <h3 className="text-xl font-bold">Recent Ad Performance</h3>
                   <div className="h-64 flex items-end gap-2 px-2">
                     {[40, 60, 45, 90, 65, 80, 50, 70, 85, 95, 60, 75].map((h, i) => (
                       <div key={i} className="flex-1 bg-gradient-to-t from-blue-600 to-emerald-400 rounded-t-sm" style={{ height: `${h}%` }} />
                     ))}
                   </div>
                   <div className="flex justify-between text-xs text-slate-500 px-2 font-bold uppercase tracking-wider">
                     <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                   </div>
                 </div>

                 <div className="glass p-8 rounded-3xl space-y-6">
                    <h3 className="text-xl font-bold">Top Channels</h3>
                    <div className="space-y-4">
                      {[
                        { name: 'Coffee Enthusiasts UK', platform: 'WhatsApp', reach: '12.4k' },
                        { name: 'Dropshipping Pros', platform: 'Telegram', reach: '45.1k' },
                        { name: 'Milan Fashion Group', platform: 'WhatsApp', reach: '8.2k' },
                      ].map((group, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/50 hover:bg-slate-900 transition">
                          <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${group.platform === 'WhatsApp' ? 'bg-green-500' : 'bg-blue-500'}`} />
                            <div>
                              <p className="text-sm font-bold">{group.name}</p>
                              <p className="text-xs text-slate-500">{group.platform}</p>
                            </div>
                          </div>
                          <span className="text-xs font-bold bg-slate-800 px-2 py-1 rounded">{group.reach}</span>
                        </div>
                      ))}
                    </div>
                    <button className="w-full py-3 border border-slate-700 rounded-xl text-sm font-bold hover:bg-slate-900 transition">View All Channels</button>
                 </div>
               </div>
             </div>
          )}
          
          {activeTab === 'campaigns' && (
            <div className="max-w-6xl mx-auto flex flex-col items-center justify-center h-full text-center space-y-6">
               <div className="p-6 bg-slate-900 rounded-full">
                 <Megaphone className="w-12 h-12 text-slate-700" />
               </div>
               <h2 className="text-2xl font-bold">No Active Campaigns</h2>
               <p className="text-slate-400 max-w-md">Start by generating some ad assets and then schedule them to be sent to your connected groups.</p>
               <button onClick={() => setActiveTab('generator')} className="px-8 py-3 bg-blue-600 rounded-xl font-bold hover:bg-blue-500 transition">Create Your First Ad</button>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="max-w-6xl mx-auto space-y-12">
              <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold">Simple, Transparent Pricing</h1>
                <p className="text-slate-400">Choose the plan that's right for your business growth.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { name: 'Starter', price: '$7', groups: '5 Groups', features: ['2 campaigns/day', 'Basic Analytics', 'Single channel support'] },
                  { name: 'Pro', price: '$25', groups: '20 Groups', popular: true, features: ['Unlimited campaigns', 'AI Content Generation', 'Multi-channel mgmt', 'Smart Targeting'] },
                  { name: 'Agency', price: '$40', groups: 'Unlimited', features: ['WhatsApp + Telegram', 'White-label options', 'Full Dashboard', 'Priority Support'] },
                ].map((plan, i) => (
                  <div key={i} className={`glass p-8 rounded-3xl space-y-6 relative flex flex-col ${plan.popular ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-2xl shadow-blue-500/10' : 'border-slate-800'}`}>
                    {plan.popular && <span className="absolute top-0 right-8 -translate-y-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Most Popular</span>}
                    <h3 className="text-xl font-bold">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-slate-500">/mo</span>
                    </div>
                    <p className="text-sm text-blue-400 font-bold">{plan.groups}</p>
                    <div className="space-y-3 flex-1">
                      {plan.features.map((f, j) => (
                        <div key={j} className="flex items-center gap-2 text-sm text-slate-300">
                          <Zap className="w-3 h-3 text-emerald-400" /> {f}
                        </div>
                      ))}
                    </div>
                    <button className={`w-full py-3 rounded-xl font-bold transition ${plan.popular ? 'bg-blue-600 hover:bg-blue-500' : 'bg-slate-900 hover:bg-slate-800'}`}>
                      Select {plan.name}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="p-8 border-t border-slate-900 text-center text-slate-500 text-sm">
          © 2026 PulseAd AI Agent. Turning groups into revenue streams.
        </footer>
      </main>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
