
import React, { useState, useEffect } from 'react';
import { UserRole, Candidate } from './types';
import Login from './pages/Login';
import CandidateDashboard from './pages/CandidateDashboard';
import AdminDashboard from './pages/AdminDashboard';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [user, setUser] = useState<{ role: UserRole; data?: any } | null>(null);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulation du chargement initial des données
    const loadData = async () => {
      const mockCandidates: Candidate[] = [
        {
          id: 'mock-user-id', 
          registrationNumber: 'LBS-2026-8842',
          firstName: 'Dovi',
          lastName: 'Koffi',
          phone: '90123456',
          whatsApp: '90123456',
          bacSeries: 'C',
          major: 'Systèmes d\'Information',
          status: 'pending',
          isConfirmed: false,
          documents: { bac: true, cv: true, photo: true }
        },
        {
          id: '2',
          registrationNumber: 'LBS-2026-0002',
          firstName: 'Marie',
          lastName: 'Abalo',
          phone: '91223344',
          whatsApp: '91223344',
          bacSeries: 'D',
          major: 'Management',
          status: 'validated',
          isConfirmed: true,
          documents: { bac: true, cv: true, photo: true }
        }
      ];
      setCandidates(mockCandidates);
      setIsLoading(false);
    };

    loadData();
  }, []);

  const handleUpdateCandidate = (updatedCandidate: Candidate) => {
    setCandidates(prev => prev.map(c => c.id === updatedCandidate.id ? updatedCandidate : c));
  };

  const handleLogin = (role: UserRole, loginData?: any) => {
    setUser({ role, data: loginData });
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-500/30 overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-900/10 blur-[120px] rounded-full" />
      </div>

      <AnimatePresence mode="wait">
        {!user ? (
          <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Login onLogin={handleLogin} />
          </motion.div>
        ) : (
          <motion.div key="dashboard" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} className="relative z-10">
            {user.role === UserRole.CANDIDATE && (
              <CandidateDashboard 
                candidate={candidates.find(c => c.id === user.data.id) || candidates[0]} 
                onUpdate={handleUpdateCandidate}
                onLogout={handleLogout} 
              />
            )}
            {user.role === UserRole.ADMIN && (
              <AdminDashboard 
                candidates={candidates} 
                setCandidates={setCandidates} 
                onLogout={handleLogout} 
              />
            )}
            {user.role === UserRole.SUPER_ADMIN && (
              <SuperAdminDashboard onLogout={handleLogout} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
