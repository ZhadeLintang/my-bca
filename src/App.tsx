import { AnimatePresence, motion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import TransferPage from './pages/TransferPage';
import QrisPage from './pages/QrisPage';
import ProfilePage from './pages/ProfilePage';
import ToastManager from './components/ToastManager';
import useAppStore from './store/useStore';

function App() {
  const location = useLocation();
  const { theme } = useAppStore();

  return (
    <div className={`${theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-950'} min-h-screen font-sans transition-colors duration-300`}> 
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="relative overflow-hidden"
        >
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/transfer" element={<TransferPage />} />
            <Route path="/qris" element={<QrisPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <ToastManager />
    </div>
  );
}

export default App;
