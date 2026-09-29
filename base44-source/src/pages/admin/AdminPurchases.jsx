import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Search, Download, Calendar, Mail, Phone } from 'lucide-react';

export default function AdminPurchases() {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterCourse, setFilterCourse] = useState('');

  useEffect(() => { loadPurchases(); }, []);

  const loadPurchases = async () => {
    try {
      const list = await base44.entities.Purchase.list('-created_date', 500);
      setPurchases(list || []);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const filtered = purchases.filter(p => {
    if (search) {
      const q = search.toLowerCase();
      if (!(p.customer_name || '').toLowerCase().includes(q) && !(p.customer_email || '').toLowerCase().includes(q)) return false;
    }
    if (filterStatus && p.payment_status !== filterStatus) return false;
    if (filterType && p.purchase_type !== filterType) return false;
    if (filterCourse && p.course_title !== filterCourse) return false;
    return true;
  });

  const courseTitles = [...new Set(purchases.map(p => p.course_title).filter(Boolean))];

  const exportCSV = () => {
    const headers = ['Név', 'E-mail', 'Telefon', 'Tanfolyam', 'Dátum', 'Összeg', 'Státusz', 'Típus', 'Marketing', 'SMS', 'Számlázási név', 'Adószám', 'Vásárlás ideje'];
    const rows = filtered.map(p => [
      p.customer_name || '', p.customer_email || '', p.customer_phone || '',
      p.course_title || '', p.occurrence_date || '', p.amount || 0,
      p.payment_status || '', p.purchase_type || '',
      p.consent_marketing ? 'Igen' : 'Nem', p.consent_sms ? 'Igen' : 'Nem',
      p.billing_name || '', p.tax_number || '',
      p.created_date ? new Date(p.created_date).toLocaleString('hu-HU') : '',
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `vasarlasok-${new Date().toISOString().split('T')[0]}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const generateParticipantList = () => {
    const byCourse = {};
    filtered.forEach(p => {
      const key = p.course_title || 'Ismeretlen';
      if (!byCourse[key]) byCourse[key] = [];
      byCourse[key].push(p);
    });
    let text = 'RÉSZTVEVŐLISTA - Digitális TudásTér\n\n';
    Object.entries(byCourse).forEach(([course, people]) => {
      text += `=== ${course} ===\n`;
      people.forEach(p => {
        text += `- ${p.customer_name || 'N/A'} | ${p.customer_email || ''} | ${p.customer_phone || ''} | ${p.occurrence_date || 'Nincs dátum'}\n`;
      });
      text += '\n';
    });
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `resztvevok-${new Date().toISOString().split('T')[0]}.txt`; a.click();
    URL.revokeObjectURL(url);
  };

  const totalRevenue = filtered.filter(p => p.payment_status === 'paid').reduce((s, p) => s + (p.amount || 0), 0);
  const statusColors = { paid: '#10B981', free: '#06B6D4', pending: '#F59E0B', failed: '#EF4444', refunded: '#9CA3AF' };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white">Vásárlások</h1>
          <p className="text-white/70 text-sm">{filtered.length} vásárlás • {totalRevenue.toLocaleString('hu-HU')} Ft összesen</p>
        </div>
        <div className="flex gap-2">
          <button onClick={generateParticipantList}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-white/70 border border-white/10 hover:bg-white/8">
            <Calendar className="w-4 h-4" /> Résztvevőlista
          </button>
          <button onClick={exportCSV}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)' }}>
            <Download className="w-4 h-4" /> CSV
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Név vagy e-mail..."
            className="w-full pl-9 pr-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none focus:border-pulse-orange" />
        </div>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none">
          <option value="">Összes státusz</option>
          <option value="paid">Fizetve</option>
          <option value="free">Ingyenes</option>
          <option value="pending">Függőben</option>
          <option value="failed">Sikertelen</option>
        </select>
        <select value={filterType} onChange={e => setFilterType(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none">
          <option value="">Összes típus</option>
          <option value="course_purchase">Tanfolyam vásárlás</option>
          <option value="webinar_registration">Webinár jelentkezés</option>
          <option value="challenge_purchase">Kihívás vásárlás</option>
        </select>
        <select value={filterCourse} onChange={e => setFilterCourse(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none">
          <option value="">Összes tanfolyam</option>
          {courseTitles.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="text-center py-20 text-white/65">Betöltés...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-white/65">Nincs vásárlás a szűrővel</div>
      ) : (
        <div className="space-y-2">
          {filtered.map(p => (
            <div key={p.id} className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-xs font-bold text-white"
                  style={{ background: p.purchase_type === 'webinar_registration' ? '#06B6D4' : '#7C3AED' }}>
                  {(p.customer_name || p.customer_email || '?')[0].toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <p className="text-sm font-bold text-white">{p.customer_name || 'Névtelen'}</p>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{ background: (statusColors[p.payment_status] || '#9CA3AF') + '22', color: statusColors[p.payment_status] || '#9CA3AF' }}>
                      {p.payment_status}
                    </span>
                    {p.purchase_type === 'webinar_registration' && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400">Webinár</span>}
                  </div>
                  <p className="text-sm text-white/70">{p.course_title}</p>
                  {p.occurrence_date && <p className="text-xs text-pulse-orange font-semibold mt-1">📅 {p.occurrence_date} {p.occurrence_time}</p>}
                  <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                    {p.customer_email && <span className="text-xs text-white/65 flex items-center gap-1"><Mail className="w-3 h-3" /> {p.customer_email}</span>}
                    {p.customer_phone && <span className="text-xs text-white/65 flex items-center gap-1"><Phone className="w-3 h-3" /> {p.customer_phone}</span>}
                  </div>
                  {(p.consent_marketing || p.consent_sms) && (
                    <div className="flex gap-1.5 mt-1.5">
                      {p.consent_marketing && <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-500/10 text-green-400">Marketing ✓</span>}
                      {p.consent_sms && <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400">SMS ✓</span>}
                    </div>
                  )}
                  <p className="text-[10px] text-white/60 mt-1.5">{p.created_date ? new Date(p.created_date).toLocaleString('hu-HU') : ''}</p>
                </div>
                {p.amount > 0 && <div className="text-right shrink-0">
                  <p className="font-black text-pulse-orange text-lg">{p.amount.toLocaleString('hu-HU')}</p>
                  <p className="text-[10px] text-white/65">Ft</p>
                </div>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}