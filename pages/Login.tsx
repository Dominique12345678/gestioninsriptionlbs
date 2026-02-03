
import React, { useState } from 'react';
import { UserRole } from '../types';
import { motion } from 'framer-motion';
import { GraduationCap, ShieldCheck, UserCog, Rocket } from 'lucide-react';

interface LoginProps {
  onLogin: (role: UserRole, data?: any) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.CANDIDATE);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(selectedRole, { email, id: 'mock-user-id' });
  };

  const roles = [
    { id: UserRole.CANDIDATE, label: 'Candidat', icon: GraduationCap, color: 'text-blue-400' },
    { id: UserRole.ADMIN, label: 'Admin', icon: ShieldCheck, color: 'text-red-400' },
    { id: UserRole.SUPER_ADMIN, label: 'Super-Admin', icon: UserCog, color: 'text-amber-400' }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="mb-8 text-center"
      >
        <div className="bg-white p-4 rounded-2xl mb-6 shadow-[0_0_30px_rgba(59,130,246,0.3)] inline-block">
          <img 
            src="https://tse3.mm.bing.net/th/id/OIP.itl9pQzSTXDAXMrL66F_zAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" 
            alt="LBS Logo" 
            className="h-16 mx-auto object-contain"
          />
        </div>
        <h1 className="text-4xl font-futuristic text-white mb-2">LBS CONCOURS 2026</h1>
        <p className="text-slate-400 font-light tracking-widest uppercase text-sm">Automated Selection System</p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-md glass p-8 rounded-2xl relative overflow-hidden group"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-white to-red-600"></div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-between gap-2">
            {roles.map((role) => (
              <button
                key={role.id}
                type="button"
                onClick={() => setSelectedRole(role.id)}
                className={`flex-1 flex flex-col items-center p-3 rounded-xl transition-all border ${
                  selectedRole === role.id 
                    ? 'border-blue-500/50 bg-blue-500/10' 
                    : 'border-white/5 hover:border-white/20'
                }`}
              >
                <role.icon className={`w-6 h-6 mb-1 ${selectedRole === role.id ? role.color : 'text-slate-500'}`} />
                <span className={`text-[10px] font-bold uppercase tracking-tighter ${selectedRole === role.id ? 'text-white' : 'text-slate-500'}`}>
                  {role.label}
                </span>
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1 ml-1">Email / Identifiant</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre email LBS"
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1 ml-1">Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-futuristic py-4 rounded-xl flex items-center justify-center gap-2 group transition-all"
          >
            <span>ENTRER DANS LE PORTAIL</span>
            <Rocket className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-xs text-slate-500">
            &copy; 2026 Lomé Business School. Tous droits réservés.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
