
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Candidate } from '../types';
import { 
  ClipboardCheck, Upload, Bell, MapPin, LogOut, CheckCircle2, 
  FileText, User, Phone, Rocket, Loader2, FileCheck, ShieldCheck,
  AlertCircle, Trophy, XCircle, Download
} from 'lucide-react';

interface CandidateDashboardProps {
  candidate: Candidate;
  onUpdate: (c: Candidate) => void;
  onLogout: () => void;
}

const CandidateDashboard: React.FC<CandidateDashboardProps> = ({ candidate, onUpdate, onLogout }) => {
  const [uploads, setUploads] = useState<{ [key: string]: { name: string, status: 'uploading' | 'done' } }>({
     bac: { name: 'bac_scan.pdf', status: 'done' },
     cv: { name: 'cv_koffi.pdf', status: 'done' },
     photo: { name: 'photo_id.jpg', status: 'done' }
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeUploadDoc, setActiveUploadDoc] = useState<string | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);

  const handleConfirmDossier = () => {
    setIsConfirming(true);
    setTimeout(() => {
      onUpdate({ ...candidate, isConfirmed: true, status: 'validated' });
      setIsConfirming(false);
    }, 2000);
  };

  const triggerUpload = (docKey: string) => {
    if (candidate.isConfirmed) return;
    setActiveUploadDoc(docKey);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && activeUploadDoc) {
      const docKey = activeUploadDoc;
      setUploads(prev => ({ ...prev, [docKey]: { name: file.name, status: 'uploading' } }));
      setTimeout(() => {
        setUploads(prev => ({ ...prev, [docKey]: { name: file.name, status: 'done' } }));
      }, 1500);
    }
  };

  const documents = [
    { key: 'bac', title: 'Diplôme BAC', desc: 'Scan original (PDF/JPG)' },
    { key: 'cv', title: 'Votre CV', desc: 'Format PDF uniquement' },
    { key: 'photo', title: 'Photo 3x4', desc: 'Fond blanc requis' }
  ];

  const hasResults = candidate.status === 'admitted' || candidate.status === 'rejected';

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />

      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center border-2 border-white/20">
            <User className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-futuristic">BIENVENUE, {candidate.firstName.toUpperCase()}</h1>
            <p className="text-blue-400 text-xs font-mono">{candidate.registrationNumber}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={onLogout} className="flex items-center gap-2 bg-red-600/10 border border-red-600/20 text-red-500 px-4 py-2 rounded-lg hover:bg-red-600/20 transition-all text-sm font-bold uppercase">
            <LogOut className="w-4 h-4" /> Déconnexion
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="glass p-6 rounded-2xl">
            <h2 className="text-lg font-futuristic mb-6 flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-blue-400" /> PROGRESSION
            </h2>
            <div className="space-y-4">
              {[
                { id: 1, title: 'Inscription', done: true },
                { id: 2, title: 'Upload Documents', done: Object.keys(uploads).length === 3 },
                { id: 3, title: 'Confirmation Dossier', done: candidate.isConfirmed },
                { id: 4, title: 'Résultats Concours', done: hasResults }
              ].map((s) => (
                <div key={s.id} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                    s.done ? 'bg-green-600 border-green-600' : 'border-slate-800 text-slate-600'
                  }`}>
                    {s.done ? <CheckCircle2 className="w-5 h-5 text-white" /> : s.id}
                  </div>
                  <span className={`text-sm ${s.done ? 'text-white' : 'text-slate-600'}`}>{s.title}</span>
                </div>
              ))}
            </div>
          </div>

          {candidate.isConfirmed && !hasResults && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-blue-600 p-6 rounded-2xl shadow-xl shadow-blue-900/40 border border-blue-400/30">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="text-white w-6 h-6" />
                <h3 className="text-white font-futuristic text-sm">DOSSIER VALIDÉ</h3>
              </div>
              <p className="text-blue-100 text-xs leading-relaxed">
                Votre dossier est entre les mains de l'administration. Vous recevrez une notification par SMS dès que les résultats seront publiés.
              </p>
            </motion.div>
          )}

          {hasResults && (
             <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={`p-6 rounded-2xl border ${candidate.status === 'admitted' ? 'bg-green-600/20 border-green-600/40' : 'bg-red-600/20 border-red-600/40'}`}>
                <div className="flex items-center gap-3 mb-4">
                   {candidate.status === 'admitted' ? <Trophy className="text-green-500 w-6 h-6" /> : <XCircle className="text-red-500 w-6 h-6" />}
                   <h3 className={`font-futuristic text-sm ${candidate.status === 'admitted' ? 'text-green-500' : 'text-red-500'}`}>
                      {candidate.status === 'admitted' ? 'FÉLICITATIONS !' : 'DOMMAGE...'}
                   </h3>
                </div>
                <p className="text-sm font-bold text-white mb-2">
                   {candidate.status === 'admitted' ? 'Vous êtes admis à LBS.' : 'Vous n\'avez pas atteint le seuil d\'admission.'}
                </p>
                <div className="text-xs text-slate-400">
                   Moyenne Générale : <span className="text-white font-mono">{candidate.results?.average.toFixed(2)}/20</span>
                </div>
             </motion.div>
          )}
        </div>

        <div className="lg:col-span-2 space-y-8">
          {/* Section Upload & Confirmation */}
          {!candidate.isConfirmed && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-8 rounded-2xl">
                <h2 className="text-2xl font-futuristic mb-6">COMPLÉTER MON DOSSIER</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                   {documents.map((doc) => (
                      <div key={doc.key} onClick={() => triggerUpload(doc.key)} className="p-6 border border-white/5 bg-white/5 rounded-xl hover:bg-white/10 transition-all cursor-pointer">
                         <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center mb-4">
                            {uploads[doc.key]?.status === 'done' ? <FileCheck className="text-green-500" /> : <Upload className="text-blue-400" />}
                         </div>
                         <h4 className="font-bold text-sm mb-1">{doc.title}</h4>
                         <p className="text-[10px] text-slate-500 uppercase">{uploads[doc.key]?.status === 'done' ? 'Fichier prêt' : doc.desc}</p>
                      </div>
                   ))}
                </div>

                {Object.keys(uploads).length === 3 && (
                   <div className="p-6 bg-amber-600/10 border border-amber-600/30 rounded-xl flex flex-col md:flex-row items-center gap-6">
                      <AlertCircle className="text-amber-500 w-12 h-12 shrink-0" />
                      <div className="flex-1">
                         <h4 className="font-bold text-amber-500 text-sm uppercase">Confirmation Requise</h4>
                         <p className="text-xs text-slate-400">En confirmant, vous certifiez l'exactitude des pièces fournies. Toute modification ultérieure sera impossible.</p>
                      </div>
                      <button 
                         onClick={handleConfirmDossier}
                         disabled={isConfirming}
                         className="bg-amber-600 hover:bg-amber-500 text-white px-8 py-3 rounded-xl font-futuristic text-xs flex items-center gap-3 transition-all disabled:opacity-50"
                      >
                         {isConfirming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Rocket className="w-4 h-4" />}
                         CONFIRMER LE DOSSIER
                      </button>
                   </div>
                )}
             </motion.div>
          )}

          {/* Affichage des notes détaillées si disponibles */}
          {hasResults && (
             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-8 rounded-2xl border-l-4 border-blue-600">
                <h2 className="text-2xl font-futuristic mb-8">RELEVÉ DE NOTES</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   {[
                      { label: 'Mathématiques', score: candidate.results?.maths },
                      { label: 'Français', score: candidate.results?.french },
                      { label: 'Test de Logique', score: candidate.results?.logic }
                   ].map((item, i) => (
                      <div key={i} className="glass p-6 rounded-xl relative overflow-hidden">
                         <div className="text-xs uppercase font-bold text-slate-500 mb-2">{item.label}</div>
                         <div className="text-3xl font-futuristic text-blue-400">{item.score}/20</div>
                         <motion.div 
                           initial={{ width: 0 }} 
                           animate={{ width: `${(item.score! / 20) * 100}%` }} 
                           className="absolute bottom-0 left-0 h-1 bg-blue-600"
                         />
                      </div>
                   ))}
                </div>
                <div className="mt-8 flex justify-center">
                   <button className="flex items-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-xl font-futuristic text-sm hover:bg-blue-500 hover:text-white transition-all">
                      {/* Fixed: Included Download icon from lucide-react */}
                      <Download className="w-5 h-5" /> TÉLÉCHARGER MA CONVOCATION FINALE
                   </button>
                </div>
             </motion.div>
          )}

          {/* Informations Centre d'examen */}
          {!hasResults && candidate.isConfirmed && (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass p-8 rounded-2xl flex items-center gap-6 border border-white/5">
                   <div className="w-16 h-16 rounded-2xl bg-red-600/20 flex items-center justify-center">
                      <MapPin className="text-red-500 w-8 h-8" />
                   </div>
                   <div>
                      <h4 className="text-xs uppercase text-slate-500 font-bold">Lieu du Concours</h4>
                      <p className="text-xl font-futuristic">CAMPUS LBS - LOMÉ</p>
                      <p className="text-xs text-blue-400">Salle d'Examen : B-204</p>
                   </div>
                </div>
                <div className="glass p-8 rounded-2xl flex items-center gap-6 border border-white/5">
                   <div className="w-16 h-16 rounded-2xl bg-blue-600/20 flex items-center justify-center">
                      <FileText className="text-blue-500 w-8 h-8" />
                   </div>
                   <div>
                      <h4 className="text-xs uppercase text-slate-500 font-bold">Heure d'Appel</h4>
                      <p className="text-xl font-futuristic">07:30 GMT</p>
                      <p className="text-xs text-blue-400">Date : 15 Mai 2026</p>
                   </div>
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;
