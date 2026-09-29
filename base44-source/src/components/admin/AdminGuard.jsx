import React, { useState, useEffect } from 'react';
import { Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, BookOpen, CalendarDays, ShoppingCart, Users, Settings, LogOut, Loader2, Sparkles } from 'lucide-react';
import { getCurrentUserRole } from '../../lib/adminAuth';
import { base44 } from '@/api/base44Client';

const NAV_ITEMS = [
  { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/tanfolyamok', label: 'Tanfolyamok', icon: BookOpen },
  { path: '/admin/naptar', label: 'Naptár', icon: CalendarDays },
  { path: '/admin/vasarlasok', label: 'Vásárlások', icon: ShoppingCart },
  { path: '/admin/ugyfelek', label: 'Ügyfelek', icon: Users },
  { path: '/admin/automatizmusok', label: 'Automatizmusok', icon: Settings },
];

export default function AdminGuard() {
  const [authState, setAuthState] = useState({ loading: true, role: 'anonymous', user: null });

  useEffect(() => {
    getCurrentUserRole().then((res) => setAuthState({ loading: false, ...res }));
  }, []);

  if (authState.loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-graphite">
        <Loader2 className="w-8 h-8 text-pulse-orange animate-spin" />
      </div>
    );
  }

  if (authState.role !== 'super_admin') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4"
        style={{ background: 'linear-gradient(160deg, #0D0517 0%, #2D1060 40%, #1E0D35 70%, #0A1628 100%)' }}>
        <div className="max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-5">
            <Settings className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="text-2xl font-black text-white mb-3">Nincs jogosultságod</h1>
          <p className="text-white/60 mb-6">
            Az admin felület csak a főadmin számára elérhető. Kérlek jelentkezz be jogosult e-mail címmel.
          </p>
          <Link to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold"
            style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)' }}>
            Vissza a főoldalra
          </Link>
        </div>
      </div>
    );
  }

  return <AdminLayout user={authState.user} />;
}

function AdminLayout({ user }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-graphite flex">
      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 h-screen w-64 z-50 transition-transform duration-300 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`} style={{ background: '#0F0820', borderRight: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="p-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <Link to="/admin" className="flex items-center gap-2" onClick={() => setSidebarOpen(false)}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'linear-gradient(135deg, #FF7A1A, #7C3AED)' }}>
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-black text-white text-sm leading-tight">DTT Admin</p>
              <p className="text-[10px] text-white/65">Digitális TudásTér</p>
            </div>
          </Link>
        </div>

        <nav className="p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  active ? 'text-white' : 'text-white/70 hover:text-white/80 hover:bg-white/8'
                }`}
                style={active ? { background: 'linear-gradient(135deg, rgba(255,122,26,0.2), rgba(124,58,237,0.2))' } : {}}>
                <item.icon className="w-4 h-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-2 px-2 py-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)' }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold text-white"
              style={{ background: '#7C3AED' }}>
              {(user?.full_name || user?.email || 'A')[0].toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">{user?.full_name || 'Főadmin'}</p>
              <p className="text-[10px] text-white/65 truncate">{user?.email}</p>
            </div>
            <button onClick={() => base44.auth.logout('/')}
              className="text-white/65 hover:text-red-400 transition-colors p-1">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile header */}
        <div className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3"
          style={{ background: '#0F0820', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <button onClick={() => setSidebarOpen(true)} className="text-white/60 hover:text-white">
            <Settings className="w-5 h-5" />
          </button>
          <span className="text-sm font-bold text-white">DTT Admin</span>
          <div className="w-5" />
        </div>

        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}