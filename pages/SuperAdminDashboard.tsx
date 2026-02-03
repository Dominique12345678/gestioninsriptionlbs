
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings, 
  Users, 
  ShieldAlert, 
  Plus, 
  Trash2, 
  Save, 
  Calendar,
  Layers,
  LogOut
} from 'lucide-react';

interface SuperAdminDashboardProps {
  onLogout: () => void;
}

const SuperAdminDashboard: React.FC<SuperAdminDashboardProps> = ({ onLogout }) => {
  const [admins, setAdmins] = useState([
    { id: 1, name: 'Admin Principal', email: 'admin@lbs.tg', access: 'Total' },
    { id: 2, name: 'Gestionnaire Notes', email: 'notes@lbs.tg', access: 'Résultats' }
  ]);

  const [majors, setMajors] = useState(['Management', 'Systèmes d\'Information']);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      <header className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-500 flex items-center justify-center shadow-lg shadow-amber-900/40">
            <ShieldAlert className="text-white w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-futuristic uppercase tracking-tighter">SUPER-ADMIN CONSOLE</h1>
            <p className="text-slate-400 font-light">Contrôle système & Configuration globale</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="bg-slate-900 border border-white/10 px-6 py-3 rounded-xl hover:bg-slate-800 transition-all font-futuristic text-xs"
        >
          QUITTER LA CONSOLE
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* User Access Management */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass p-8 rounded-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 opacity-5">
             <Users className="w-40 h-40" />
           </div>
           
           <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-futuristic flex items-center gap-3">
                <Users className="text-amber-500" /> GESTION DES ADMINS
              </h2>
              <button className="bg-blue-600 hover:bg-blue-500 text-white p-2 rounded-lg transition-all">
                <Plus className="w-5 h-5" />
              </button>
           </div>

           <div className="space-y-4">
              {admins.map(admin => (
                <div key={admin.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs uppercase">
                        {admin.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-sm">{admin.name}</div>
                        <div className="text-[10px] text-slate-500">{admin.email}</div>
                      </div>
                   </div>
                   <div className="flex items-center gap-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest bg-blue-600/20 text-blue-400 px-2 py-1 rounded">
                        {admin.access}
                      </span>
                      <button className="text-slate-500 hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                   </div>
                </div>
              ))}
           </div>
        </motion.div>

        {/* Global Config Management */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass p-8 rounded-2xl">
           <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-futuristic flex items-center gap-3">
                <Settings className="text-blue-500" /> CONFIGURATION CONCOURS
              </h2>
              <button className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-xs font-bold transition-all">
                <Save className="w-4 h-4" /> ENREGISTRER
              </button>
           </div>

           <div className="space-y-6">
              <div className="space-y-2">
                 <label className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase">
                    <Calendar className="w-3 h-3" /> Date de l'examen
                 </label>
                 <input type="date" defaultValue="2026-05-15" className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-4 text-sm focus:border-blue-500 outline-none" />
              </div>

              <div className="space-y-2">
                 <label className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase">
                    <Layers className="w-3 h-3" /> Filières Autorisées
                 </label>
                 <div className="flex flex-wrap gap-2">
                    {majors.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 bg-blue-600/10 border border-blue-600/20 px-3 py-2 rounded-lg">
                        <span className="text-xs font-bold">{f}</span>
                        <Trash2 className="w-3 h-3 text-red-500 cursor-pointer" />
                      </div>
                    ))}
                    <button className="border border-dashed border-white/20 px-3 py-2 rounded-lg text-xs hover:border-blue-500 transition-colors">
                      + Ajouter
                    </button>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Capacité Max</label>
                    <input type="number" defaultValue="1500" className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-4 text-sm outline-none" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Seuil Admission</label>
                    <input type="number" defaultValue="12" step="0.5" className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-4 text-sm outline-none" />
                 </div>
              </div>

              <div className="p-4 bg-red-600/10 border border-red-600/20 rounded-xl">
                 <h4 className="text-red-500 font-bold text-xs uppercase mb-1">Zone de Danger</h4>
                 <p className="text-[10px] text-red-400 mb-3 opacity-80">La fermeture des inscriptions désactive immédiatement le portail candidat.</p>
                 <button className="w-full bg-red-600 py-3 rounded-lg font-futuristic text-xs hover:bg-red-500 transition-all">
                   FERMER LES INSCRIPTIONS 2026
                 </button>
              </div>
           </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
