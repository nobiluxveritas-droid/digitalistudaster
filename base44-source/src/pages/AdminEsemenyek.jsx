import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Calendar, Star, Eye, EyeOff } from 'lucide-react';

const EVENT_TYPES = ['Jelenléti tanfolyam', 'Online tanfolyam', 'Webinár'];
const CATEGORIES = [
  'Google tanfolyam', 'Canva képzés', 'AI képzés', 'Okostelefon',
  'Számítógépes alapismeretek', 'UNAS / Webshop kihívás', 'Shoprenter',
  'Weboldal kihívás', 'Vállalkozói digitális alapok',
];

const EMPTY_EVENT = {
  title: '', short_title: '', date: '', start_time: '', end_time: '',
  event_type: 'Jelenléti tanfolyam', category: 'Google tanfolyam',
  location: '', online_link: '', short_description: '', description: '',
  price: null, checkout_link: '', signup_link: '', detail_page_link: '',
  is_featured: false, is_public: true, max_participants: null,
  signup_deadline: '', cover_image: '', slug: '',
};

function EventForm({ event, onSave, onCancel }) {
  const [form, setForm] = useState(event || EMPTY_EVENT);

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.date) return;
    onSave(form);
  };

  const inputClass = 'w-full px-3 py-2 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 bg-white';
  const labelClass = 'block text-xs font-bold text-graphite/70 mb-1';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Esemény címe *</label>
          <input className={inputClass} value={form.title} onChange={(e) => update('title', e.target.value)} required />
        </div>
        <div>
          <label className={labelClass}>Rövid cím a naptárba</label>
          <input className={inputClass} value={form.short_title} onChange={(e) => update('short_title', e.target.value)} placeholder="pl. Google Alapok" />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-3">
        <div>
          <label className={labelClass}>Dátum *</label>
          <input type="date" className={inputClass} value={form.date} onChange={(e) => update('date', e.target.value)} required />
        </div>
        <div>
          <label className={labelClass}>Kezdés</label>
          <input type="time" className={inputClass} value={form.start_time || ''} onChange={(e) => update('start_time', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Befejezés</label>
          <input type="time" className={inputClass} value={form.end_time || ''} onChange={(e) => update('end_time', e.target.value)} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Esemény típusa</label>
          <select className={inputClass} value={form.event_type} onChange={(e) => update('event_type', e.target.value)}>
            {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Kategória</label>
          <select className={inputClass} value={form.category} onChange={(e) => update('category', e.target.value)}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Helyszín</label>
          <input className={inputClass} value={form.location || ''} onChange={(e) => update('location', e.target.value)} placeholder="pl. Budapest, Kossuth u. 1." />
        </div>
        <div>
          <label className={labelClass}>Online link</label>
          <input className={inputClass} value={form.online_link || ''} onChange={(e) => update('online_link', e.target.value)} placeholder="https://..." />
        </div>
      </div>

      <div>
        <label className={labelClass}>Rövid leírás</label>
        <textarea className={inputClass} rows={2} value={form.short_description || ''} onChange={(e) => update('short_description', e.target.value)} />
      </div>

      <div>
        <label className={labelClass}>Részletes leírás</label>
        <textarea className={inputClass} rows={4} value={form.description || ''} onChange={(e) => update('description', e.target.value)} />
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Ár (Ft)</label>
          <input type="number" className={inputClass} value={form.price || ''} onChange={(e) => update('price', e.target.value ? parseInt(e.target.value) : null)} />
        </div>
        <div>
          <label className={labelClass}>Max. létszám</label>
          <input type="number" className={inputClass} value={form.max_participants || ''} onChange={(e) => update('max_participants', e.target.value ? parseInt(e.target.value) : null)} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Fizetési link</label>
          <input className={inputClass} value={form.checkout_link || ''} onChange={(e) => update('checkout_link', e.target.value)} placeholder="/checkout vagy URL" />
        </div>
        <div>
          <label className={labelClass}>Jelentkezési link</label>
          <input className={inputClass} value={form.signup_link || ''} onChange={(e) => update('signup_link', e.target.value)} placeholder="/konzultacio vagy URL" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Ajánlóoldal link</label>
          <input className={inputClass} value={form.detail_page_link || ''} onChange={(e) => update('detail_page_link', e.target.value)} placeholder="/google-alapok" />
        </div>
        <div>
          <label className={labelClass}>Borítókép URL</label>
          <input className={inputClass} value={form.cover_image || ''} onChange={(e) => update('cover_image', e.target.value)} placeholder="https://..." />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-3">
        <div>
          <label className={labelClass}>Jelentkezési határidő</label>
          <input type="date" className={inputClass} value={form.signup_deadline || ''} onChange={(e) => update('signup_deadline', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Slug / URL</label>
          <input className={inputClass} value={form.slug || ''} onChange={(e) => update('slug', e.target.value)} placeholder="google-alapok-julius" />
        </div>
        <div className="flex items-end gap-4 pb-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-graphite/70 cursor-pointer">
            <input type="checkbox" checked={form.is_featured} onChange={(e) => update('is_featured', e.target.checked)} className="w-4 h-4 rounded" />
            Kiemelt
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-graphite/70 cursor-pointer">
            <input type="checkbox" checked={form.is_public} onChange={(e) => update('is_public', e.target.checked)} className="w-4 h-4 rounded" />
            Publikus
          </label>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel}
          className="px-5 py-2.5 rounded-lg font-semibold text-sm text-graphite/60 hover:bg-sandstone transition-colors">
          Mégse
        </button>
        <button type="submit"
          className="px-6 py-2.5 rounded-lg font-bold text-sm text-white bg-pulse-orange hover:bg-pulse-orange/90 transition-colors">
          Mentés
        </button>
      </div>
    </form>
  );
}

export default function AdminEsemenyek() {
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const queryClient = useQueryClient();

  const { data: events = [], isLoading } = useQuery({
    queryKey: ['events', 'admin'],
    queryFn: () => base44.entities.Event.list('-date', 200),
    initialData: [],
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Event.create(data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['events'] }); setShowForm(false); },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Event.update(id, data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['events'] }); setShowForm(false); setEditingEvent(null); },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Event.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['events'] }),
  });

  const handleSave = (data) => {
    if (editingEvent) {
      updateMutation.mutate({ id: editingEvent.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (ev) => { setEditingEvent(ev); setShowForm(true); };
  const handleNew = () => { setEditingEvent(null); setShowForm(true); };
  const handleCancel = () => { setShowForm(false); setEditingEvent(null); };

  return (
    <div className="min-h-screen bg-warm-pearl pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-graphite flex items-center gap-2">
              <Calendar className="w-7 h-7 text-pulse-orange" />
              Eseménykezelő
            </h1>
            <p className="text-sm text-graphite/50 mt-1">{events.length} esemény a rendszerben</p>
          </div>
          <button onClick={handleNew}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white bg-pulse-orange hover:bg-pulse-orange/90 transition-colors">
            <Plus className="w-4 h-4" /> Új esemény
          </button>
        </div>

        {/* Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-8">
              <div className="bg-white rounded-3xl border border-soft-border p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-black text-graphite">{editingEvent ? 'Esemény szerkesztése' : 'Új esemény létrehozása'}</h2>
                  <button onClick={handleCancel} className="p-2 rounded-lg hover:bg-sandstone"><X className="w-4 h-4 text-graphite/50" /></button>
                </div>
                <EventForm event={editingEvent} onSave={handleSave} onCancel={handleCancel} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Table */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-light-orange border-t-pulse-orange rounded-full animate-spin" />
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-soft-border">
            <Calendar className="w-12 h-12 text-graphite/20 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-graphite/60 mb-2">Még nincs esemény</h3>
            <p className="text-sm text-graphite/40">Hozd létre az első eseményt a fenti gombbal.</p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-soft-border overflow-hidden">
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-soft-border bg-sandstone/50">
                    <th className="text-left px-4 py-3 text-xs font-bold text-graphite/60">Esemény</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-graphite/60">Dátum</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-graphite/60">Típus</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-graphite/60">Kategória</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-graphite/60">Ár</th>
                    <th className="text-center px-4 py-3 text-xs font-bold text-graphite/60">Státusz</th>
                    <th className="text-right px-4 py-3 text-xs font-bold text-graphite/60">Műveletek</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map((ev) => (
                    <tr key={ev.id} className="border-b border-soft-border/50 hover:bg-sandstone/30">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-sm text-graphite">{ev.title}</div>
                        {ev.short_title && <div className="text-xs text-graphite/40">{ev.short_title}</div>}
                      </td>
                      <td className="px-4 py-3 text-sm text-graphite/70">
                        {ev.date ? new Date(ev.date).toLocaleDateString('hu-HU') : '-'}
                        {ev.start_time && <div className="text-xs text-graphite/40">{ev.start_time}</div>}
                      </td>
                      <td className="px-4 py-3 text-xs text-graphite/70">{ev.event_type}</td>
                      <td className="px-4 py-3 text-xs text-graphite/70">{ev.category}</td>
                      <td className="px-4 py-3 text-sm font-semibold text-graphite">{ev.price ? `${ev.price.toLocaleString('hu-HU')} Ft` : '-'}</td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          {ev.is_featured && <Star className="w-3.5 h-3.5 text-pulse-orange fill-pulse-orange" />}
                          {ev.is_public ? <Eye className="w-3.5 h-3.5 text-green-500" /> : <EyeOff className="w-3.5 h-3.5 text-graphite/30" />}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex justify-end gap-1">
                          <button onClick={() => handleEdit(ev)} className="p-1.5 rounded-lg hover:bg-sandstone"><Pencil className="w-3.5 h-3.5 text-graphite/50" /></button>
                          <button onClick={() => { if (confirm('Biztosan törlöd?')) deleteMutation.mutate(ev.id); }} className="p-1.5 rounded-lg hover:bg-red-50"><Trash2 className="w-3.5 h-3.5 text-red-400" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden divide-y divide-soft-border/50">
              {events.map((ev) => (
                <div key={ev.id} className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <div className="font-semibold text-sm text-graphite">{ev.title}</div>
                      <div className="text-xs text-graphite/40">{ev.date ? new Date(ev.date).toLocaleDateString('hu-HU') : '-'}{ev.start_time ? ` ${ev.start_time}` : ''}</div>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => handleEdit(ev)} className="p-1.5 rounded-lg hover:bg-sandstone"><Pencil className="w-4 h-4 text-graphite/50" /></button>
                      <button onClick={() => { if (confirm('Biztosan törlöd?')) deleteMutation.mutate(ev.id); }} className="p-1.5 rounded-lg hover:bg-red-50"><Trash2 className="w-4 h-4 text-red-400" /></button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded-full bg-sandstone text-graphite/60">{ev.event_type}</span>
                    <span className="px-2 py-0.5 rounded-full bg-sandstone text-graphite/60">{ev.category}</span>
                    {ev.price != null && <span className="px-2 py-0.5 rounded-full bg-light-orange text-pulse-orange font-semibold">{ev.price.toLocaleString('hu-HU')} Ft</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}