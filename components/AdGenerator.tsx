
import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, Image as ImageIcon, Layout, Send, Loader2, Save, Download, 
  Store, Pencil, CheckCircle2, Palette, Wand2, Zap, Clock, Target, Rocket, 
  Brain, MessageCircle, FileText, ChevronRight
} from 'lucide-react';
import { generateMarketingContent, generateAdImage } from '../services/gemini';
import { BrandTone, ShopProfile, VisualStyle, MarketingFramework, TimeOfDay, ContentType } from '../types';
import { saveCampaign } from '../services/supabase';

const AdGenerator: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'onboarding' | 'strategy' | 'production'>('onboarding');
  
  // Onboarding Chat State
  const [chatStep, setChatStep] = useState(0);
  const [onboardingData, setOnboardingData] = useState<Partial<ShopProfile>>({});
  const [userInput, setUserInput] = useState('');
  
  const onboardingQuestions = [
    { key: 'name', question: "Welcome to AutoAdsPro! I'm your new AI Marketing Agent. What's the name of your brand or shop?" },
    { key: 'industry', question: "Great! And what industry are you in? (e.g., Organic Skincare, Tech Gadgets, Fashion)" },
    { key: 'targetAudience', question: "Who is your ideal customer? Be as specific as possible!" },
    { key: 'uniqueSellingPoints', question: "What's the #1 thing that makes your products better than the competition?" },
    { key: 'mission', question: "Finally, what's your brand's core mission or promise?" }
  ];

  const [formData, setFormData] = useState({
    productName: '',
    contentType: ContentType.AD,
    visualStyle: VisualStyle.HERO,
    framework: MarketingFramework.PAS,
    timeContext: TimeOfDay.MORNING,
    tone: BrandTone.BOLD
  });

  const [results, setResults] = useState<{
    copy: any | null;
    image: string | null;
  }>({ copy: null, image: null });

  const handleOnboardingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const key = onboardingQuestions[chatStep].key;
    const newData = { ...onboardingData, [key]: userInput };
    setOnboardingData(newData);
    setUserInput('');

    if (chatStep < onboardingQuestions.length - 1) {
      setChatStep(chatStep + 1);
    } else {
      setStep('strategy');
    }
  };

  const handleProduce = async () => {
    setLoading(true);
    try {
      const shopProfile = onboardingData as ShopProfile;
      const [contentRes, imageRes] = await Promise.all([
        generateMarketingContent({ ...formData, shopProfile }),
        generateAdImage({ 
          productName: formData.productName, 
          shopProfile, 
          style: formData.visualStyle,
          timeContext: formData.timeContext
        })
      ]);
      
      setResults({
        copy: contentRes,
        image: imageRes || null
      });
      setStep('production');
    } catch (err) {
      console.error(err);
      alert('Production failed. This is often due to API rate limits (429). Please ensure billing is enabled for your Google Cloud Project.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      {/* Dynamic Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold text-[10px] uppercase tracking-widest mb-4">
          <Brain className="w-3 h-3" /> AutoAdsPro AI Agent
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4">
          Autonomous Content <span className="text-indigo-500">Engine</span>
        </h1>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-center gap-4 mb-16">
        {[
          { id: 'onboarding', icon: MessageCircle, label: 'Intel' },
          { id: 'strategy', icon: Rocket, label: 'Strategy' },
          { id: 'production', icon: Sparkles, label: 'Assets' }
        ].map((s, idx) => (
          <React.Fragment key={s.id}>
            <div className={`flex flex-col items-center gap-2 transition-all duration-500 ${step === s.id ? 'scale-110' : 'opacity-30'}`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 ${step === s.id ? 'border-indigo-500 bg-indigo-600 shadow-[0_0_20px_rgba(99,102,241,0.3)] text-white' : 'border-slate-800 bg-slate-900 text-slate-600'}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{s.label}</span>
            </div>
            {idx < 2 && <div className={`w-12 h-0.5 ${step === s.id || (step === 'production' && idx === 1) || (step === 'strategy' && idx === 0) ? 'bg-indigo-500' : 'bg-slate-800'}`} />}
          </React.Fragment>
        ))}
      </div>

      {/* Step 1: Conversational Onboarding */}
      {step === 'onboarding' && (
        <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-500">
          <div className="glass p-8 md:p-12 rounded-[2.5rem] border-white/5 space-y-8 shadow-2xl bg-slate-900/40 relative overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center flex-shrink-0">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div className="space-y-4 flex-1">
                <div className="bg-slate-800/80 p-5 rounded-2xl rounded-tl-none border border-slate-700/50">
                  <p className="text-slate-100 font-medium leading-relaxed">
                    {onboardingQuestions[chatStep].question}
                  </p>
                </div>
                
                {chatStep > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(onboardingData).map(([key, val]) => (
                      <span key={key} className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold rounded-full uppercase tracking-wider">
                        {key}: {val as string}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <form onSubmit={handleOnboardingSubmit} className="flex gap-2">
              <input
                autoFocus
                type="text"
                placeholder="Type your answer here..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-indigo-600 outline-none font-medium text-white transition-all shadow-inner"
                value={userInput}
                onChange={e => setUserInput(e.target.value)}
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 p-4 rounded-2xl text-white transition-all shadow-lg active:scale-95 disabled:opacity-50"
                disabled={!userInput.trim()}
              >
                <Send className="w-6 h-6" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Step 2: Strategy Engine */}
      {step === 'strategy' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in slide-in-from-right-12 duration-700">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass p-10 rounded-[3rem] border-white/5 space-y-8 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-600/20"><Rocket className="w-6 h-6 text-white" /></div>
                <div>
                  <h2 className="text-2xl font-bold">Creative Architect</h2>
                  <p className="text-slate-500 text-sm font-medium">Configure the rotation engine for this campaign.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Product Intelligence</label>
                  <input
                    type="text"
                    required
                    placeholder="What are we selling today?"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-lg"
                    value={formData.productName}
                    onChange={e => setFormData({ ...formData, productName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Content Goal</label>
                  <select
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-sm"
                    value={formData.contentType}
                    onChange={e => setFormData({ ...formData, contentType: e.target.value as ContentType })}
                  >
                    {Object.values(ContentType).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Visual Style (Rotation)</label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                  {Object.values(VisualStyle).map(v => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setFormData({ ...formData, visualStyle: v })}
                      className={`p-3 rounded-xl border text-[8px] font-black uppercase tracking-tight transition-all duration-300 ${formData.visualStyle === v ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg' : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-700'}`}
                    >
                      {v.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Framework</label>
                  <select
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 focus:ring-2 focus:ring-indigo-600 outline-none font-black text-[10px] uppercase tracking-widest"
                    value={formData.framework}
                    onChange={e => setFormData({ ...formData, framework: e.target.value as MarketingFramework })}
                  >
                    {Object.values(MarketingFramework).map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Time Context</label>
                  <div className="flex gap-1 h-12">
                    {Object.values(TimeOfDay).map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setFormData({ ...formData, timeContext: t })}
                        className={`flex-1 rounded-xl border flex items-center justify-center transition-all ${formData.timeContext === t ? 'bg-emerald-600 border-emerald-400 text-white shadow-lg' : 'bg-slate-950 border-slate-800 text-slate-500'}`}
                        title={t}
                      >
                        <Clock className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Brand Tone</label>
                  <select
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 focus:ring-2 focus:ring-indigo-600 outline-none font-black text-[10px] uppercase tracking-widest"
                    value={formData.tone}
                    onChange={e => setFormData({ ...formData, tone: e.target.value as BrandTone })}
                  >
                    {Object.values(BrandTone).map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <button
                disabled={loading || !formData.productName}
                onClick={handleProduce}
                className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 py-6 rounded-3xl font-black text-xl flex items-center justify-center gap-4 transition-all hover:scale-[1.02] shadow-2xl shadow-indigo-600/40 active:scale-[0.98] disabled:opacity-50"
              >
                {loading ? <><Loader2 className="animate-spin w-6 h-6" /> Production Ongoing...</> : <><Sparkles className="w-6 h-6" /> Generate Campaign Assets</>}
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] ml-2">Shop Intelligence</h3>
            <div className="glass p-8 rounded-[2.5rem] border-slate-800 space-y-6 shadow-2xl">
              <div className="space-y-1">
                <p className="text-[9px] font-black text-indigo-400 uppercase tracking-[0.2em]">Registered Identity</p>
                <h4 className="text-xl font-black text-white">{onboardingData.name}</h4>
                <p className="text-xs text-slate-500 font-bold italic">{onboardingData.industry}</p>
              </div>
              
              <div className="p-5 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 space-y-3">
                <div>
                  <p className="text-[8px] font-black text-slate-500 uppercase mb-1">Target Audience</p>
                  <p className="text-[10px] text-slate-300 font-medium leading-relaxed">{onboardingData.targetAudience}</p>
                </div>
                <div>
                  <p className="text-[8px] font-black text-slate-500 uppercase mb-1">Core Advantage</p>
                  <p className="text-[10px] text-slate-300 font-medium leading-relaxed">{onboardingData.uniqueSellingPoints}</p>
                </div>
              </div>

              <button onClick={() => setStep('onboarding')} className="w-full py-3 rounded-xl border border-slate-800 text-slate-500 text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white transition flex items-center justify-center gap-2">
                <Pencil className="w-3 h-3" /> Redefine Intel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Asset Preview */}
      {step === 'production' && (
        <div className="animate-in fade-in slide-in-from-bottom-20 duration-1000">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
            <div className="space-y-2">
              <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-white">Campaign <span className="text-indigo-500">Mastered.</span></h2>
              <p className="text-slate-500 font-black uppercase tracking-[0.3em] text-[10px]">Your autonomous marketing assets are ready for immediate channel broadcast.</p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setStep('strategy')} className="px-8 py-4 bg-slate-900 border border-slate-800 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-slate-800 transition shadow-xl">Re-Strategize</button>
              <button onClick={() => alert('Broadcast Initialized!')} className="px-8 py-4 bg-indigo-600 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-indigo-500 shadow-2xl shadow-indigo-600/30 transition">Deploy Campaign</button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Visual Preview */}
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                 <h3 className="text-2xl font-black flex items-center gap-4 text-white">
                  <div className="p-3 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 text-indigo-400"><ImageIcon className="w-5 h-5" /></div> 
                  Visual Creative
                </h3>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-[3.5rem] blur-2xl opacity-10 group-hover:opacity-30 transition duration-1000"></div>
                <div className="relative glass p-2 rounded-[3rem] bg-slate-950 border-white/5 shadow-3xl overflow-hidden">
                  {results.image ? (
                    <img src={results.image} className="w-full aspect-square object-cover rounded-[2.5rem] transition-transform duration-1000 group-hover:scale-105" alt="AI Produced Ad" />
                  ) : (
                    <div className="w-full aspect-square flex flex-col items-center justify-center gap-4">
                       <Loader2 className="animate-spin w-12 h-12 text-slate-800" />
                       <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">Rendering Asset...</span>
                    </div>
                  )}
                  <div className="absolute bottom-10 left-10 p-4 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                     <span className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                       <Palette className="w-4 h-4" /> {formData.visualStyle}
                     </span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <button className="py-4 rounded-2xl bg-slate-900 border border-slate-800 text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" /> Export 4K JPG
                </button>
                <button className="py-4 rounded-2xl bg-slate-900 border border-slate-800 text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition flex items-center justify-center gap-2">
                  <FileText className="w-4 h-4" /> Export Source Prompt
                </button>
              </div>
            </div>

            {/* Content Preview */}
            <div className="space-y-8">
              <h3 className="text-2xl font-black flex items-center gap-4 text-white">
                <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-emerald-400"><Layout className="w-5 h-5" /></div> 
                Framework Output
              </h3>
              
              <div className="glass p-10 rounded-[3rem] border-white/5 hover:border-indigo-500/30 transition-all duration-500 shadow-lg relative min-h-[400px]">
                {results.copy ? (
                  <>
                    <div className="flex items-center gap-3 mb-8">
                       <span className="text-[10px] font-black px-4 py-1.5 rounded-full bg-indigo-600 text-white uppercase tracking-[0.2em] shadow-lg shadow-indigo-900/40">
                         {formData.contentType}
                       </span>
                       <span className="text-[10px] font-black text-slate-600 tracking-[0.2em] uppercase">Framework: {formData.framework}</span>
                    </div>
                    
                    <h4 className="text-3xl font-black text-white leading-tight mb-6 tracking-tighter">
                      {results.copy.headline}
                    </h4>
                    
                    <p className="text-slate-400 font-medium text-sm leading-relaxed whitespace-pre-wrap mb-10 border-l-2 border-slate-800 pl-6">
                      {results.copy.body}
                    </p>
                    
                    <button className="w-full py-5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2">
                       {results.copy.cta} <Send className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="animate-spin w-10 h-10 text-slate-800" />
                  </div>
                )}
              </div>

              {/* Broadcast Center */}
              <div className="p-8 glass rounded-[2.5rem] bg-indigo-600 border-indigo-400/30 shadow-2xl shadow-indigo-600/20">
                 <div className="flex items-center gap-4 mb-6">
                   <div className="p-3 bg-white/10 rounded-xl backdrop-blur-md border border-white/20"><Zap className="w-6 h-6 text-white" /></div>
                   <div>
                     <h4 className="font-black text-white text-xl tracking-tighter">Broadcast Distribution Ready</h4>
                     <p className="text-[9px] text-indigo-100 font-bold uppercase tracking-widest mt-1">PulseChat Optimized Engine v5</p>
                   </div>
                 </div>
                 <div className="grid grid-cols-2 gap-3">
                    <button className="py-4 bg-white text-black hover:bg-slate-100 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl transition-all active:scale-[0.98]">Push WhatsApp</button>
                    <button className="py-4 bg-black/20 hover:bg-black/30 text-white border border-white/10 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all active:scale-[0.98]">Push Telegram</button>
                 </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdGenerator;
