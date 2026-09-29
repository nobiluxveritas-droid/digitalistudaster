import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Plus, Search, Edit2, Trash2, X, Save, Power } from 'lucide-react';

const CATEGORIES = ['AI képzések', 'Canva képzések', 'Google tanfolyamok', 'Weboldal kihívás', 'Webshop kihívás', 'Okostelefon & számítógép', 'Vállalkozói digitális alapok', 'Webináriumok', 'Céges képzések'];
const LEVELS = ['kezdő', 'haladó', 'pro', 'projektprogram', 'céges'];
const TYPES = [
  { value: 'course', label: 'Tanfolyam' },
  { value: 'webinar', label: 'Webinár' },
  { value: 'challenge', label: 'Kihívás' },
  { value: 'workshop', label: 'Workshop' },
  { value: 'consultation', label: 'Konzultáció' },
  { value: 'online_course', label: 'Online tanfolyam' },
];

const EMPTY_COURSE = {
  title: '', slug: '', category: '', level: 'kezdő', type: 'course',
  short_description: '', long_description: '', price: null, sale_price: null,
  duration: '', target_audience: '', is_active: true, featured_image: '',
  color: '', tags: '', show_on_home: false, show_on_courses: true, show_on_events: true,
};

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);

  useEffect(() => { loadCourses(); }, []);

  const loadCourses = async () => {
    try {
      const list = await base44.entities.Course.list('-created_date', 200);
      setCourses(list || []);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const filtered = courses.filter(c => (c.title || '').toLowerCase().includes(search.toLowerCase()));

  const handleSave = async (data) => {
    try {
      if (data.id) {
        await base44.entities.Course.update(data.id, data);
      } else {
        if (!data.slug) data.slug = data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        await base44.entities.Course.create(data);
      }
      setEditing(null);
      loadCourses();
    } catch (err) { alert('Hiba: ' + err.message); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Biztosan törlöd ezt a tanfolyamot?')) return;
    await base44.entities.Course.delete(id);
    loadCourses();
  };

  const toggleActive = async (course) => {
    await base44.entities.Course.update(course.id, { is_active: !course.is_active });
    loadCourses();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white">Tanfolyamok</h1>
          <p className="text-white/70 text-sm">{courses.length} tanfolyam a rendszerben</p>
        </div>
        <button onClick={() => setEditing({ ...EMPTY_COURSE })}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-white"
          style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)' }}>
          <Plus className="w-4 h-4" /> Új tanfolyam
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tanfolyam keresése..."
          className="w-full pl-9 pr-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none focus:border-pulse-orange" />
      </div>

      {loading ? (
        <div className="text-center py-20 text-white/65">Betöltés...</div>
      ) : (
        <div className="grid gap-2">
          {filtered.map(course => (
            <motion.div key={course.id}
              initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-3 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-lg"
                style={{ background: (course.color || '#7C3AED') + '20' }}>
                {course.featured_image ? <img src={course.featured_image} alt="" className="w-full h-full rounded-lg object-cover" /> : '📚'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-bold text-white truncate">{course.title}</p>
                  {!course.is_active && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-500/20 text-red-400">Inaktív</span>}
                </div>
                <div className="flex items-center gap-2 text-xs text-white/65 flex-wrap">
                  <span>{course.category}</span>
                  <span>•</span>
                  <span>{TYPES.find(t => t.value === course.type)?.label}</span>
                  {course.price != null && <><span>•</span><span>{course.price.toLocaleString('hu-HU')} Ft</span></>}
                </div>
              </div>
              <button onClick={() => toggleActive(course)} className="p-2 text-white/65 hover:text-green-400 transition-colors" title="Aktív/inaktív">
                <Power className="w-4 h-4" />
              </button>
              <button onClick={() => setEditing(course)} className="p-2 text-white/65 hover:text-pulse-orange transition-colors">
                <Edit2 className="w-4 h-4" />
              </button>
              <button onClick={() => handleDelete(course.id)} className="p-2 text-white/65 hover:text-red-400 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {editing && <CourseEditor course={editing} onClose={() => setEditing(null)} onSave={handleSave} />}
    </div>
  );
}

function CourseEditor({ course, onClose, onSave }) {
  const [form, setForm] = useState(course);
  const update = (field, value) => setForm(f => ({ ...f, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 0.1 }} exit={{ y: 50, opacity: 0 }}
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl"
        style={{ background: '#0F0820', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="sticky top-0 flex items-center justify-between p-4 border-b z-10" style={{ background: '#0F0820', borderColor: 'rgba(255,255,255,0.08)' }}>
          <h3 className="font-black text-white">{course.id ? 'Tanfolyam szerkesztése' : 'Új tanfolyam'}</h3>
          <button onClick={onClose} className="text-white/65 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-3">
          <div>
            <label className="block text-xs font-semibold text-white/60 mb-1">Cím *</label>
            <input type="text" value={form.title || ''} onChange={e => update('title', e.target.value)} required
              className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none focus:border-pulse-orange" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Slug</label>
              <input type="text" value={form.slug || ''} onChange={e => update('slug', e.target.value)} placeholder="auto"
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Kategória</label>
              <select value={form.category || ''} onChange={e => update('category', e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none">
                <option value="">Válassz...</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Típus</label>
              <select value={form.type || 'course'} onChange={e => update('type', e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none">
                {TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Szint</label>
              <select value={form.level || 'kezdő'} onChange={e => update('level', e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none">
                {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Szín (hex)</label>
              <input type="text" value={form.color || ''} onChange={e => update('color', e.target.value)} placeholder="#7C3AED"
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Ár (Ft)</label>
              <input type="number" value={form.price ?? ''} onChange={e => update('price', e.target.value ? Number(e.target.value) : null)}
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Akciós ár (Ft)</label>
              <input type="number" value={form.sale_price ?? ''} onChange={e => update('sale_price', e.target.value ? Number(e.target.value) : null)}
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/60 mb-1">Rövid leírás</label>
            <textarea value={form.short_description || ''} onChange={e => update('short_description', e.target.value)} rows={2}
              className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none resize-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/60 mb-1">Hosszú leírás</label>
            <textarea value={form.long_description || ''} onChange={e => update('long_description', e.target.value)} rows={3}
              className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Időtartam</label>
              <input type="text" value={form.duration || ''} onChange={e => update('duration', e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1">Kép URL</label>
              <input type="text" value={form.featured_image || ''} onChange={e => update('featured_image', e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/60 mb-1">Célközönség</label>
            <input type="text" value={form.target_audience || ''} onChange={e => update('target_audience', e.target.value)}
              className="w-full px-3 py-2 rounded-lg text-sm text-white bg-white/8 border border-white/10 focus:outline-none" />
          </div>
          <div className="space-y-2 pt-2">
            <label className="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
              <input type="checkbox" checked={form.is_active ?? true} onChange={e => update('is_active', e.target.checked)} className="accent-pulse-orange" /> Aktív
            </label>
            <label className="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
              <input type="checkbox" checked={form.show_on_home ?? false} onChange={e => update('show_on_home', e.target.checked)} className="accent-pulse-orange" /> Főoldal
            </label>
            <label className="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
              <input type="checkbox" checked={form.show_on_courses ?? true} onChange={e => update('show_on_courses', e.target.checked)} className="accent-pulse-orange" /> Tanfolyamok oldal
            </label>
            <label className="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
              <input type="checkbox" checked={form.show_on_events ?? true} onChange={e => update('show_on_events', e.target.checked)} className="accent-pulse-orange" /> Események oldal
            </label>
          </div>
          <div className="flex gap-2 pt-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
            <button type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)' }}>
              <Save className="w-4 h-4" /> Mentés
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}