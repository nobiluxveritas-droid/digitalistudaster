import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { ChevronLeft, ChevronRight, Plus, X, Save, Trash2, Copy, Search, CalendarDays, List } from 'lucide-react';
import { CATEGORY_COLORS } from '../../lib/categoryColors';

const MONTHS_HU = ['Január', 'Február', 'Március', 'Április', 'Május', 'Június', 'Július', 'Augusztus', 'Szeptember', 'Október', 'November', 'December'];
const DAYS_HU = ['Hé', 'Ke', 'Sze', 'Cs', 'Pé', 'Szo', 'Va'];
const DELIVERY_MODES = [
  { value: 'online', label: 'Online' },
  { value: 'personal', label: 'Személyes' },
  { value: 'hybrid', label: 'Hibrid' },
  { value: 'recorded', label: 'Visszanézhető' },
];
const STATUSES = [
  { value: 'available', label: 'Elérhető', color: '#10B981' },
  { value: 'almost_full', label: 'Hamarosan betelik', color: '#F59E0B' },
  { value: 'full', label: 'Betelt', color: '#EF4444' },
  { value: 'closed', label: 'Lezárult', color: '#6B7280' },
  { value: 'cancelled', label: 'Törölt', color: '#9CA3AF' },
];

export default function AdminCalendar() {
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMode, setViewMode] = useState('month'); // month | list
  const [occurrences, setOccurrences] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // occurrence being edited
  const [creating, setCreating] = useState(null); // { date } for new
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [occs, cs] = await Promise.all([
        base44.entities.CourseOccurrence.list('-date', 500),
        base44.entities.Course.list(),
      ]);
      setOccurrences(occs || []);
      setCourses(cs || []);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const goPrev = () => { if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); } else setViewMonth(m => m - 1); };
  const goNext = () => { if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); } else setViewMonth(m => m + 1); };

  const filtered = useMemo(() => {
    let result = [...occurrences];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(o => (o.course_title || '').toLowerCase().includes(q));
    }
    if (filterCategory) result = result.filter(o => o.category === filterCategory);
    if (filterStatus) result = result.filter(o => o.status === filterStatus);
    return result.sort((a, b) => a.date.localeCompare(b.date));
  }, [occurrences, search, filterCategory, filterStatus]);

  const monthOccurrences = filtered.filter(o => {
    const d = new Date(o.date + 'T00:00:00');
    return d.getMonth() === viewMonth && d.getFullYear() === viewYear;
  });

  // Build calendar grid
  const weeks = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const offset = firstDay === 0 ? 6 : firstDay - 1;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const grid = [];
    let dayCounter = 1 - offset;
    for (let w = 0; w < 6; w++) {
      const week = [];
      for (let d = 0; d < 7; d++) {
        if (dayCounter < 1 || dayCounter > daysInMonth) { week.push(null); }
        else {
          const dayStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(dayCounter).padStart(2, '0')}`;
          week.push({ day: dayCounter, date: dayStr, events: monthOccurrences.filter(o => o.date === dayStr) });
        }
        dayCounter++;
      }
      grid.push(week);
      if (dayCounter > daysInMonth + offset && w >= 4) break;
    }
    return grid;
  }, [viewMonth, viewYear, monthOccurrences]);

  const getColor = (occ) => {
    if (occ.category && CATEGORY_COLORS[occ.category]) return CATEGORY_COLORS[occ.category].primary;
    return '#7C3AED';
  };

  const handleSave = async (data) => {
    try {
      if (data.id) {
        await base44.entities.CourseOccurrence.update(data.id, data);
      } else {
        const course = courses.find(c => c.id === data.course_id);
        if (course) {
          data.course_title = course.title;
          data.course_slug = course.slug;
          data.category = course.category;
        }
        await base44.entities.CourseOccurrence.create(data);
      }
      setEditing(null);
      setCreating(null);
      loadData();
    } catch (err) { alert('Hiba mentéskor: ' + err.message); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Biztosan törlöd ezt az időpontot?')) return;
    await base44.entities.CourseOccurrence.delete(id);
    setEditing(null);
    loadData();
  };

  const handleCopy = (occ) => {
    const newOcc = { ...occ };
    delete newOcc.id; delete newOcc.created_date; delete newOcc.updated_date;
    setCreating({ ...newOcc, date: '', _copy: true });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white">Naptárszerkesztő</h1>
          <p className="text-white/70 text-sm">Tanfolyamidőpontok, webinárok és események kezelése</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
            <button onClick={() => setViewMode('month')}
              className={`px-3 py-2 text-xs font-semibold ${viewMode === 'month' ? 'bg-pulse-orange text-white' : 'text-white/70'}`}>
              <CalendarDays className="w-4 h-4" />
            </button>
            <button onClick={() => setViewMode('list')}
              className={`px-3 py-2 text-xs font-semibold ${viewMode === 'list' ? 'bg-pulse-orange text-white' : 'text-white/70'}`}>
              <List className="w-4 h-4" />
            </button>
          </div>
          <button onClick={() => setCreating({ date: today.toISOString().split('T')[0] })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)' }}>
            <Plus className="w-4 h-4" /> Új időpont
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tanfolyam keresése..."
            className="w-full pl-9 pr-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none focus:border-pulse-orange" />
        </div>
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none">
          <option value="">Összes kategória</option>
          {Object.keys(CATEGORY_COLORS).map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none">
          <option value="">Összes státusz</option>
          {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="text-center py-20 text-white/65">Betöltés...</div>
      ) : viewMode === 'list' ? (
        <ListView occurrences={filtered} onEdit={setEditing} getColor={getColor} />
      ) : (
        <MonthView weeks={weeks} viewMonth={viewMonth} viewYear={viewYear} goPrev={goPrev} goNext={goNext}
          onEdit={setEditing} onCreate={setCreating} getColor={getColor} />
      )}

      {/* Edit/Create panel */}
      <AnimatePresence>
        {(editing || creating) && (
          <OccurrenceEditor
            occurrence={editing || creating}
            courses={courses}
            onClose={() => { setEditing(null); setCreating(null); }}
            onSave={handleSave}
            onDelete={editing ? () => handleDelete(editing.id) : null}
            onCopy={editing ? () => handleCopy(editing) : null}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function MonthView({ weeks, viewMonth, viewYear, goPrev, goNext, onEdit, onCreate, getColor }) {
  const todayStr = new Date().toISOString().split('T')[0];
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <button onClick={goPrev} className="p-1.5 rounded-lg hover:bg-white/8 text-white/60"><ChevronLeft className="w-4 h-4" /></button>
        <h3 className="text-lg font-black text-white">{MONTHS_HU[viewMonth]} {viewYear}</h3>
        <button onClick={goNext} className="p-1.5 rounded-lg hover:bg-white/8 text-white/60"><ChevronRight className="w-4 h-4" /></button>
      </div>
      <div className="grid grid-cols-7 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        {DAYS_HU.map((d, i) => <div key={i} className="text-center py-2 text-[11px] font-bold text-white/60">{d}</div>)}
      </div>
      <div className="overflow-x-auto scrollbar-hide">
        <div className="min-w-[500px] md:min-w-0">
          {weeks.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 border-b last:border-b-0" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
              {week.map((cell, di) => {
                if (!cell) return <div key={di} className="min-h-[60px] md:min-h-[70px] bg-white/[0.01]" />;
                const isToday = cell.date === todayStr;
                return (
                  <div key={di} className="min-h-[60px] md:min-h-[70px] p-1 border-r last:border-r-0 group" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs font-bold ${isToday ? 'w-5 h-5 rounded-full flex items-center justify-center text-white' : 'text-white/65'}`}
                        style={isToday ? { background: '#FF7A1A' } : {}}>{cell.day}</span>
                      <button onClick={() => onCreate({ date: cell.date })}
                        className="text-white/60 hover:text-pulse-orange md:opacity-0 md:group-hover:opacity-100 md:transition-opacity">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="space-y-0.5">
                      {cell.events.slice(0, 3).map(ev => {
                        const color = getColor(ev);
                        const status = STATUSES.find(s => s.value === ev.status);
                        return (
                          <button key={ev.id} onClick={() => onEdit(ev)}
                            className="block w-full text-left px-1 py-0.5 rounded text-[10px] font-semibold truncate transition-all hover:scale-[1.03]"
                            style={{ background: color + '20', color, borderLeft: `2px solid ${color}`, opacity: ev.status === 'cancelled' ? 0.4 : 1 }}>
                            {ev.start_time && <span className="text-white/65">{ev.start_time} </span>}
                            {ev.course_title}
                          </button>
                        );
                      })}
                      {cell.events.length > 3 && <span className="text-[10px] text-white/60 px-1">+{cell.events.length - 3}</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ListView({ occurrences, onEdit, getColor }) {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
        {occurrences.length === 0 ? (
          <div className="text-center py-12 text-white/65">Nincs időpont</div>
        ) : occurrences.map(occ => {
          const color = getColor(occ);
          const status = STATUSES.find(s => s.value === occ.status);
          return (
            <button key={occ.id} onClick={() => onEdit(occ)}
              className="w-full flex items-center gap-3 p-3 hover:bg-white/8 transition-colors text-left">
              <div className="text-center shrink-0 w-12">
                <p className="text-[10px] font-bold uppercase" style={{ color }}>{new Date(occ.date + 'T00:00:00').toLocaleDateString('hu-HU', { month: 'short' })}</p>
                <p className="text-lg font-black text-white leading-none">{new Date(occ.date + 'T00:00:00').getDate()}</p>
              </div>
              <div className="w-1 h-10 rounded-full shrink-0" style={{ background: color }} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{occ.course_title}</p>
                <p className="text-xs text-white/65">{occ.start_time} • {DELIVERY_MODES.find(m => m.value === occ.delivery_mode)?.label}</p>
              </div>
              {occ.capacity && <span className="text-xs text-white/70 hidden sm:block">{occ.seats_taken || 0}/{occ.capacity}</span>}
              {status && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: status.color + '22', color: status.color }}>{status.label}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function OccurrenceEditor({ occurrence, courses, onClose, onSave, onDelete, onCopy }) {
  const [form, setForm] = useState(occurrence);

  useEffect(() => { setForm(occurrence); }, [occurrence]);

  const update = (field, value) => setForm(f => ({ ...f, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form };
    // Convert empty strings to null for numeric fields
    if (data.capacity === '') data.capacity = null;
    if (data.price_override === '') data.price_override = null;
    if (data.seats_taken === '' || data.seats_taken == null) data.seats_taken = 0;
    onSave(data);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }}
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl"
        style={{ background: '#0F0820', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="sticky top-0 flex items-center justify-between p-4 border-b z-10" style={{ background: '#0F0820', borderColor: 'rgba(255,255,255,0.08)' }}>
          <h3 className="font-black text-white">{occurrence.id ? 'Időpont szerkesztése' : 'Új időpont'}</h3>
          <button onClick={onClose} className="text-white/65 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-3">
          <div>
            <label className="block text-xs font-semibold text-white/60 mb-1">Tanfolyam *</label>
            <select value={form.course_id || ''} onChange={e => update('course_id', e.target.value)} required
              className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none focus:border-pulse-orange">
              <option value="">Válassz tanfolyam...</option>
              {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Dátum *</label>
              <input type="date" value={form.date || ''} onChange={e => update('date', e.target.value)} required
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none focus:border-pulse-orange" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Kezdés</label>
              <input type="time" value={form.start_time || ''} onChange={e => update('start_time', e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none focus:border-pulse-orange" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Befejezés</label>
              <input type="time" value={form.end_time || ''} onChange={e => update('end_time', e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Forma</label>
              <select value={form.delivery_mode || 'online'} onChange={e => update('delivery_mode', e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none">
                {DELIVERY_MODES.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Férőhely</label>
              <input type="number" value={form.capacity ?? ''} onChange={e => update('capacity', e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Foglalt helyek</label>
              <input type="number" value={form.seats_taken ?? 0} onChange={e => update('seats_taken', e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Ár felülírás (Ft)</label>
              <input type="number" value={form.price_override ?? ''} onChange={e => update('price_override', e.target.value)} placeholder="üres = tanfolyam ára"
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Státusz</label>
              <select value={form.status || 'available'} onChange={e => update('status', e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none">
                {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/60 mb-1">Helyszín / online link</label>
            <input type="text" value={form.location || ''} onChange={e => update('location', e.target.value)}
              className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/60 mb-1">Megjegyzés</label>
            <textarea value={form.notes || ''} onChange={e => update('notes', e.target.value)} rows={2}
              className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none resize-none" />
          </div>
          <div className="space-y-2 pt-2">
            <label className="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
              <input type="checkbox" checked={form.is_visible ?? true} onChange={e => update('is_visible', e.target.checked)} className="accent-pulse-orange" />
              Látható a publikus naptárban
            </label>
            <label className="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
              <input type="checkbox" checked={form.checkout_enabled ?? true} onChange={e => update('checkout_enabled', e.target.checked)} className="accent-pulse-orange" />
              Checkout engedélyezve
            </label>
            <label className="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
              <input type="checkbox" checked={form.webinar_registration_only ?? false} onChange={e => update('webinar_registration_only', e.target.checked)} className="accent-pulse-orange" />
              Csak webinár jelentkezés (nem fizetés)
            </label>
            <label className="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
              <input type="checkbox" checked={form.enable_reminders ?? true} onChange={e => update('enable_reminders', e.target.checked)} className="accent-pulse-orange" />
              Automata emlékeztetők bekapcsolva
            </label>
          </div>
          <div className="flex gap-2 pt-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
            <button type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)' }}>
              <Save className="w-4 h-4" /> Mentés
            </button>
            {onCopy && (
              <button type="button" onClick={onCopy}
                className="px-3 py-2.5 rounded-lg text-sm font-bold text-white/70 border border-white/10 hover:bg-white/8">
                <Copy className="w-4 h-4" />
              </button>
            )}
            {onDelete && (
              <button type="button" onClick={onDelete}
                className="px-3 py-2.5 rounded-lg text-sm font-bold text-red-400 border border-red-500/20 hover:bg-red-500/10">
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}