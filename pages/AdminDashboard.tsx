
import React, { useState } from 'react';
import { Candidate } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, BarChart3, FileSpreadsheet, Search, Filter, Send,
  Download, MoreVertical, LogOut, Edit3, Rocket, X, Phone,
  MessageCircle, Mail, BookOpen, CheckCircle2, Save, Loader2
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

interface AdminDashboardProps {
  candidates: Candidate[];
  setCandidates: React.Dispatch<React.SetStateAction<Candidate[]>>;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ candidates, setCandidates, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'list' | 'stats' | 'results'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [editingNotes, setEditingNotes] = useState<{ [id: string]: { maths: number, french: number, logic: number } }>({});

  const stats = [
    { name: 'Systèmes d\'Info', value: candidates.filter(c => c.major === "Systèmes d'Information").length + 42 },
    { name: 'Management', value: candidates.filter(c => c.major === "Management").length + 28 },
  ];

  const handleNoteChange = (id: string, field: string, value: string) => {
    const val = parseFloat(value) || 0;
    setEditingNotes(prev => ({
      ...prev,
      [id]: { ...prev[id], [field]: val }
    }));
  };

  const handlePublishResults = () => {
    setIsPublishing(true);
    setTimeout(() => {
      setCandidates(prev => prev.map(c => {
        const notes = editingNotes[c.id];
        if (notes) {
          const avg = (notes.maths + notes.french + notes.logic) / 3;
          return {
            ...c,
            status: avg >= 12 ? 'admitted' : 'rejected',
            results: { ...notes, average: avg }
          };
        }
        return c;
      }));
      setIsPublishing(false);
      setActiveTab('stats');
    }, 3000);
  };

  const filteredCandidates = candidates.filter(c => 
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.registrationNumber.includes(searchTerm)
  );

  const COLORS = ['#3b82f6', '#ef4444'];

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="glass border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="text-blue-500 font-futuristic text-xl tracking-tighter">LBS ADMIN <span className="text-white">OS</span></div>
             <div className="h-6 w-px bg-white/10 hidden md:block"></div>
             <div className="hidden md:flex gap-1">
                {['list', 'stats', 'results'].map((tab) => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${
                      activeTab === tab ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab === 'list' ? 'Liste' : tab === 'stats' ? 'Statistiques' : 'Résultats'}
                  </button>
                ))}
             </div>
          </div>
          <button onClick={onLogout} className="p-2 hover:text-red-400 transition-colors"><LogOut className="w-5 h-5" /></button>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
        {activeTab === 'list' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <h2 className="text-2xl font-futuristic uppercase">Pilotage Candidatures</h2>
              <div className="relative md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input type="text" placeholder="Chercher..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full bg-slate-900/50 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm outline-none focus:border-blue-500" />
              </div>
            </div>

            <div className="glass rounded-2xl overflow-hidden">
               <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-white/5 border-b border-white/5 font-bold uppercase text-[10px] tracking-widest text-slate-500">
                      <th className="p-4">Candidat</th>
                      <th className="p-4">Registration</th>
                      <th className="p-4">Filière</th>
                      <th className="p-4">Dossier</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredCandidates.map((c) => (
                      <tr key={c.id} className="hover:bg-white/[0.02] cursor-pointer" onClick={() => setSelectedCandidate(c)}>
                        <td className="p-4 font-bold">{c.firstName} {c.lastName}</td>
                        <td className="p-4 font-mono text-blue-400">{c.registrationNumber}</td>
                        <td className="p-4">{c.major}</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-full text-[9px] font-bold uppercase ${c.isConfirmed ? 'bg-green-600/20 text-green-500' : 'bg-amber-600/20 text-amber-500'}`}>
                            {c.isConfirmed ? 'Confirmé' : 'En attente'}
                          </span>
                        </td>
                        <td className="p-4 text-right"><button className="text-blue-500 hover:underline">Voir</button></td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>
          </motion.div>
        )}

        {activeTab === 'results' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
             <div className="flex items-center justify-between">
                <h2 className="text-2xl font-futuristic uppercase">Saisie des Notes</h2>
                <button 
                  onClick={handlePublishResults} 
                  disabled={isPublishing}
                  className="bg-red-600 hover:bg-red-500 text-white px-8 py-3 rounded-xl font-futuristic text-xs flex items-center gap-3 shadow-lg shadow-red-900/20 disabled:opacity-50"
                >
                  {isPublishing ? <Loader2 className="animate-spin w-4 h-4" /> : <Rocket className="w-4 h-4" />}
                  PUBLIER LES RÉSULTATS
                </button>
             </div>

             <div className="glass p-8 rounded-2xl">
                <div className="space-y-4">
                  {candidates.filter(c => c.isConfirmed).map(c => (
                    <div key={c.id} className="flex flex-wrap items-center gap-6 p-6 border border-white/5 bg-white/5 rounded-2xl hover:border-blue-500/30 transition-all">
                       <div className="flex-1 min-w-[200px]">
                          <div className="font-bold">{c.firstName} {c.lastName}</div>
                          <div className="text-[10px] text-slate-500 font-mono tracking-widest">{c.registrationNumber}</div>
                       </div>
                       <div className="grid grid-cols-3 gap-6 flex-1 min-w-[300px]">
                          {['maths', 'french', 'logic'].map(field => (
                             <div key={field} className="space-y-2">
                                <label className="text-[9px] uppercase font-bold text-slate-500">{field === 'maths' ? 'Maths' : field === 'french' ? 'Français' : 'Logique'}</label>
                                <input 
                                   type="number" 
                                   max="20" min="0"
                                   placeholder="00"
                                   onChange={(e) => handleNoteChange(c.id, field, e.target.value)}
                                   className="w-full bg-slate-900 border border-white/10 rounded-xl p-3 text-center font-mono text-blue-400 focus:border-blue-500 outline-none"
                                />
                             </div>
                          ))}
                       </div>
                    </div>
                  ))}
                </div>
             </div>
          </motion.div>
        )}

        {activeTab === 'stats' && (
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <h2 className="text-2xl font-futuristic uppercase">Tableau de bord Concours</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="glass p-8 rounded-2xl h-80">
                    <h3 className="text-xs font-bold uppercase text-slate-500 mb-6">Répartition par Filière</h3>
                    <ResponsiveContainer width="100%" height="100%">
                       <BarChart data={stats}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                          <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
                          <YAxis stroke="#64748b" fontSize={10} />
                          <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none' }} />
                          <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                       </BarChart>
                    </ResponsiveContainer>
                 </div>
                 <div className="glass p-8 rounded-2xl flex flex-col items-center justify-center">
                    <PieChart width={250} height={250}>
                       <Pie data={[
                          { name: 'Admis', value: candidates.filter(c => c.status === 'admitted').length },
                          { name: 'Refusés', value: candidates.filter(c => c.status === 'rejected').length },
                          { name: 'En attente', value: candidates.filter(c => c.status === 'validated').length }
                       ]} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                          <Cell fill="#10b981" />
                          <Cell fill="#ef4444" />
                          <Cell fill="#3b82f6" />
                       </Pie>
                       <Tooltip />
                    </PieChart>
                    <div className="flex gap-4 text-[10px] font-bold uppercase mt-4">
                       <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500"></div> Admis</div>
                       <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500"></div> Refusés</div>
                       <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-500"></div> En attente</div>
                    </div>
                 </div>
              </div>
           </motion.div>
        )}

        <AnimatePresence>
          {selectedCandidate && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md" onClick={() => setSelectedCandidate(null)}>
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="glass w-full max-w-2xl rounded-3xl overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="p-6 bg-blue-600/10 border-b border-white/5 flex items-center justify-between">
                  <h3 className="text-xl font-futuristic">{selectedCandidate.firstName} {selectedCandidate.lastName}</h3>
                  <button onClick={() => setSelectedCandidate(null)}><X className="w-6 h-6" /></button>
                </div>
                <div className="p-8 grid grid-cols-2 gap-8">
                   <div>
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase mb-4">Contact</h4>
                      <p className="flex items-center gap-2 text-sm mb-2"><Phone className="w-4 h-4 text-blue-400" /> {selectedCandidate.phone}</p>
                      <p className="flex items-center gap-2 text-sm mb-2"><MessageCircle className="w-4 h-4 text-green-500" /> {selectedCandidate.whatsApp}</p>
                   </div>
                   <div>
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase mb-4">Statut</h4>
                      <div className="space-y-2">
                        {Object.entries(selectedCandidate.documents).map(([k, v]) => (
                          <div key={k} className="flex items-center justify-between text-xs">
                             <span className="uppercase">{k}</span>
                             {v ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <X className="w-4 h-4 text-red-500" />}
                          </div>
                        ))}
                      </div>
                   </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default AdminDashboard;
