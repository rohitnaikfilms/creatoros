
import React, { useState, useMemo } from 'react';
import { 
  Home, 
  Lightbulb, 
  MapPin, 
  Camera, 
  BarChart3, 
  Plus, 
  CheckCircle2, 
  TrendingUp,
  Settings,
  Wind,
  Mic,
  Tag,
  Briefcase,
  Trash2,
  X,
  PackageCheck,
  Package,
  AlertCircle,
  Calendar,
  User,
  Music,
  Link as LinkIcon,
  Image as ImageIcon,
  ExternalLink,
  ChevronRight,
  Send,
  Clapperboard
} from 'lucide-react';
import { View, CreatorProfile, Idea, GearItem, ReelConcept } from './types';
import { generateReelStrategy } from './services/geminiService';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';

// --- Shared Components ---

const NavItem: React.FC<{ 
  icon: React.ReactNode; 
  label: string; 
  active: boolean; 
  onClick: () => void 
}> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center space-y-1 transition-all duration-300 ${
      active ? 'text-amber-100 scale-110' : 'text-zinc-500 hover:text-zinc-300'
    }`}
  >
    <div className={`${active ? 'bg-amber-100/10 p-2 rounded-xl' : ''}`}>
      {icon}
    </div>
    <span className="text-[10px] font-medium tracking-tight uppercase">{label}</span>
  </button>
);

const Card: React.FC<{ children: React.ReactNode; className?: string; title?: string; onClick?: () => void }> = ({ children, className, title, onClick }) => (
  <div 
    className={`glass-card rounded-3xl p-6 transition-all ${className} ${onClick ? 'cursor-pointer active:scale-[0.98]' : ''}`} 
    onClick={onClick}
  >
    {title && <h3 className="text-sm font-semibold text-zinc-400 mb-4 uppercase tracking-widest">{title}</h3>}
    {children}
  </div>
);

// --- View Components ---

const Onboarding: React.FC<{ onComplete: (p: CreatorProfile) => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<CreatorProfile>({
    type: '', platforms: [], goals: [], visualStyle: ''
  });

  const creatorTypes = ['Travel UGC', 'Hotel/Resort', 'Solo Cinematic', 'Couple/Friends'];
  const styles = ['Cinematic', 'Minimal Luxury', 'Raw Documentary', 'Warm Film'];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#09090b]">
      <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="space-y-2 text-center">
          <h1 className="text-4xl font-bold tracking-tighter text-amber-50">CREATOR OS</h1>
          <p className="text-zinc-500">Automate your content strategy.</p>
        </div>

        {step === 0 && (
          <Card title="Creator Type">
            <div className="grid grid-cols-1 gap-3">
              {creatorTypes.map(t => (
                <button 
                  key={t}
                  onClick={() => { setProfile({ ...profile, type: t }); setStep(1); }}
                  className="w-full p-4 rounded-2xl border border-white/5 hover:border-amber-100/30 bg-white/5 text-left transition-all"
                >
                  {t}
                </button>
              ))}
            </div>
          </Card>
        )}

        {step === 1 && (
          <Card title="Visual DNA">
            <div className="grid grid-cols-2 gap-3">
              {styles.map(s => (
                <button 
                  key={s}
                  onClick={() => { setProfile({ ...profile, visualStyle: s }); onComplete({ ...profile, visualStyle: s }); }}
                  className="aspect-square flex items-center justify-center p-4 rounded-2xl border border-white/5 hover:border-amber-100/30 bg-white/5 text-center text-sm transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

const Dashboard: React.FC<{ profile: CreatorProfile; plannedIdeas: Idea[] }> = ({ profile, plannedIdeas }) => {
  return (
    <div className="space-y-6 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Today's Flow</h1>
          <p className="text-sm text-zinc-500">{profile.visualStyle} Creator</p>
        </div>
        <div className="h-12 w-12 rounded-full bg-amber-100/10 flex items-center justify-center border border-amber-100/20">
          <Wind className="w-6 h-6 text-amber-100" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <Card className="flex flex-col items-center text-center space-y-2">
          <MapPin className="w-5 h-5 text-sky-400" />
          <span className="text-[10px] text-zinc-400 uppercase tracking-widest">Light Intelligence</span>
          <span className="text-sm font-bold">Golden Hr: 6:14 PM</span>
        </Card>
      </div>

      <Card title="Upcoming Shoots">
        {plannedIdeas.length > 0 ? (
          <div className="space-y-4">
            {plannedIdeas.map(idea => {
              const concept = idea.concepts?.find(c => c.id === idea.selectedConceptId);
              return (
                <div key={idea.id} className="p-4 rounded-2xl bg-amber-100/5 border border-amber-100/10 flex items-center gap-4">
                  {idea.visualInspirationUrls?.[0] ? (
                    <img src={idea.visualInspirationUrls[0]} className="w-12 h-12 rounded-lg object-cover grayscale" />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-zinc-800 flex items-center justify-center">
                      <Clapperboard className="w-5 h-5 text-zinc-600" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-amber-100 text-sm truncate">{concept?.title || idea.text}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="w-3 h-3 text-zinc-500" />
                      <span className="text-[10px] text-zinc-400">{idea.shootDate || 'TBD'}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-zinc-500 italic">No shoots planned. Head to Ideas to start.</p>
        )}
      </Card>

      <Card title="Visual Motivation">
        <div className="grid grid-cols-3 gap-2">
          {[15, 16, 17].map(i => (
            <img key={i} src={`https://picsum.photos/seed/${i}/300/300`} className="rounded-xl grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all aspect-square object-cover" />
          ))}
        </div>
      </Card>
    </div>
  );
};

const Strategy: React.FC<{ 
  profile: CreatorProfile; 
  ideas: Idea[]; 
  onUpdateIdea: (updatedIdea: Idea) => void;
  onAddIdea: (text: string) => Promise<void>;
}> = ({ profile, ideas, onUpdateIdea, onAddIdea }) => {
  const [newIdeaText, setNewIdeaText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeIdeaId, setActiveIdeaId] = useState<string | null>(null);
  const [editTab, setEditTab] = useState<'concepts' | 'specs' | 'visuals'>('concepts');

  const activeIdea = useMemo(() => ideas.find(i => i.id === activeIdeaId), [ideas, activeIdeaId]);

  const handleCreateIdea = async () => {
    if (!newIdeaText) return;
    setIsGenerating(true);
    await onAddIdea(newIdeaText);
    setNewIdeaText('');
    setIsGenerating(false);
  };

  const updateIdeaField = (field: keyof Idea, value: any) => {
    if (!activeIdea) return;
    onUpdateIdea({ ...activeIdea, [field]: value });
  };

  const addToArrayField = (field: keyof Idea, value: string) => {
    if (!activeIdea || !value) return;
    const current = (activeIdea[field] as string[]) || [];
    updateIdeaField(field, [...current, value]);
  };

  const removeFromArrayField = (field: keyof Idea, index: number) => {
    if (!activeIdea) return;
    const current = (activeIdea[field] as string[]) || [];
    updateIdeaField(field, current.filter((_, i) => i !== index));
  };

  const statusColors = {
    draft: 'text-zinc-500',
    planned: 'text-sky-400',
    done: 'text-emerald-400',
    published: 'text-amber-100'
  };

  return (
    <div className="space-y-6 pb-24">
      <h1 className="text-2xl font-bold tracking-tight">Idea Vault</h1>
      
      {/* Search/Add Header */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <input 
            type="text" 
            value={newIdeaText}
            // Fixed typo: changed setNewIdeaNewText to setNewIdeaText
            onChange={(e) => setNewIdeaText(e.target.value)}
            placeholder="Seed an idea (e.g. 'moody beach cafe')"
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-4 pr-10 py-3 text-sm focus:outline-none focus:border-amber-100/50"
          />
          <Mic className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
        </div>
        <button 
          onClick={handleCreateIdea}
          disabled={isGenerating}
          className="bg-amber-100 text-black px-4 rounded-2xl font-bold text-sm hover:bg-amber-50 transition-all flex items-center justify-center"
        >
          {isGenerating ? <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" /> : <Plus className="w-5 h-5" />}
        </button>
      </div>

      {/* Idea List */}
      <div className="space-y-4">
        {ideas.map(idea => (
          <Card 
            key={idea.id} 
            className={`border-l-4 ${idea.status === 'planned' ? 'border-l-sky-500' : idea.status === 'published' ? 'border-l-amber-100' : idea.status === 'done' ? 'border-l-emerald-500' : 'border-l-zinc-700'}`}
            onClick={() => setActiveIdeaId(idea.id)}
          >
            <div className="flex justify-between items-start">
              <span className="font-semibold text-sm line-clamp-1">{idea.text}</span>
              <span className={`text-[9px] px-2 py-0.5 rounded bg-white/5 uppercase tracking-widest font-bold ${statusColors[idea.status]}`}>
                {idea.status}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-500">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {idea.shootDate || 'TBD'}</span>
                {idea.concepts && <span className="flex items-center gap-1"><Clapperboard className="w-3 h-3" /> {idea.concepts.length} Concepts</span>}
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-700" />
            </div>
          </Card>
        ))}
      </div>

      {/* Detailed Idea Workspace (Modal) */}
      {activeIdea && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/90 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-2xl glass-card rounded-t-[2.5rem] sm:rounded-[2.5rem] h-[92vh] sm:h-auto sm:max-h-[85vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom-20">
            {/* Modal Header */}
            <div className="px-8 pt-8 pb-4 border-b border-white/5 bg-[#121212]">
              <div className="flex justify-between items-start mb-4">
                <div className="space-y-1 max-w-[80%]">
                  <h2 className="text-xl font-bold text-zinc-100">{activeIdea.text}</h2>
                  <p className="text-xs text-zinc-500">Workspace for your creative strategy</p>
                </div>
                <button onClick={() => setActiveIdeaId(null)} className="p-2 hover:bg-white/10 rounded-full text-zinc-400">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="flex items-center gap-4 overflow-x-auto no-scrollbar py-2">
                {(['draft', 'planned', 'done', 'published'] as Idea['status'][]).map(s => (
                  <button 
                    key={s}
                    onClick={() => updateIdeaField('status', s)}
                    className={`text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full border transition-all flex-shrink-0 ${activeIdea.status === s ? 'bg-zinc-100 text-black border-white' : 'border-white/10 text-zinc-500 hover:border-white/30'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Modal Tabs */}
            <div className="flex px-8 border-b border-white/5 bg-[#121212]">
              {(['concepts', 'specs', 'visuals'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setEditTab(tab)}
                  className={`py-3 px-4 text-xs font-bold uppercase tracking-widest transition-all relative ${editTab === tab ? 'text-amber-100' : 'text-zinc-600'}`}
                >
                  {tab}
                  {editTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-100" />}
                </button>
              ))}
            </div>

            {/* Modal Content Area */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar bg-black/20">
              {editTab === 'concepts' && (
                <div className="space-y-6">
                  {!activeIdea.concepts && (
                    <div className="text-center py-12 space-y-4">
                      <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                        <Clapperboard className="w-8 h-8 text-zinc-700" />
                      </div>
                      <p className="text-sm text-zinc-500 italic">No AI concepts generated yet.</p>
                      <button className="px-6 py-2 bg-amber-100 text-black font-bold text-xs uppercase tracking-widest rounded-xl">Regenerate</button>
                    </div>
                  )}
                  {activeIdea.concepts?.map((concept, idx) => (
                    <div key={concept.id} className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-amber-100/20 transition-all space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-amber-100 font-bold uppercase tracking-widest text-xs">Concept 0{idx + 1}: {concept.title}</h3>
                        <button 
                          onClick={() => updateIdeaField('selectedConceptId', concept.id)}
                          className={`text-[10px] px-3 py-1 rounded-lg border transition-all ${activeIdea.selectedConceptId === concept.id ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-white/10 text-zinc-500'}`}
                        >
                          {activeIdea.selectedConceptId === concept.id ? 'Active Plan' : 'Select'}
                        </button>
                      </div>
                      <p className="text-sm font-medium">"{concept.hook}"</p>
                      <p className="text-xs text-zinc-400 italic leading-relaxed">{concept.emotion}</p>
                    </div>
                  ))}
                </div>
              )}

              {editTab === 'specs' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-top-2">
                  {/* Shoot Date */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 flex items-center gap-2"><Calendar className="w-3 h-3"/> Shoot Date</label>
                    <input 
                      type="date"
                      value={activeIdea.shootDate || ''}
                      onChange={(e) => updateIdeaField('shootDate', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-amber-100/50"
                    />
                  </div>

                  {/* Links Section */}
                  <div className="space-y-4">
                     <LinkInput 
                        label="Audio & Sounds" 
                        icon={<Music className="w-3 h-3"/>} 
                        links={activeIdea.audioLinks || []} 
                        onAdd={(v) => addToArrayField('audioLinks', v)}
                        onRemove={(i) => removeFromArrayField('audioLinks', i)}
                     />
                     <LinkInput 
                        label="Talent & Locations" 
                        icon={<User className="w-3 h-3"/>} 
                        links={activeIdea.talentLinks || []} 
                        onAdd={(v) => addToArrayField('talentLinks', v)}
                        onRemove={(i) => removeFromArrayField('talentLinks', i)}
                     />
                     <LinkInput 
                        label="External Inspiration" 
                        icon={<LinkIcon className="w-3 h-3"/>} 
                        links={activeIdea.inspirationLinks || []} 
                        onAdd={(v) => addToArrayField('inspirationLinks', v)}
                        onRemove={(i) => removeFromArrayField('inspirationLinks', i)}
                     />
                  </div>

                  {/* Shot List */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 flex items-center gap-2"><Send className="w-3 h-3"/> Detailed Shot List</label>
                    <div className="space-y-2">
                      {activeIdea.additionalShots?.map((shot, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/10 group">
                          <div className="w-5 h-5 rounded-full border border-zinc-700 flex items-center justify-center text-[10px] text-zinc-500">{idx+1}</div>
                          <span className="text-sm flex-1">{shot}</span>
                          <button onClick={() => removeFromArrayField('additionalShots', idx)} className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-all"><X className="w-4 h-4"/></button>
                        </div>
                      ))}
                      <input 
                        onKeyDown={(e) => { if(e.key === 'Enter') { addToArrayField('additionalShots', e.currentTarget.value); e.currentTarget.value = ''; } }}
                        placeholder="Add a specific shot..."
                        className="w-full bg-white/5 border border-dashed border-white/20 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-amber-100/50"
                      />
                    </div>
                  </div>
                </div>
              )}

              {editTab === 'visuals' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-top-2">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 flex items-center gap-2"><ImageIcon className="w-3 h-3"/> Mood Board (URLs)</label>
                    <div className="grid grid-cols-2 gap-3">
                      {activeIdea.visualInspirationUrls?.map((url, idx) => (
                        <div key={idx} className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 group">
                          <img src={url} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                          <button onClick={() => removeFromArrayField('visualInspirationUrls', idx)} className="absolute top-2 right-2 p-1.5 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-all"><X className="w-3 h-3"/></button>
                        </div>
                      ))}
                      <div className="aspect-video rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center p-4">
                        <ImageIcon className="w-6 h-6 text-zinc-700 mb-2" />
                        <input 
                          type="text" 
                          onKeyDown={(e) => { if(e.key === 'Enter') { addToArrayField('visualInspirationUrls', e.currentTarget.value); e.currentTarget.value = ''; } }}
                          placeholder="Paste image URL..."
                          className="w-full bg-transparent text-center text-[10px] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const LinkInput: React.FC<{ label: string; icon: React.ReactNode; links: string[]; onAdd: (v: string) => void; onRemove: (i: number) => void }> = ({ label, icon, links, onAdd, onRemove }) => {
  const [val, setVal] = useState('');
  return (
    <div className="space-y-2">
      <label className="text-[10px] uppercase tracking-widest text-zinc-500 flex items-center gap-2">{icon} {label}</label>
      <div className="space-y-2">
        {links.map((link, idx) => (
          <div key={idx} className="flex items-center gap-2 text-xs p-2 rounded-xl bg-white/5 border border-white/10">
            <ExternalLink className="w-3 h-3 text-zinc-600" />
            <span className="flex-1 truncate text-sky-400 underline">{link}</span>
            <button onClick={() => onRemove(idx)}><X className="w-3 h-3 text-zinc-600"/></button>
          </div>
        ))}
        <div className="relative">
          <input 
            type="text" 
            value={val}
            onChange={(e) => setVal(e.target.value)}
            onKeyDown={(e) => { if(e.key === 'Enter') { onAdd(val); setVal(''); } }}
            placeholder="Paste link..."
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-amber-100/50 pr-10"
          />
          <button onClick={() => { onAdd(val); setVal(''); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-white transition-colors"><ChevronRight className="w-4 h-4"/></button>
        </div>
      </div>
    </div>
  );
}

const GearView: React.FC<{ 
  gear: GearItem[]; 
  plannedIdeas: Idea[];
  onTogglePacked: (id: string) => void;
  onAddGear: (item: Omit<GearItem, 'id' | 'packed'>) => void;
  onRemoveGear: (id: string) => void;
  onUpdateGear: (id: string, updates: Partial<GearItem>) => void;
}> = ({ gear, plannedIdeas, onTogglePacked, onAddGear, onRemoveGear, onUpdateGear }) => {
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'body' as GearItem['category'],
    associatedShotTypes: [] as string[]
  });

  const allShotTypes = ["POV", "Cinematic", "Action", "Wide Landscape", "Macro Detail", "Drone Shot", "B-Roll", "Vlog"];
  const categories: GearItem['category'][] = ['body', 'lens', 'audio', 'accessory'];

  const requiredShotTypes = useMemo(() => {
    const set = new Set<string>();
    plannedIdeas.forEach(i => {
      const concept = i.concepts?.find(c => c.id === i.selectedConceptId);
      concept?.shotTypes.forEach(t => set.add(t));
      i.additionalShots?.forEach(t => set.add(t));
    });
    return set;
  }, [plannedIdeas]);

  const toggleShotTypeInForm = (type: string) => {
    setNewItem(prev => ({
      ...prev,
      associatedShotTypes: prev.associatedShotTypes.includes(type)
        ? prev.associatedShotTypes.filter(t => t !== type)
        : [...prev.associatedShotTypes, type]
    }));
  };

  const handleUpdateShotType = (itemId: string, shotType: string, currentShotTypes: string[]) => {
    const exists = currentShotTypes.includes(shotType);
    const updated = exists 
      ? currentShotTypes.filter(t => t !== shotType)
      : [...currentShotTypes, shotType];
    onUpdateGear(itemId, { associatedShotTypes: updated });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name) return;
    onAddGear(newItem);
    setNewItem({ name: '', category: 'body', associatedShotTypes: [] });
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6 pb-24">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Gear Library</h1>
          <p className="text-sm text-zinc-500">Inventory & Shoot Mapping</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="w-10 h-10 rounded-full bg-amber-100 text-black flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <Card className="w-full max-w-sm animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-amber-100">Add New Gear</h2>
              <button onClick={() => setShowAddForm(false)} className="text-zinc-500 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 ml-1">Gear Name</label>
                <input 
                  autoFocus
                  required
                  type="text" 
                  value={newItem.name}
                  onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                  placeholder="e.g. Sony A7IV"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-amber-100/50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 ml-1">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNewItem({ ...newItem, category: cat })}
                      className={`text-[9px] px-3 py-1.5 rounded-full uppercase tracking-widest transition-all ${newItem.category === cat ? 'bg-amber-100 text-black' : 'bg-white/5 text-zinc-500'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 ml-1">Shot Associations</label>
                <div className="flex flex-wrap gap-1.5">
                  {allShotTypes.map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => toggleShotTypeInForm(type)}
                      className={`text-[9px] px-2 py-1 rounded-full border transition-all ${newItem.associatedShotTypes.includes(type) ? 'bg-amber-100 border-amber-100 text-black' : 'bg-white/5 border-white/10 text-zinc-400'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-amber-100 text-black rounded-2xl font-bold text-xs uppercase tracking-widest shadow-xl hover:bg-amber-50 transition-colors"
              >
                Save Gear
              </button>
            </form>
          </Card>
        </div>
      )}

      <div className="space-y-4">
        {gear.map(item => {
          const isNeeded = item.associatedShotTypes.some(t => requiredShotTypes.has(t));
          return (
            <Card 
              key={item.id} 
              className={`relative overflow-hidden group transition-all duration-300 border-2 ${
                item.packed 
                  ? 'bg-emerald-500/5 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.05)]' 
                  : isNeeded ? 'border-amber-100/30 bg-amber-100/5' : 'border-white/5'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => onTogglePacked(item.id)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all text-[10px] uppercase font-bold tracking-widest ${
                      item.packed 
                        ? 'bg-emerald-400 border-emerald-400 text-black scale-105' 
                        : 'bg-white/5 border-white/10 text-zinc-500 hover:text-white'
                    }`}
                  >
                    {item.packed ? <PackageCheck className="w-3.5 h-3.5" /> : <Package className="w-3.5 h-3.5" />}
                    {item.packed ? 'READY' : 'PACK'}
                  </button>
                  <div>
                    <h3 className={`font-semibold text-sm transition-colors ${item.packed ? 'text-emerald-50' : 'text-zinc-100'}`}>{item.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest">{item.category}</span>
                      {!item.packed && isNeeded && (
                        <span className="flex items-center gap-1 text-[8px] text-amber-100 font-black tracking-tighter uppercase px-1.5 py-0.5 rounded bg-amber-100/10 border border-amber-100/20">
                          <AlertCircle className="w-2 h-2" /> Required
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => setEditingItemId(editingItemId === item.id ? null : item.id)}
                    className={`p-2 rounded-xl transition-all ${editingItemId === item.id ? 'bg-amber-100 text-black' : 'hover:bg-white/5 text-zinc-700'}`}
                  >
                    <Tag className={`w-4 h-4 ${item.associatedShotTypes.length > 0 && editingItemId !== item.id ? 'text-amber-100' : ''}`} />
                  </button>
                  <button 
                    onClick={() => onRemoveGear(item.id)}
                    className="p-2 hover:bg-red-500/10 text-zinc-700 hover:text-red-400 rounded-xl transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 opacity-80">
                {item.associatedShotTypes.map(t => (
                  <span key={t} className={`text-[9px] px-2 py-0.5 rounded transition-colors ${
                    item.packed ? 'bg-emerald-400/10 text-emerald-300' : 'bg-zinc-800 text-zinc-400'
                  }`}>
                    {t}
                  </span>
                ))}
              </div>

              {editingItemId === item.id && (
                <div className="mt-4 pt-4 border-t border-white/5 animate-in fade-in slide-in-from-top-2 space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500">Gear Name</label>
                    <input 
                      type="text" 
                      value={item.name}
                      onChange={e => onUpdateGear(item.id, { name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-amber-100/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-[10px] text-zinc-500 uppercase tracking-widest">Update Shot Mapping</h4>
                    <div className="flex flex-wrap gap-2">
                      {allShotTypes.map(type => {
                        const active = item.associatedShotTypes.includes(type);
                        return (
                          <button 
                            key={type}
                            onClick={() => handleUpdateShotType(item.id, type, item.associatedShotTypes)}
                            className={`text-[9px] px-3 py-1.5 rounded-full transition-all border ${active ? 'bg-amber-100 border-amber-100 text-black' : 'bg-white/5 border-white/10 text-zinc-500 hover:bg-white/10'}`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <button onClick={() => setEditingItemId(null)} className="w-full py-2 bg-zinc-800 text-zinc-300 rounded-xl font-bold text-[10px] uppercase tracking-widest">Done</button>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

const PlannerView: React.FC<{ 
  ideas: Idea[]; 
  gear: GearItem[]; 
  onTogglePacked: (id: string) => void 
}> = ({ ideas, gear, onTogglePacked }) => {
  const plannedIdeas = useMemo(() => ideas.filter(i => i.status === 'planned'), [ideas]);
  
  const suggestedGear = useMemo(() => {
    const requiredShotTypes = new Set<string>();
    plannedIdeas.forEach(i => {
      const concept = i.concepts?.find(c => c.id === i.selectedConceptId);
      concept?.shotTypes.forEach(t => requiredShotTypes.add(t));
      i.additionalShots?.forEach(t => requiredShotTypes.add(t));
    });
    return gear.filter(g => g.associatedShotTypes.some(type => requiredShotTypes.has(type)));
  }, [plannedIdeas, gear]);

  return (
    <div className="space-y-6 pb-24">
      <h1 className="text-2xl font-bold">Shoot Day Planner</h1>
      {plannedIdeas.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-zinc-500 italic">No shoots planned yet.</p>
        </Card>
      ) : (
        <>
          <Card title="Shoot List">
            <div className="space-y-4">
              {plannedIdeas.map(idea => {
                const concept = idea.concepts?.find(c => c.id === idea.selectedConceptId);
                return (
                  <div key={idea.id} className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <h4 className="text-sm font-bold text-amber-100">{concept?.title || idea.text}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="w-3 h-3 text-zinc-500" />
                      <span className="text-[10px] text-zinc-400">{idea.shootDate || 'TBD'}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
          <Card title="Packing Suggestions">
            <div className="space-y-3">
              {suggestedGear.map(item => (
                <div key={item.id} onClick={() => onTogglePacked(item.id)} className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition-all ${item.packed ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-amber-100/5 border-amber-100/20'}`}>
                  <div className="flex items-center gap-3">
                    {item.packed ? <PackageCheck className="w-4 h-4 text-emerald-400" /> : <Package className="w-4 h-4 text-amber-100" />}
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <span className={`text-[10px] uppercase font-bold ${item.packed ? 'text-emerald-400' : 'text-zinc-600'}`}>
                    {item.packed ? 'Secured' : 'Missing'}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  );
};

const AnalyticsView: React.FC = () => (
  <div className="space-y-6 pb-24 text-center py-12">
    <h1 className="text-2xl font-bold">Insights</h1>
    <Card className="p-12">
      <BarChart3 className="w-12 h-12 mx-auto text-zinc-700 mb-4" />
      <p className="text-zinc-500 italic">Analytics will appear after your first post.</p>
    </Card>
  </div>
);

// --- Main Application ---

export default function App() {
  const [view, setView] = useState<View>(View.ONBOARDING);
  const [profile, setProfile] = useState<CreatorProfile | null>(null);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [gear, setGear] = useState<GearItem[]>([
    { id: '1', name: 'Sony A7IV', category: 'body', packed: false, associatedShotTypes: ["Cinematic", "Wide Landscape"] },
    { id: '2', name: 'GoPro Hero 12', category: 'body', packed: false, associatedShotTypes: ["POV", "Action"] }
  ]);

  const handleUpdateIdea = (updatedIdea: Idea) => {
    setIdeas(prev => prev.map(i => i.id === updatedIdea.id ? updatedIdea : i));
  };

  const handleAddIdea = async (text: string) => {
    const rawConcepts = await generateReelStrategy(text, profile);
    const concepts: ReelConcept[] = rawConcepts.map((c: any) => ({
      ...c,
      id: Math.random().toString(36).substr(2, 9)
    }));

    const newIdea: Idea = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      status: 'draft',
      concepts,
      audioLinks: [],
      talentLinks: [],
      inspirationLinks: [],
      visualInspirationUrls: [],
      additionalShots: []
    };
    setIdeas(prev => [newIdea, ...prev]);
  };

  const handlePlanIdea = (ideaId: string, conceptId: string) => {
    setIdeas(prev => prev.map(i => i.id === ideaId ? { ...i, status: 'planned', selectedConceptId: conceptId } : i));
    setView(View.PLANNER);
  };

  const handleTogglePacked = (id: string) => setGear(prev => prev.map(g => g.id === id ? { ...g, packed: !g.packed } : g));
  const handleRemoveGear = (id: string) => setGear(prev => prev.filter(g => g.id !== id));
  const handleUpdateGear = (itemId: string, updates: Partial<GearItem>) => setGear(prev => prev.map(g => g.id === itemId ? { ...g, ...updates } : g));
  const handleAddGear = (newItem: Omit<GearItem, 'id' | 'packed'>) => {
    setGear(prev => [...prev, { ...newItem, id: Math.random().toString(36).substr(2, 9), packed: false }]);
  };

  if (!profile) return <Onboarding onComplete={(p) => { setProfile(p); setView(View.DASHBOARD); }} />;

  return (
    <div className="max-w-md mx-auto min-h-screen relative font-inter bg-[#09090b] text-zinc-100 overflow-x-hidden">
      <header className="sticky top-0 z-40 bg-[#09090b]/80 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
            <Camera className="w-5 h-5 text-black" />
          </div>
          <span className="text-sm font-black tracking-tighter uppercase italic">Creator OS</span>
        </div>
        <button onClick={() => setProfile(null)} className="p-2 rounded-full hover:bg-white/5"><Settings className="w-4 h-4 text-zinc-500" /></button>
      </header>

      <main className="px-6 py-6">
        {view === View.DASHBOARD && <Dashboard profile={profile} plannedIdeas={ideas.filter(i => i.status === 'planned')} />}
        {view === View.STRATEGY && <Strategy profile={profile} ideas={ideas} onUpdateIdea={handleUpdateIdea} onAddIdea={handleAddIdea} />}
        {view === View.GEAR && <GearView gear={gear} plannedIdeas={ideas.filter(i => i.status === 'planned')} onTogglePacked={handleTogglePacked} onAddGear={handleAddGear} onRemoveGear={handleRemoveGear} onUpdateGear={handleUpdateGear} />}
        {view === View.PLANNER && <PlannerView ideas={ideas} gear={gear} onTogglePacked={handleTogglePacked} />}
        {view === View.ANALYTICS && <AnalyticsView />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-3 bg-gradient-to-t from-black via-black to-transparent pointer-events-none">
        <div className="max-w-md mx-auto bg-zinc-900/90 border border-white/10 backdrop-blur-xl rounded-full px-6 py-2 flex justify-between items-center pointer-events-auto">
          <NavItem icon={<Home className="w-5 h-5" />} label="Home" active={view === View.DASHBOARD} onClick={() => setView(View.DASHBOARD)} />
          <NavItem icon={<Lightbulb className="w-5 h-5" />} label="Ideas" active={view === View.STRATEGY} onClick={() => setView(View.STRATEGY)} />
          <button onClick={() => setView(View.PLANNER)} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all -mt-8 ${view === View.PLANNER ? 'bg-amber-100 text-black' : 'bg-zinc-800 text-amber-100'}`}><CheckCircle2 className="w-6 h-6" /></button>
          <NavItem icon={<Camera className="w-5 h-5" />} label="Gear" active={view === View.GEAR} onClick={() => setView(View.GEAR)} />
          <NavItem icon={<BarChart3 className="w-5 h-5" />} label="Stats" active={view === View.ANALYTICS} onClick={() => setView(View.ANALYTICS)} />
        </div>
      </nav>
    </div>
  );
}
