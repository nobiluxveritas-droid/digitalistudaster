import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Download, User, LogOut, ShieldCheck } from 'lucide-react';
import DownloadsTab from '@/components/portal/DownloadsTab';

const TABS = [
  { id: 'downloads', label: 'Letöltések', icon: Download },
];

export default function Portal() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('courses');

  useEffect(() => {
    document.title = 'Ügyfélportál – Digitális TudásTér';
    base44.auth.isAuthenticated().then(async (authed) => {
      if (!authed) {
        base44.auth.redirectToLogin(window.location.pathname);
        return;
      }
      const me = await base44.auth.me();
      setUser(me);
      setLoading(false);
    });
  }, []);

  const handleLogout = () => {
    base44.auth.logout('/');
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-warm-pearl">
        <div className="w-8 h-8 border-4 border-light-orange border-t-pulse-orange rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFF] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="bg-white border border-soft-border rounded-3xl p-6 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pulse-orange to-deep-purple flex items-center justify-center text-white font-black text-xl shrink-0">
                {user?.full_name?.charAt(0)?.toUpperCase() || <User className="w-6 h-6" />}
              </div>
              <div>
                <h1 className="text-xl font-black text-graphite">Üdvözöllek, {user?.full_name?.split(' ')[0]}!</h1>
                <div className="flex items-center gap-2 mt-0.5">
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                  {user?.role === 'admin' && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-deep-purple bg-sandstone px-2 py-0.5 rounded-full border border-soft-border">
                      <ShieldCheck className="w-3 h-3" /> Admin
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {user?.role === 'admin' && (
                <a href="/analytics"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-deep-purple border border-soft-border bg-sandstone px-4 py-2 rounded-xl hover:border-deep-purple/30 transition-colors">
                  <ShieldCheck className="w-4 h-4" /> Admin
                </a>
              )}
              <button onClick={handleLogout}
                className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground border border-soft-border px-4 py-2 rounded-xl hover:border-red-300 hover:text-red-600 transition-colors">
                <LogOut className="w-4 h-4" /> Kilépés
              </button>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {TABS.map(tab => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-deep-purple text-white shadow-lg shadow-deep-purple/20'
                    : 'bg-white text-graphite/70 border border-soft-border hover:border-deep-purple/30'
                }`}>
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          {activeTab === 'downloads' && <DownloadsTab userEmail={user?.email} />}
        </motion.div>

        {/* Footer note */}
        <p className="text-center text-xs text-muted-foreground mt-10">
          Kérdésed van? Írj nekünk:{' '}
          <a href="mailto:info@digitalistudaster.hu" className="text-pulse-orange hover:underline">
            info@digitalistudaster.hu
          </a>
        </p>
      </div>
    </div>
  );
}