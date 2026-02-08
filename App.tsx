import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore, StoreProvider } from './storeContext';
import { 
  ShoppingBag, Shield, Activity, Package, BarChart3, 
  Map, User, Lock, Trash2, Edit3, X, ChevronRight, 
  Plus, CheckCircle, Globe, Zap, Flame, TrendingUp, Users, Target, Search, Sparkles, Camera, Upload, ExternalLink, Loader2, Ticket, AlertCircle
} from 'lucide-react';
import { getMarketIntelligence, getLookbookRecommendation, getTrendResearch } from './geminiService';

// --- SHARED UI ---

const Toast = () => {
  const { notification } = useStore();
  return (
    <AnimatePresence>
      {notification && (
        <motion.div 
          initial={{ opacity: 0, y: 50, x: '-50%' }} 
          animate={{ opacity: 1, y: 0, x: '-50%' }} 
          exit={{ opacity: 0, y: 20, x: '-50%' }}
          className={`fixed bottom-10 left-1/2 z-[9999] px-8 py-4 rounded-full shadow-2xl border border-white/10 backdrop-blur-xl flex items-center gap-4 ${notification.type === 'error' ? 'bg-red-600/90' : 'bg-black/90'}`}
        >
          <span className="text-[10px] font-black uppercase tracking-widest text-white">{notification.msg}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const BlockedScreen = ({ ip }: { ip: string }) => (
  <div className="fixed inset-0 z-[9999] bg-[#050505] text-white flex flex-col items-center justify-center p-10">
    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-xl text-center">
      <div className="w-24 h-24 bg-red-600/20 text-red-600 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 text-4xl shadow-2xl">🚫</div>
      <h1 className="text-5xl font-black tracking-tighter uppercase italic mb-6 leading-none">Access Terminated.</h1>
      <p className="text-gray-500 font-bold uppercase text-[10px] tracking-[0.4em] mb-12 leading-relaxed">
        Seu IP {ip} foi identificado em uma tentativa de violação dos protocolos DaCruz Engine. O sistema de defesa cibernética foi ativado.
      </p>
      <div className="bg-white/5 border border-white/10 p-6 rounded-3xl inline-block font-mono text-red-500 text-xl font-black tracking-widest">
        403 ACCESS DENIED
      </div>
    </motion.div>
  </div>
);

const SalesTicker = () => {
  const [visible, setVisible] = useState(false);
  const [sale, setSale] = useState<any>(null);
  const data = [
    { name: 'Ricardo', city: 'São Paulo', item: 'ESSENCE TEE v1' },
    { name: 'Ana', city: 'Curitiba', item: 'HEAVY HOODIE ALPHA' },
    { name: 'Felipe', city: 'Rio de Janeiro', item: 'CARGO PANTS PERIMETER' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSale(data[Math.floor(Math.random() * data.length)]);
      setVisible(true);
      setTimeout(() => setVisible(false), 5000);
    }, 25000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && sale && (
        <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -100, opacity: 0 }}
          className="fixed bottom-10 left-10 z-[1000] bg-white text-black p-5 rounded-[2rem] shadow-2xl flex items-center gap-4 min-w-[320px] border border-gray-100">
          <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center text-xl">🛍️</div>
          <div>
            <p className="text-[9px] font-black uppercase tracking-widest text-blue-600">Venda Realizada!</p>
            <p className="text-[11px] font-bold leading-tight">{sale.name} em {sale.city}<br/>comprou <span className="italic">{sale.item}</span></p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- ADMIN SUB-COMPONENTS ---

const FinancialSniper = ({ metrics, products, fees }: any) => {
  const taxAmount = metrics.totalRev * (fees.tax / 100);
  const gatewayAmount = metrics.totalRev * (fees.gateway / 100);
  const operationalCosts = products.reduce((acc: number, p: any) => acc + (p.stock * (fees.packaging + fees.shipping)), 0);
  const netProfit = metrics.profit - taxAmount - gatewayAmount - operationalCosts;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      <div className="bg-white/[0.02] border border-white/5 p-8 rounded-[2.5rem]">
        <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-2">Impostos + Taxas ({fees.tax + fees.gateway}%)</p>
        <p className="text-2xl font-black text-red-500">- {(taxAmount + gatewayAmount).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
      </div>
      <div className="bg-white/[0.02] border border-white/5 p-8 rounded-[2.5rem]">
        <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-2">Custo Operacional Est.</p>
        <p className="text-2xl font-black text-blue-400">- {operationalCosts.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
      </div>
      <div className="bg-green-500/10 border border-green-500/20 p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(34,197,94,0.1)]">
        <p className="text-[8px] font-black text-green-500 uppercase tracking-widest mb-2">Lucro Líquido Projetado</p>
        <p className="text-3xl font-black text-green-500">{netProfit.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
        <p className="text-[9px] font-bold text-gray-400 mt-2 uppercase">Margem Real: {metrics.totalRev > 0 ? ((netProfit / metrics.totalRev) * 100).toFixed(1) : 0}%</p>
      </div>
    </div>
  );
};

const GodView = () => {
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    const int = setInterval(() => setPulse(p => (p + 1) % 100), 2000);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="bg-white/[0.02] border border-white/5 rounded-[3rem] p-10 flex flex-col items-center justify-center relative overflow-hidden group min-h-[300px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent opacity-50" />
      <Map size={40} className="text-blue-500 mb-6 relative z-10" />
      <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400 relative z-10">Global Traffic Map</h4>
      <p className="text-[8px] font-bold text-blue-500/50 uppercase mt-4 animate-pulse relative z-10">Live Signal: Node_{pulse}</p>
      
      <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 opacity-5 pointer-events-none">
        {Array.from({ length: 144 }).map((_, i) => (
          <div key={i} className="border-[0.5px] border-white/10" />
        ))}
      </div>
      
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }} 
        transition={{ repeat: Infinity, duration: 3 }}
        className="absolute top-1/3 left-1/4 w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)]"
      />
      <motion.div 
        animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.5, 0.2] }} 
        transition={{ repeat: Infinity, duration: 4, delay: 1 }}
        className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-blue-400 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.6)]"
      />
    </div>
  );
};

const DropCam = ({ products }: { products: any[] }) => (
  <div className="bg-white/[0.02] border border-white/5 rounded-[3rem] p-10 flex flex-col overflow-hidden min-h-[300px]">
    <div className="flex justify-between items-center mb-8">
      <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Drop Feed v2.4</h4>
      <span className="flex items-center gap-2 text-[8px] font-black text-red-500 uppercase">
        <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
        REC
      </span>
    </div>
    <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2 dark-scrollbar">
      {products.slice().sort((a,b) => b.views - a.views).map(p => (
        <div key={p.id} className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-all group">
          <div className="relative overflow-hidden w-12 h-12 rounded-lg">
            <img src={p.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all" />
          </div>
          <div className="flex-1 truncate">
            <p className="text-[9px] font-black uppercase tracking-tighter truncate text-white/90">{p.name}</p>
            <div className="flex items-center gap-2 mt-1">
              <Activity size={8} className="text-blue-500" />
              <p className="text-[7px] text-gray-500 font-bold uppercase">{p.views} Hot Clicks</p>
            </div>
          </div>
          <div className="text-right">
            <p className={`text-[8px] font-black ${p.stock < 5 ? 'text-red-500' : 'text-green-500'}`}>{p.stock} PCS</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// --- LOOKBOOK MODAL ---

const LookbookModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const { products, addToCart } = useStore();
  const [file, setFile] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      const reader = new FileReader();
      reader.onloadend = () => setFile(reader.result as string);
      reader.readAsDataURL(f);
    }
  };

  const analyzeStyle = async () => {
    if (!file) return;
    setLoading(true);
    const recommendation = await getLookbookRecommendation(file, products);
    setResult(recommendation);
    setLoading(false);
  };

  const recommendedItems = useMemo(() => {
    if (!result) return [];
    return products.filter(p => result.recommendations.includes(p.id));
  }, [result, products]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[7000] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6">
          <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="bg-white w-full max-w-4xl rounded-[4rem] overflow-hidden flex flex-col md:flex-row h-[85vh] shadow-2xl relative">
            <button onClick={onClose} className="absolute top-8 right-8 z-10 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all"><X size={20}/></button>
            
            <div className="md:w-1/2 bg-gray-100 p-12 flex flex-col justify-center items-center relative overflow-hidden">
               {file ? (
                 <img src={file} className="w-full h-full object-cover absolute inset-0 opacity-40 blur-sm" />
               ) : (
                 <div className="absolute inset-0 bg-gradient-to-tr from-gray-200 to-white" />
               )}
               
               <div className="relative z-10 text-center space-y-8 w-full">
                 <div className="w-24 h-24 bg-black text-white rounded-3xl flex items-center justify-center mx-auto shadow-2xl mb-4">
                   <Camera size={40} />
                 </div>
                 <h2 className="text-4xl font-black italic uppercase tracking-tighter text-black leading-none">Lookbook AI.</h2>
                 <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest max-w-[200px] mx-auto">Upload your fit, let the engine define your upgrade.</p>
                 
                 <div 
                   onClick={() => fileInputRef.current?.click()}
                   className="border-2 border-dashed border-black/10 rounded-[2.5rem] p-12 cursor-pointer hover:bg-black/5 transition-all group"
                 >
                   {file ? (
                     <div className="space-y-4">
                       <img src={file} className="w-32 h-32 mx-auto rounded-2xl object-cover shadow-xl border-4 border-white" />
                       <p className="text-[9px] font-black uppercase tracking-widest text-black">Image Loaded</p>
                     </div>
                   ) : (
                     <div className="flex flex-col items-center gap-4">
                        <Upload size={24} className="text-gray-400 group-hover:text-black transition-colors" />
                        <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">Click to upload fit</span>
                     </div>
                   )}
                 </div>
                 <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFile} />
                 
                 {file && !result && (
                   <button 
                    onClick={analyzeStyle} 
                    disabled={loading}
                    className="w-full bg-black text-white py-6 rounded-3xl font-black text-[11px] uppercase tracking-[0.4em] shadow-2xl flex items-center justify-center gap-4 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
                   >
                     {loading ? <Loader2 className="animate-spin" size={18} /> : <Zap size={18} />}
                     {loading ? 'Analyzing Vibe...' : 'Initiate Analysis'}
                   </button>
                 )}
               </div>
            </div>

            <div className="md:w-1/2 p-12 bg-white flex flex-col justify-center overflow-y-auto custom-scrollbar">
              <AnimatePresence mode="wait">
                {result ? (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
                    <div>
                      <h3 className="text-[9px] font-black text-blue-600 uppercase tracking-widest mb-2">Style Analysis</h3>
                      <p className="text-xl font-black italic text-black leading-tight uppercase tracking-tighter">"{result.styleAnalysis}"</p>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Recommended Drops</h3>
                      <div className="grid gap-4">
                        {recommendedItems.map(p => (
                          <div key={p.id} className="flex items-center gap-6 p-6 bg-gray-50 rounded-3xl group border border-transparent hover:border-black/10 transition-all">
                            <img src={p.image} className="w-20 h-24 object-cover rounded-2xl shadow-md grayscale group-hover:grayscale-0 transition-all" />
                            <div className="flex-1">
                              <h4 className="text-xs font-black uppercase italic text-black">{p.name}</h4>
                              <p className="text-[10px] font-bold text-gray-400">R$ {p.price.toFixed(2)}</p>
                              <button onClick={() => addToCart(p, 'M')} className="mt-4 text-[9px] font-black text-blue-600 uppercase tracking-widest hover:underline">Add to bag +</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button onClick={() => { setFile(null); setResult(null); }} className="text-[9px] font-black text-gray-300 uppercase tracking-widest hover:text-red-500 transition-colors">Reset analysis</button>
                  </motion.div>
                ) : (
                  <div className="text-center opacity-20 py-20">
                    <Sparkles size={48} className="mx-auto mb-6" />
                    <p className="text-[10px] font-black uppercase tracking-[0.4em]">Engine Standby</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- ADMIN PANEL ---

const AdminMasterPanel = ({ onClose }: { onClose: () => void }) => {
  const { 
    products, addProduct, removeProduct, updateProduct, 
    coupons, addCoupon, removeCoupon, 
    partners, addPartner, removePartner,
    fees, setFees, bannedIps, toggleBanIp, usersOnline, currentUserIp, notify
  } = useStore();
  
  const [activeTab, setActiveTab] = useState('stats');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', price: 0, costPrice: 0, image: '', stock: 0 });
  const [mktForm, setMktForm] = useState({ code: '', discount: 0 });
  const [partnerForm, setPartnerForm] = useState({ name: '', code: '' });
  const [whitelistIp, setWhitelistIp] = useState('');
  
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<any[]>([]);
  const [trendQuery, setTrendQuery] = useState('');
  const [trendLoading, setTrendLoading] = useState(false);
  const [trendResult, setTrendResult] = useState<{ text: string, sources: any[] } | null>(null);

  const metrics = useMemo(() => {
    const totalRev = products.reduce((a: number, p: any) => a + (p.price * (p.stock || 0)), 0);
    const totalCost = products.reduce((a: number, p: any) => a + (p.costPrice * (p.stock || 0)), 0);
    return { totalRev, profit: totalRev - totalCost };
  }, [products]);

  const handleAiMarketIntel = async () => {
    setAiLoading(true);
    const results = await getMarketIntelligence(products);
    setAiSuggestions(results);
    setAiLoading(false);
    notify("Inteligência de mercado processada.");
  };

  const handleTrendResearch = async () => {
    if (!trendQuery) return;
    setTrendLoading(true);
    const result = await getTrendResearch(trendQuery);
    setTrendResult(result);
    setTrendLoading(false);
    notify("Pesquisa de tendências concluída.");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ name: '', price: 0, costPrice: 0, image: '', stock: 0 });
  };

  return (
    <div className="fixed inset-0 z-[5000] bg-[#050505] text-white flex font-sans overflow-hidden">
      <motion.aside initial={{ x: -100 }} animate={{ x: 0 }} className="w-72 bg-white/[0.02] border-r border-white/5 p-8 flex flex-col">
        <div className="mb-12 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg shadow-2xl" />
          <h2 className="text-xl font-black italic tracking-tighter uppercase">DaCruz<span className="text-blue-500">PRO</span></h2>
        </div>
        
        <button onClick={onClose} className="mb-8 w-full flex items-center justify-center gap-2 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] transition-all group">
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Voltar ao Site
        </button>

        <nav className="flex-1 space-y-2 overflow-y-auto custom-scrollbar dark-scrollbar">
          {[
            { id: 'stats', label: 'Overview', icon: <Activity size={18}/> },
            { id: 'inventory', label: 'Estoque', icon: <Package size={18}/> },
            { id: 'marketing', label: 'Marketing', icon: <Zap size={18}/> },
            { id: 'partners', label: 'Influencers', icon: <Users size={18}/> },
            { id: 'trendlab', label: 'Trend Lab', icon: <Search size={18}/> },
            { id: 'ai', label: 'Market AI', icon: <Sparkles size={18}/> },
            { id: 'system', label: 'Security', icon: <Shield size={18}/> }
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-white text-black shadow-2xl' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </nav>

        <button onClick={onClose} className="mt-auto p-4 bg-red-500/10 text-red-500 border border-red-500/20 rounded-2xl text-[9px] font-black uppercase hover:bg-red-500 hover:text-white transition-all">Encerrar Console</button>
      </motion.aside>

      <main className="flex-1 p-12 overflow-y-auto custom-scrollbar dark-scrollbar bg-gradient-to-br from-[#050505] to-[#0a0a0a]">
        <AnimatePresence mode="wait">
          {activeTab === 'stats' && (
            <motion.div key="stats" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
              <FinancialSniper metrics={metrics} products={products} fees={fees} />
              <div className="flex justify-between items-end">
                <div>
                  <h1 className="text-5xl font-black uppercase italic tracking-tighter leading-none text-white">Business Intelligence.</h1>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-2">Painel Operacional — Status: <span className="text-green-500">NOMINAL</span></p>
                </div>
                <div className="text-right">
                  <span className="text-green-500 text-xs font-black uppercase flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Online: {usersOnline} Nodes
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <GodView />
                <DropCam products={products} />
              </div>
            </motion.div>
          )}

          {activeTab === 'inventory' && (
            <motion.div key="inventory" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-black italic uppercase text-white leading-none">Gestão de Estoque</h2>
                {editingId && (
                  <button onClick={cancelEdit} className="bg-red-500/10 text-red-500 border border-red-500/20 px-6 py-2 rounded-xl text-[9px] font-black uppercase hover:bg-red-500 hover:text-white transition-all flex items-center gap-2">
                    <X size={12}/> Cancelar Edição
                  </button>
                )}
              </div>
              <div className="bg-white/[0.03] border border-white/10 p-10 rounded-[3rem] grid grid-cols-1 md:grid-cols-5 gap-6 items-end shadow-2xl relative">
                {editingId && <div className="absolute top-4 right-8 text-[8px] font-black text-blue-500 uppercase tracking-widest animate-pulse">Editando Item...</div>}
                <div className="space-y-2">
                  <label className="text-[8px] font-black uppercase text-gray-400 ml-2">Nome do Drop</label>
                  <input value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-xs font-bold outline-none focus:border-blue-500 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[8px] font-black uppercase text-gray-400 ml-2">Preço de Venda</label>
                  <input type="number" value={formData.price} onChange={e=>setFormData({...formData, price: Number(e.target.value)})} className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-xs font-bold outline-none focus:border-blue-500 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[8px] font-black uppercase text-gray-400 ml-2">Custo Unitário</label>
                  <input type="number" value={formData.costPrice} onChange={e=>setFormData({...formData, costPrice: Number(e.target.value)})} className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-xs font-bold outline-none focus:border-blue-500 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[8px] font-black uppercase text-gray-400 ml-2">URL Imagem</label>
                  <input value={formData.image} onChange={e=>setFormData({...formData, image: e.target.value})} className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-xs font-bold outline-none focus:border-blue-500 transition-all" placeholder="https://..." />
                </div>
                <button 
                  onClick={() => {
                    if (editingId) { 
                      updateProduct(editingId, formData); 
                      setEditingId(null); 
                      notify("Produto atualizado.");
                    } else { 
                      addProduct({ ...formData, id: Date.now().toString(), stock: 50, views: 0 }); 
                      notify("Novo produto adicionado.");
                    }
                    setFormData({ name: '', price: 0, costPrice: 0, image: '', stock: 0 });
                  }} 
                  className={`p-4 rounded-2xl font-black text-[10px] uppercase hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 ${editingId ? 'bg-green-600' : 'bg-blue-600'}`}
                >
                  {editingId ? <CheckCircle size={14}/> : <Plus size={14}/>}
                  {editingId ? 'Salvar Alterações' : 'Adicionar Produto'}
                </button>
              </div>

              <div className="grid gap-4 max-h-[50vh] overflow-y-auto custom-scrollbar pr-2 dark-scrollbar">
                {products.length === 0 && <div className="py-20 text-center opacity-20 uppercase font-black text-xs tracking-widest">Nenhum produto em estoque</div>}
                {products.map(p => (
                  <div key={p.id} className="bg-white/[0.02] border border-white/5 p-6 rounded-[2rem] flex justify-between items-center group hover:bg-white/[0.05] transition-all">
                    <div className="flex items-center gap-6">
                      <div className="relative overflow-hidden w-16 h-16 rounded-xl border border-white/10">
                        <img src={p.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                      </div>
                      <div>
                        <h4 className="font-black uppercase italic text-white text-lg tracking-tighter">{p.name}</h4>
                        <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mt-1">
                          Mark-up: {(((p.price - p.costPrice) / p.costPrice) * 100).toFixed(0)}% | R$ {p.price.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button onClick={() => { setEditingId(p.id); setFormData(p); }} className="w-10 h-10 flex items-center justify-center bg-blue-500/10 text-blue-500 rounded-xl hover:bg-blue-500 hover:text-white transition-all shadow-lg"><Edit3 size={16}/></button>
                      <button onClick={() => { removeProduct(p.id); notify("Produto removido.", "error"); }} className="w-10 h-10 flex items-center justify-center bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-lg"><Trash2 size={16}/></button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'marketing' && (
            <motion.div key="marketing" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
              <h2 className="text-3xl font-black italic uppercase text-white leading-none">Promo Engine</h2>
              <div className="bg-white/[0.03] border border-white/10 p-10 rounded-[3rem] flex gap-6 items-end shadow-2xl">
                <div className="flex-1 space-y-2">
                  <label className="text-[8px] font-black text-gray-400 uppercase ml-2">Código do Cupom</label>
                  <input value={mktForm.code} onChange={e=>setMktForm({...mktForm, code: e.target.value.toUpperCase()})} className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-xs font-black uppercase outline-none focus:border-blue-500" placeholder="EX: BATTLE20" />
                </div>
                <div className="w-32 space-y-2">
                  <label className="text-[8px] font-black text-gray-400 uppercase ml-2">Desconto (%)</label>
                  <input type="number" value={mktForm.discount} onChange={e=>setMktForm({...mktForm, discount: Number(e.target.value)})} className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-xs font-bold outline-none focus:border-blue-500" />
                </div>
                <button onClick={() => { addCoupon(mktForm.code, mktForm.discount); setMktForm({code:'', discount:0}); notify(`Cupom ${mktForm.code} ativado.`); }} className="bg-white text-black px-10 py-4 rounded-2xl font-black text-[10px] uppercase shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                  <Ticket size={14}/> Ativar Voucher
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {coupons.map(c => (
                  <div key={c.code} className="bg-white/[0.03] border border-dashed border-white/20 p-8 rounded-[2.5rem] flex justify-between items-center group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none"><Ticket size={64}/></div>
                    <div>
                      <p className="text-[8px] font-black text-blue-500 uppercase tracking-widest mb-1">Cupom Ativo</p>
                      <h4 className="text-2xl font-black italic text-white tracking-tighter">{c.code}</h4>
                    </div>
                    <div className="text-right">
                      <span className="text-xl font-black text-green-500">-{c.discount}%</span>
                      <button onClick={() => { removeCoupon(c.code); notify("Cupom desativado.", "error"); }} className="block text-[8px] font-black text-red-500 uppercase mt-2 opacity-0 group-hover:opacity-100 transition-opacity">Deletar</button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'partners' && (
            <motion.div key="partners" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
              <h2 className="text-3xl font-black italic uppercase text-white leading-none">Rede de Influencers</h2>
              <div className="bg-white/[0.03] border border-white/10 p-10 rounded-[3rem] grid grid-cols-1 md:grid-cols-3 gap-6 items-end shadow-2xl">
                <div className="space-y-2">
                  <label className="text-[8px] font-black uppercase text-gray-400 ml-2">Nome do Parceiro</label>
                  <input value={partnerForm.name} onChange={e=>setPartnerForm({...partnerForm, name: e.target.value})} className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-xs font-bold outline-none focus:border-blue-500" placeholder="Ex: @pedro_street" />
                </div>
                <div className="space-y-2">
                  <label className="text-[8px] font-black uppercase text-gray-400 ml-2">Código de Cupom</label>
                  <input value={partnerForm.code} onChange={e=>setPartnerForm({...partnerForm, code: e.target.value.toUpperCase()})} className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-xs font-black uppercase outline-none focus:border-blue-500" />
                </div>
                <button 
                  onClick={() => {
                    addPartner({ name: partnerForm.name, code: partnerForm.code, clicks: 0, sales: 0, roi: 'Mid' });
                    setPartnerForm({ name: '', code: '' });
                    notify("Influencer vinculado à engine.");
                  }} 
                  className="bg-blue-600 p-4 rounded-2xl font-black text-[10px] uppercase hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Users size={14}/> Vincular Influencer
                </button>
              </div>
              <div className="space-y-4 max-h-[50vh] overflow-y-auto custom-scrollbar pr-2 dark-scrollbar">
                {partners.map(p => (
                  <div key={p.code} className="bg-white/[0.02] border border-white/5 p-8 rounded-[2.5rem] flex justify-between items-center hover:bg-white/[0.05] transition-all group">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-xl shadow-inner">👤</div>
                      <div>
                        <h4 className="text-xl font-black text-white italic uppercase tracking-tighter">{p.name}</h4>
                        <span className="text-[8px] bg-blue-500/10 text-blue-400 px-3 py-1 rounded-lg font-black uppercase border border-blue-500/20">TRACKING: {p.code}</span>
                      </div>
                    </div>
                    <div className="flex gap-12 text-right items-center">
                      <div><p className="text-[8px] font-black text-gray-500 uppercase mb-1">Faturamento</p><p className="text-xl font-black text-green-500">R$ {p.sales.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p></div>
                      <div className="min-w-[80px]"><p className="text-[8px] font-black text-gray-500 uppercase mb-1">ROI</p><p className={`text-xl font-black ${p.roi === 'High' ? 'text-green-500' : p.roi === 'Mid' ? 'text-blue-500' : 'text-red-500'}`}>{p.roi}</p></div>
                      <button onClick={() => { removePartner(p.code); notify("Parceria encerrada.", "error"); }} className="w-10 h-10 flex items-center justify-center bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"><Trash2 size={16}/></button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'trendlab' && (
            <motion.div key="trendlab" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-10">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-black italic uppercase text-white leading-none">Trend Lab — Deep Grounding</h2>
                <div className="flex gap-4">
                  <input 
                    value={trendQuery} 
                    onChange={e => setTrendQuery(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleTrendResearch()}
                    placeholder="Search trends (e.g., techwear 2025)..." 
                    className="bg-white/5 border border-white/10 px-8 py-4 rounded-2xl text-xs font-black outline-none focus:border-blue-500 transition-all w-80 text-white" 
                  />
                  <button onClick={handleTrendResearch} disabled={trendLoading} className="bg-white text-black px-8 py-4 rounded-2xl font-black text-[10px] uppercase hover:scale-105 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                    {trendLoading ? <Loader2 className="animate-spin" size={16} /> : <Search size={16} />} 
                    Research
                  </button>
                </div>
              </div>

              {trendResult ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                  <div className="lg:col-span-2 bg-white/[0.03] border border-white/10 p-12 rounded-[4rem] space-y-8 shadow-2xl">
                    <div className="flex items-center gap-4 text-blue-500">
                      <Sparkles size={20}/>
                      <h3 className="text-[10px] font-black uppercase tracking-widest">IA Intelligence Synthesis</h3>
                    </div>
                    <div className="text-gray-300 leading-relaxed text-sm whitespace-pre-wrap font-medium">
                      {trendResult.text}
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-3">
                      <Globe size={14}/> Grounding Sources
                    </h3>
                    <div className="grid gap-4 max-h-[500px] overflow-y-auto custom-scrollbar pr-2 dark-scrollbar">
                      {trendResult.sources.length === 0 && <div className="text-center py-10 opacity-20 text-[10px] font-black uppercase">Nenhuma fonte direta encontrada</div>}
                      {trendResult.sources.map((src, i) => (
                        <a key={i} href={src.uri} target="_blank" rel="noopener noreferrer" className="bg-white/[0.02] border border-white/5 p-6 rounded-[2rem] flex justify-between items-center group hover:bg-white/[0.08] transition-all border-l-2 border-l-transparent hover:border-l-blue-500">
                          <div className="flex-1 truncate mr-4">
                            <p className="text-[10px] font-black text-white uppercase truncate mb-1">{src.title || 'Untitled Source'}</p>
                            <p className="text-[8px] text-gray-500 font-bold uppercase truncate font-mono">{src.uri}</p>
                          </div>
                          <ExternalLink size={14} className="text-gray-500 group-hover:text-white transition-colors flex-shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-96 border-2 border-dashed border-white/10 rounded-[4rem] flex flex-col items-center justify-center opacity-30 group">
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}>
                    <Search size={48} className="mb-6 text-gray-400 group-hover:text-blue-500 transition-colors" />
                  </motion.div>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em]">Engine Standby — Awaiting Protocol</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'ai' && (
            <motion.div key="ai" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
               <div className="flex justify-between items-center">
                 <h2 className="text-3xl font-black italic uppercase text-white leading-none">Gemini Market Intelligence.</h2>
                 <button onClick={handleAiMarketIntel} disabled={aiLoading} className="bg-blue-600 px-8 py-4 rounded-2xl font-black text-[10px] uppercase flex items-center gap-3 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 shadow-lg shadow-blue-900/20">
                   {aiLoading ? <Zap className="animate-spin" size={16} /> : <Sparkles size={16} />} 
                   {aiLoading ? 'Analizando Dados...' : 'Gerar Insight Estratégico'}
                 </button>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                 {aiSuggestions.map((s, idx) => (
                   <div key={idx} className="bg-white/[0.03] border border-white/10 p-10 rounded-[3rem] space-y-4 hover:bg-white/[0.06] transition-all border-t-4 border-t-blue-500/50 shadow-xl">
                     <div className="flex justify-between items-start">
                        <p className="text-blue-500 text-[10px] font-black uppercase tracking-[0.2em]">Drop Concept #{idx+1}</p>
                        <Zap size={14} className="text-blue-500/30" />
                     </div>
                     <h4 className="text-2xl font-black italic text-white uppercase tracking-tighter leading-tight">{s.concept}</h4>
                     <p className="text-xs text-gray-400 leading-relaxed font-medium">{s.reasoning}</p>
                     <div className="pt-6 border-t border-white/5 flex justify-between items-center">
                       <div className="space-y-1">
                          <p className="text-[8px] font-black text-gray-500 uppercase">Suggested Price</p>
                          <span className="text-green-500 font-black text-2xl">R$ {s.suggestedPrice.toFixed(2)}</span>
                       </div>
                       <button className="bg-white/10 hover:bg-white text-white hover:text-black px-6 py-2 rounded-full font-black text-[8px] uppercase tracking-widest transition-all">Adopt</button>
                     </div>
                   </div>
                 ))}
                 {!aiLoading && aiSuggestions.length === 0 && (
                   <div className="col-span-full py-20 text-center border-2 border-dashed border-white/10 rounded-[3rem] bg-white/[0.01]">
                      <Sparkles size={32} className="mx-auto mb-4 text-gray-700" />
                      <p className="text-[10px] font-black uppercase text-gray-600 tracking-[0.4em]">Engine Pronto para Processar sua Inventário</p>
                   </div>
                 )}
               </div>
            </motion.div>
          )}

          {activeTab === 'system' && (
            <motion.div key="system" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
              <h2 className="text-3xl font-black italic uppercase text-white leading-none">Configurações de Segurança</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-[3rem] p-10 space-y-8 shadow-2xl">
                <h3 className="text-xl font-black italic uppercase flex items-center gap-3 text-blue-500">
                  <BarChart3 size={20}/> Calibragem Financeira
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase text-gray-400 ml-2">Imposto (%)</label>
                    <input type="number" value={fees.tax} onChange={e=>setFees({...fees, tax: Number(e.target.value)})} className="w-full bg-white/5 p-5 rounded-2xl font-black outline-none border border-white/10 text-xl focus:border-blue-500 transition-all text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase text-gray-400 ml-2">Taxa Gateway (%)</label>
                    <input type="number" value={fees.gateway} onChange={e=>setFees({...fees, gateway: Number(e.target.value)})} className="w-full bg-white/5 p-5 rounded-2xl font-black outline-none border border-white/10 text-xl focus:border-blue-500 transition-all text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase text-gray-400 ml-2">Embalagem (R$)</label>
                    <input type="number" value={fees.packaging} onChange={e=>setFees({...fees, packaging: Number(e.target.value)})} className="w-full bg-white/5 p-5 rounded-2xl font-black outline-none border border-white/10 text-xl focus:border-blue-500 transition-all text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase text-gray-400 ml-2">Frete Fixo (R$)</label>
                    <input type="number" value={fees.shipping} onChange={e=>setFees({...fees, shipping: Number(e.target.value)})} className="w-full bg-white/5 p-5 rounded-2xl font-black outline-none border border-white/10 text-xl focus:border-blue-500 transition-all text-white" />
                  </div>
                </div>
              </div>

              <div className="bg-red-500/5 border border-red-500/10 p-10 rounded-[3rem] space-y-6 shadow-xl">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-black uppercase text-red-500 tracking-[0.4em] flex items-center gap-3">
                    <Shield size={16}/> Blacklist Ativa: {bannedIps.length} nodes
                  </h3>
                </div>
                <div className="flex flex-wrap gap-4 max-h-[200px] overflow-y-auto custom-scrollbar pr-2 dark-scrollbar">
                  {bannedIps.length === 0 && <p className="text-[10px] font-black uppercase text-gray-700 tracking-widest py-6">Nenhum IP banido no momento</p>}
                  {bannedIps.map(ip => (
                    <div key={ip} className="bg-black border border-white/10 px-6 py-3 rounded-2xl flex items-center gap-6 group hover:border-red-500/30 transition-all">
                      <span className="font-mono text-[10px] text-white/90">{ip}</span>
                      <button onClick={() => { toggleBanIp(ip); notify(`IP ${ip} desbloqueado.`); }} className="text-red-500 text-[8px] font-black uppercase hover:underline opacity-60 group-hover:opacity-100">Revogar</button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4 pt-6 border-t border-red-500/10">
                   <input 
                    placeholder="Bloquear novo IP/Endereço..." 
                    value={whitelistIp}
                    onChange={e => setWhitelistIp(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && whitelistIp && (toggleBanIp(whitelistIp), setWhitelistIp(''), notify(`IP ${whitelistIp} banido.`, "error"))}
                    className="flex-1 bg-white/5 border border-white/10 p-4 rounded-2xl font-mono text-sm outline-none focus:border-red-500 transition-all text-white" 
                   />
                   <button onClick={() => { if(whitelistIp) { toggleBanIp(whitelistIp); setWhitelistIp(''); notify(`IP ${whitelistIp} banido.`, "error"); } }} className="bg-red-600 px-8 py-4 rounded-2xl font-black text-[10px] uppercase hover:scale-105 active:scale-95 transition-all shadow-lg shadow-red-900/20">Banir IP</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

// --- STOREFRONT ---

const CartDrawer = ({ isOpen, onClose }: any) => {
  const { cart, removeFromCart, updateCartQuantity, applyCoupon, appliedCoupon } = useStore();
  const [couponInput, setCouponInput] = useState("");
  
  const subtotal = cart.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);
  const discountAmount = appliedCoupon ? (subtotal * (appliedCoupon.discount / 100)) : 0;
  const total = subtotal - discountAmount;
  
  const progress = Math.min((subtotal / 399) * 100, 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[2000]" />
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="fixed right-0 top-0 h-full w-full max-w-md bg-white text-black z-[2001] flex flex-col shadow-2xl">
            <div className="p-8 border-b flex justify-between items-center bg-gray-50">
              <h2 className="text-2xl font-black italic tracking-tighter uppercase">Sua Sacola.</h2>
              <button onClick={onClose} className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"><X size={18}/></button>
            </div>
            
            <div className="p-8 bg-gray-50 border-b border-gray-100">
              <div className="flex justify-between text-[10px] font-black uppercase mb-3 tracking-widest">
                <span>{subtotal >= 399 ? "FRETE GRÁTIS LIBERADO" : `FALTAM R$ ${(399 - subtotal).toFixed(2)} PARA FRETE GRÁTIS`}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden shadow-inner">
                <motion.div animate={{ width: `${progress}%` }} className="h-full bg-black shadow-[0_0_10px_rgba(0,0,0,0.5)]" />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="text-center py-20 opacity-30 uppercase font-black text-[10px] tracking-[0.5em] h-full flex items-center justify-center">Bag is empty</div>
              ) : cart.map((item: any) => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6 group relative">
                  <img src={item.image} className="w-24 h-28 object-cover rounded-2xl shadow-sm border border-gray-100" />
                  <div className="flex-1">
                    <div className="flex justify-between font-black uppercase text-[12px] tracking-tighter italic">
                      <h3>{item.name}</h3>
                      <span>R$ {item.price.toFixed(2)}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Grade: {item.selectedSize}</p>
                    <div className="flex items-center gap-6 mt-6">
                      <div className="flex items-center border border-gray-100 rounded-xl overflow-hidden bg-gray-50">
                        <button onClick={() => updateCartQuantity(item.id, item.quantity - 1, item.selectedSize)} className="px-4 py-2 hover:bg-gray-100 transition-colors">-</button>
                        <span className="px-4 py-2 text-xs font-black border-x border-gray-100">{item.quantity}</span>
                        <button onClick={() => updateCartQuantity(item.id, item.quantity + 1, item.selectedSize)} className="px-4 py-2 hover:bg-gray-100 transition-colors">+</button>
                      </div>
                      <button onClick={() => removeFromCart(item.id, item.selectedSize)} className="text-[10px] font-black text-red-500 uppercase hover:underline">Remover</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 border-t bg-white space-y-4">
              <div className="flex gap-4">
                <input 
                  value={couponInput}
                  onChange={e => setCouponInput(e.target.value.toUpperCase())}
                  onKeyDown={e => e.key === 'Enter' && (applyCoupon(couponInput), setCouponInput(""))}
                  placeholder="TEM UM CUPOM?" 
                  className="flex-1 bg-gray-50 border border-gray-100 p-4 rounded-2xl text-[10px] font-black uppercase outline-none focus:border-black transition-all" 
                />
                <button 
                  onClick={() => { applyCoupon(couponInput); setCouponInput(""); }}
                  className="bg-black text-white px-8 py-4 rounded-2xl font-black text-[9px] uppercase hover:scale-105 active:scale-95 transition-all"
                >
                  Aplicar
                </button>
              </div>
              
              <div className="space-y-2 pt-4">
                <div className="flex justify-between text-[10px] font-bold uppercase text-gray-400">
                  <span>Subtotal</span>
                  <span>R$ {subtotal.toFixed(2)}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-[10px] font-bold uppercase text-green-600">
                    <span>Desconto ({appliedCoupon.code})</span>
                    <span>- R$ {discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between font-black uppercase text-sm tracking-widest pt-2 border-t">
                  <span className="text-gray-400">Total</span>
                  <span className="text-3xl font-black italic tracking-tighter">R$ {total.toFixed(2)}</span>
                </div>
              </div>
              <button className="w-full bg-black text-white py-6 rounded-3xl font-black text-[11px] uppercase tracking-[0.3em] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all mt-4">Finalizar Drop</button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export const Storefront = () => {
  const { products, cart, addToCart, currentUserIp, bannedIps } = useStore();
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLookbookOpen, setIsLookbookOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [adminAuth, setAdminAuth] = useState({ cpf: '', pass: '', token: '' });
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [cinemaImg, setCinemaImg] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key.toLowerCase() === 'b') { e.preventDefault(); setShowLogin(true); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (bannedIps.includes(currentUserIp)) return <BlockedScreen ip={currentUserIp} />;
  if (isAdminMode) return <AdminMasterPanel onClose={() => setIsAdminMode(false)} />;

  const handleAdminLogin = () => {
    if (adminAuth.cpf === '13186041929' && adminAuth.pass === 'Eduardo352133' && adminAuth.token === '352133') {
      setIsAdminMode(true);
      setShowLogin(false);
    } else {
      alert('ACESSO NEGADO: Protocolo de segurança ativado.');
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-black selection:bg-black selection:text-white">
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b px-6 md:px-10 h-20 flex items-center justify-between">
        <h1 className="font-black text-4xl italic tracking-tighter cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>DACRUZ.</h1>
        <div className="flex items-center gap-10">
          <nav className="hidden md:flex gap-10 text-[10px] font-black uppercase tracking-[0.2em]">
            <a href="#" className="hover:line-through transition-all">Drops</a>
            <button onClick={() => setIsLookbookOpen(true)} className="flex items-center gap-2 text-blue-600 hover:line-through transition-all"><Sparkles size={12}/> Lookbook AI</button>
            <a href="#" className="hover:line-through transition-all">Club</a>
          </nav>
          <div className="flex items-center gap-6">
            <button onClick={() => setIsCartOpen(true)} className="flex items-center gap-3 group relative">
              <ShoppingBag size={18} className="group-hover:scale-110 transition-transform"/>
              <span className="bg-black text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black shadow-xl absolute -top-1 -right-1">{cart.length}</span>
            </button>
          </div>
        </div>
      </header>

      <section className="h-[95vh] bg-black flex items-center justify-center relative overflow-hidden">
        <motion.div initial={{ scale: 1.2, opacity: 0 }} animate={{ scale: 1, opacity: 0.6 }} transition={{ duration: 2 }} className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070')] bg-cover bg-center grayscale" />
        <div className="relative z-10 text-center text-white px-6">
          <motion.h2 initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-[18vw] md:text-[14vw] font-black italic leading-none tracking-tighter uppercase outline-text">Essence.</motion.h2>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-8 flex flex-col md:flex-row gap-6 justify-center">
             <button onClick={() => document.getElementById('catalog')?.scrollIntoView({behavior:'smooth'})} className="px-16 py-6 bg-white text-black font-black text-[10px] uppercase tracking-[0.4em] rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all">Enter Catalog</button>
             <button onClick={() => setIsLookbookOpen(true)} className="px-16 py-6 bg-blue-600 text-white font-black text-[10px] uppercase tracking-[0.4em] rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center gap-3"><Sparkles size={14}/> Style Engine</button>
          </motion.div>
        </div>
      </section>

      <main id="catalog" className="max-w-[1440px] mx-auto px-6 md:px-10 py-40 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-24">
        {products.map((p: any) => (
          <div key={p.id} className="group relative">
            <div onClick={() => setCinemaImg(p.image)} className="aspect-[3/4] bg-gray-100 rounded-[2.5rem] overflow-hidden relative shadow-sm hover:shadow-2xl transition-all duration-700 cursor-zoom-in border border-gray-100">
              <img src={p.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" alt={p.name} />
              
              <div className="absolute top-6 left-6 flex items-center gap-2">
                {p.stock <= 3 && <span className="bg-red-600 text-white text-[7px] font-black uppercase px-3 py-1 rounded-full animate-pulse shadow-lg">Last Units</span>}
                {p.views > 400 && <span className="bg-blue-600 text-white text-[7px] font-black uppercase px-3 py-1 rounded-full shadow-lg flex items-center gap-1"><Flame size={10}/> Trending</span>}
              </div>

              <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all space-y-4 z-20">
                <div className="flex justify-center gap-2">
                  {['P', 'M', 'G', 'GG'].map(size => (
                    <button 
                      key={size} 
                      onClick={(e) => { e.stopPropagation(); setSelectedSizes({...selectedSizes, [p.id]: size}); }} 
                      className={`w-10 h-10 rounded-2xl text-[9px] font-black border transition-all shadow-xl ${selectedSizes[p.id] === size ? 'bg-black text-white border-black scale-110' : 'bg-white/90 text-black border-white hover:bg-black hover:text-white'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <button onClick={(e) => {
                  e.stopPropagation();
                  if (!selectedSizes[p.id]) return alert("Selecione um tamanho.");
                  addToCart(p, selectedSizes[p.id]);
                }} className="w-full bg-white text-black py-5 rounded-3xl text-[9px] font-black uppercase tracking-[0.3em] shadow-2xl hover:bg-black hover:text-white transition-all">Add to Bag +</button>
              </div>
            </div>
            <div className="mt-8 flex justify-between items-start text-black">
              <div>
                <h3 className="text-[12px] font-black uppercase italic tracking-tighter group-hover:underline decoration-2">{p.name}</h3>
                <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest mt-1">Premium Heavy Cotton — Technical Finish</p>
              </div>
              <span className="text-[12px] font-black italic tracking-tighter">R$ {p.price.toFixed(2)}</span>
            </div>
          </div>
        ))}
        {products.length === 0 && (
          <div className="col-span-full py-40 text-center opacity-20 uppercase font-black tracking-widest text-sm">Engine Standby — Next Drop Soon</div>
        )}
      </main>

      <footer className="py-32 border-t border-gray-100 bg-white px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
          <h2 className="text-5xl font-black italic tracking-tighter uppercase">DACRUZ.</h2>
          <div className="text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] text-center max-w-sm leading-relaxed">Built for the urban warfare. High quality terminal experience. Engineered in SP/BR.</div>
          <div className="flex gap-10 text-[9px] font-black uppercase tracking-widest text-gray-400">
             <a href="#" className="hover:text-black transition-colors">Instagram</a>
             <a href="#" className="hover:text-black transition-colors">Terms</a>
             <a href="#" className="hover:text-black transition-colors">Policy</a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {cinemaImg && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCinemaImg(null)} className="fixed inset-0 z-[6000] bg-black flex items-center justify-center p-4 md:p-20 cursor-zoom-out">
            <motion.img initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ type:'spring', damping:20 }} src={cinemaImg} className="max-w-full max-h-full object-contain shadow-[0_0_100px_rgba(255,255,255,0.1)] rounded-lg" />
            <div className="absolute top-10 left-10 text-white font-black italic text-3xl tracking-tighter">DACRUZ.</div>
            <button className="absolute top-10 right-10 text-white text-[10px] font-black uppercase tracking-[0.3em] border border-white/20 px-8 py-3 rounded-full hover:bg-white hover:text-black transition-all">Close focus</button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showLogin && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[4000] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} className="bg-white w-full max-w-md p-14 rounded-[4rem] text-center shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-purple-600" />
              <div className="w-20 h-20 bg-black text-white rounded-3xl flex items-center justify-center mx-auto mb-10 text-3xl shadow-xl shadow-black/20">D</div>
              <h2 className="text-3xl font-black italic uppercase mb-10 tracking-tighter leading-none">Admin Terminal</h2>
              <div className="space-y-5">
                <div className="space-y-1 text-left"><label className="text-[8px] font-black text-gray-400 uppercase ml-4">CPF Gestor</label><input placeholder="000.000.000-00" className="w-full p-5 bg-gray-50 rounded-3xl text-xs font-bold outline-none border-2 border-transparent focus:border-black transition-all" onChange={e=>setAdminAuth({...adminAuth, cpf: e.target.value})} /></div>
                <div className="space-y-1 text-left"><label className="text-[8px] font-black text-gray-400 uppercase ml-4">Senha Operacional</label><input type="password" placeholder="••••••••" className="w-full p-5 bg-gray-50 rounded-3xl text-xs font-bold outline-none border-2 border-transparent focus:border-black transition-all" onChange={e=>setAdminAuth({...adminAuth, pass: e.target.value})} /></div>
                <div className="space-y-1 text-left"><label className="text-[8px] font-black text-gray-400 uppercase ml-4">Security Token</label><input placeholder="352***" className="w-full p-5 bg-gray-50 rounded-3xl text-xs font-bold outline-none border-2 border-transparent focus:border-black transition-all" onChange={e=>setAdminAuth({...adminAuth, token: e.target.value})} /></div>
                <button onClick={handleAdminLogin} className="w-full bg-black text-white py-6 rounded-[2rem] font-black text-[10px] uppercase tracking-[0.4em] mt-6 shadow-2xl hover:scale-105 active:scale-95 transition-all">Authorize Access</button>
                <button onClick={()=>setShowLogin(false)} className="text-[9px] font-black uppercase text-gray-300 hover:text-red-500 mt-10 transition-colors">Abort Access</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <LookbookModal isOpen={isLookbookOpen} onClose={() => setIsLookbookOpen(false)} />
      <SalesTicker />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <Storefront />
    </StoreProvider>
  );
}