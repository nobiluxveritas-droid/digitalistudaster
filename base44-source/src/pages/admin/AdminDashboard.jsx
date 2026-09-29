import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { TrendingUp, BookOpen, Calendar, CalendarDays, ShoppingCart, Users, AlertTriangle, Plus, ArrowRight, Clock } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    todayRevenue: 0,
    monthRevenue: 0,
    activeCourses: 0,
    upcomingOccurrences: [],
    recentPurchases: [],
    recentWebinarRegs: [],
    almostFull: [],
    loading: true,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const today = new Date();
      const todayStr = today.toISOString().split('T')[0];
      const monthStart = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];

      const [courses, occurrences, purchases] = await Promise.all([
        base44.entities.Course.list(),
        base44.entities.CourseOccurrence.list('-date', 200),
        base44.entities.Purchase.list('-created_date', 100),
      ]);

      const courseList = courses || [];
      const occList = occurrences || [];
      const purchaseList = purchases || [];

      const todayRevenue = purchaseList
        .filter(p => p.created_date?.startsWith(todayStr) && p.payment_status === 'paid')
        .reduce((s, p) => s + (p.amount || 0), 0);

      const monthRevenue = purchaseList
        .filter(p => p.created_date?.startsWith(todayStr.slice(0, 7)) && p.payment_status === 'paid')
        .reduce((s, p) => s + (p.amount || 0), 0);

      const upcoming = occList
        .filter(o => o.date >= todayStr && o.status !== 'cancelled' && o.status !== 'closed')
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 5);

      const recent = purchaseList.slice(0, 6);
      const webinarRegs = purchaseList.filter(p => p.purchase_type === 'webinar_registration').slice(0, 5);
      const almostFull = occList.filter(o => o.capacity && (o.seats_taken || 0) / o.capacity >= 0.8 && o.status === 'available');

      setStats({
        todayRevenue,
        monthRevenue,
        activeCourses: courseList.filter(c => c.is_active).length,
        totalCourses: courseList.length,
        upcomingOccurrences: upcoming,
        recentPurchases: recent,
        recentWebinarRegs: webinarRegs,
        almostFull,
        loading: false,
      });
    } catch (err) {
      console.error('Admin stats error:', err);
      setStats(s => ({ ...s, loading: false }));
    }
  };

  const quickActions = [
    { label: 'Új tanfolyam', path: '/admin/tanfolyamok', icon: Plus, color: '#FF7A1A' },
    { label: 'Új dátum', path: '/admin/naptar', icon: Calendar, color: '#7C3AED' },
    { label: 'Vásárlások', path: '/admin/vasarlasok', icon: ShoppingCart, color: '#10B981' },
    { label: 'Naptár', path: '/admin/naptar', icon: CalendarDays, color: '#06B6D4' },
  ];

  const statCards = [
    { label: 'Mai bevétel', value: `${stats.todayRevenue.toLocaleString('hu-HU')} Ft`, icon: TrendingUp, color: '#10B981' },
    { label: 'Havi bevétel', value: `${stats.monthRevenue.toLocaleString('hu-HU')} Ft`, icon: TrendingUp, color: '#FF7A1A' },
    { label: 'Aktív tanfolyamok', value: stats.activeCourses || 0, icon: BookOpen, color: '#7C3AED' },
    { label: 'Következő esemény', value: stats.upcomingOccurrences[0]?.course_title || '—', icon: Clock, color: '#06B6D4', small: true },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white mb-1">Dashboard</h1>
        <p className="text-white/70 text-sm">Digitális TudásTér - admin áttekintés</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {statCards.map((card, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl p-4 md:p-5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: `${card.color}20` }}>
              <card.icon className="w-4 h-4" style={{ color: card.color }} />
            </div>
            <p className={`font-black text-white ${card.small ? 'text-sm' : 'text-xl md:text-2xl'} leading-tight`}>{card.value}</p>
            <p className="text-xs text-white/65 mt-1">{card.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-sm font-bold text-white/60 mb-3 uppercase tracking-wide">Gyorsműveletek</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map((action, i) => (
            <Link key={i} to={action.path}
              className="group flex items-center gap-3 p-4 rounded-xl transition-all hover:scale-[1.02]"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${action.color}20` }}>
                <action.icon className="w-4 h-4" style={{ color: action.color }} />
              </div>
              <span className="text-sm font-semibold text-white/80 group-hover:text-white">{action.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-white/60 group-hover:text-white/60 ml-auto" />
            </Link>
          ))}
        </div>
      </div>

      {/* Two columns: upcoming + recent */}
      <div className="grid lg:grid-cols-2 gap-4 md:gap-6">
        {/* Upcoming events */}
        <div className="rounded-2xl p-5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <h2 className="text-sm font-bold text-white/60 mb-4 uppercase tracking-wide flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Hamarosan induló események
          </h2>
          {stats.upcomingOccurrences.length === 0 ? (
            <p className="text-sm text-white/65 py-4 text-center">Nincs közelgő esemény</p>
          ) : (
            <div className="space-y-2">
              {stats.upcomingOccurrences.map((occ) => (
                <div key={occ.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <div className="text-center shrink-0">
                    <p className="text-xs font-bold text-pulse-orange">{new Date(occ.date + 'T00:00:00').toLocaleDateString('hu-HU', { month: 'short' }).toUpperCase()}</p>
                    <p className="text-lg font-black text-white leading-none">{new Date(occ.date + 'T00:00:00').getDate()}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{occ.course_title}</p>
                    <p className="text-xs text-white/65">{occ.start_time} • {occ.delivery_mode}</p>
                  </div>
                  {occ.capacity && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{ background: (occ.seats_taken || 0) / occ.capacity >= 0.8 ? '#EF444422' : '#10B98122',
                        color: (occ.seats_taken || 0) / occ.capacity >= 0.8 ? '#F87171' : '#34D399' }}>
                      {occ.seats_taken || 0}/{occ.capacity}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent purchases */}
        <div className="rounded-2xl p-5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <h2 className="text-sm font-bold text-white/60 mb-4 uppercase tracking-wide flex items-center gap-2">
            <ShoppingCart className="w-4 h-4" /> Legutóbbi vásárlások
          </h2>
          {stats.recentPurchases.length === 0 ? (
            <p className="text-sm text-white/65 py-4 text-center">Még nincs vásárlás</p>
          ) : (
            <div className="space-y-2">
              {stats.recentPurchases.map((p) => (
                <div key={p.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold text-white"
                    style={{ background: p.purchase_type === 'webinar_registration' ? '#06B6D4' : '#7C3AED' }}>
                    {(p.customer_name || p.customer_email || '?')[0].toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{p.customer_name || p.customer_email}</p>
                    <p className="text-xs text-white/65 truncate">{p.course_title}</p>
                  </div>
                  <div className="text-right shrink-0">
                    {p.amount > 0 && <p className="text-sm font-bold text-pulse-orange">{p.amount.toLocaleString('hu-HU')} Ft</p>}
                    <p className={`text-[10px] font-bold ${
                      p.payment_status === 'paid' ? 'text-green-400' :
                      p.payment_status === 'free' ? 'text-cyan-400' :
                      p.payment_status === 'pending' ? 'text-yellow-400' : 'text-red-400'
                    }`}>{p.payment_status}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Almost full alert */}
      {stats.almostFull && stats.almostFull.length > 0 && (
        <div className="rounded-2xl p-5" style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
          <h2 className="text-sm font-bold text-red-300 mb-3 uppercase tracking-wide flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> Betelő tanfolyamok
          </h2>
          <div className="space-y-2">
            {stats.almostFull.map((occ) => (
              <div key={occ.id} className="flex items-center justify-between text-sm">
                <span className="text-white/80 font-medium">{occ.course_title} - {occ.date}</span>
                <span className="text-red-300 font-bold">{occ.seats_taken}/{occ.capacity} foglalt</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}