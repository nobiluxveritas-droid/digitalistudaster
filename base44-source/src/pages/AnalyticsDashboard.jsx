import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import {
  FunnelChart, Funnel, LabelList, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, Legend,
} from 'recharts';
import { TrendingUp, ShoppingCart, CreditCard, Eye, ArrowRight, ExternalLink, Search, Globe, FileSearch, AlertCircle, Loader2, RefreshCw } from 'lucide-react';

const funnelSteps = [
  { name: 'Tanfolyam oldal megtekintés', value: 3200, fill: '#7C3AED', event: 'view_item / funnel_step 1' },
  { name: 'Tartalom interakció', value: 1850, fill: '#9D5FF5', event: 'course_engagement / funnel_step 2' },
  { name: 'Kosárba helyezés', value: 640, fill: '#F97316', event: 'add_to_cart / funnel_step 3' },
  { name: 'Fizetés megkezdése', value: 310, fill: '#FB923C', event: 'begin_checkout / funnel_step 4' },
  { name: 'Sikeres vásárlás', value: 172, fill: '#22C55E', event: 'purchase / funnel_step 5' },
];

const retentionData = [
  { week: '1. hét', returning: 100, new: 280 },
  { week: '2. hét', returning: 62, new: 195 },
  { week: '3. hét', returning: 45, new: 210 },
  { week: '4. hét', returning: 38, new: 240 },
  { week: '5. hét', returning: 51, new: 185 },
  { week: '6. hét', returning: 59, new: 220 },
  { week: '7. hét', returning: 67, new: 260 },
];

const coursePerformance = [
  { name: 'Google Alapok', views: 820, cart: 140, purchase: 48 },
  { name: 'Canva', views: 610, cart: 98, purchase: 31 },
  { name: 'AI Alapozás', views: 740, cart: 125, purchase: 52 },
  { name: 'AI Munkában', views: 480, cart: 75, purchase: 29 },
  { name: 'Webshop', views: 390, cart: 62, purchase: 22 },
  { name: 'Vállalkozói', views: 310, cart: 51, purchase: 18 },
];

const TABS = [
  { id: 'funnel', label: 'Beiratkozási tölcsér' },
  { id: 'courses', label: 'Tanfolyam teljesítmény' },
  { id: 'retention', label: 'Visszatérő felhasználók' },
  { id: 'searchconsole', label: '🔍 Search Console' },
  { id: 'setup', label: 'GA4 beállítás' },
];

function StatCard({ icon: Icon, label, value, sub, color }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-soft-border flex items-start gap-4">
      <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: color + '18' }}>
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
      <div>
        <p className="text-2xl font-black text-graphite">{value}</p>
        <p className="text-sm font-semibold text-graphite/70">{label}</p>
        {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

const CustomFunnelLabel = ({ x, y, width, value, name, index }) => {
  const prevValue = index > 0 ? funnelSteps[index - 1].value : value;
  const rate = index === 0 ? 100 : Math.round((value / prevValue) * 100);
  return (
    <g>
      <text x={x + width / 2} y={y - 6} textAnchor="middle" fontSize={13} fontWeight={700} fill="#171321">{name}</text>
      <text x={x + width / 2} y={y + 18} textAnchor="middle" fontSize={15} fontWeight={900} fill="#171321">
        {value.toLocaleString('hu-HU')}
      </text>
      <text x={x + width / 2} y={y + 34} textAnchor="middle" fontSize={11} fill={index === 0 ? '#7C3AED' : rate >= 50 ? '#22C55E' : rate >= 25 ? '#F97316' : '#EF4444'}>
        {index === 0 ? '(alap)' : `↓ ${rate}% átvitel`}
      </text>
    </g>
  );
};

export default function AnalyticsDashboard() {
  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);
  const [activeTab, setActiveTab] = useState('funnel');
  const [gscData, setGscData] = useState(null);
  const [gscSitemaps, setGscSitemaps] = useState(null);
  const [gscLoading, setGscLoading] = useState(false);
  const [gscError, setGscError] = useState(null);
  const [gscSite, setGscSite] = useState('');
  const [availableSites, setAvailableSites] = useState([]);

  useEffect(() => {
    base44.auth.me().then(user => {
      if (!user || user.role !== 'admin') { navigate('/'); }
      else setAuthChecked(true);
    }).catch(() => navigate('/'));
  }, []);

  const loadSites = async () => {
    const res = await base44.functions.invoke('searchConsole', { action: 'sites' });
    const sites = res.data?.sites || [];
    setAvailableSites(sites);
    if (sites.length > 0 && !gscSite) setGscSite(sites[0].siteUrl);
    return sites;
  };

  const loadGscData = async (site) => {
    const s = site || gscSite;
    if (!s) return;
    setGscLoading(true);
    setGscError(null);
    const [perfRes, sitemapRes] = await Promise.all([
      base44.functions.invoke('searchConsole', { action: 'performance', siteUrl: s }),
      base44.functions.invoke('searchConsole', { action: 'sitemaps', siteUrl: s }),
    ]);
    setGscLoading(false);
    if (perfRes.data?.error) { setGscError(perfRes.data.error); return; }
    setGscData(perfRes.data);
    setGscSitemaps(sitemapRes.data?.sitemaps || []);
  };

  useEffect(() => {
    if (activeTab === 'searchconsole') {
      loadSites().then(sites => {
        if (sites.length > 0) loadGscData(sites[0].siteUrl);
      });
    }
  }, [activeTab]);

  if (!authChecked) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-warm-pearl">
        <div className="w-8 h-8 border-4 border-light-orange border-t-pulse-orange rounded-full animate-spin"></div>
      </div>
    );
  }

  const conversionRate = ((funnelSteps[4].value / funnelSteps[0].value) * 100).toFixed(1);
  const cartAbandonment = (100 - (funnelSteps[4].value / funnelSteps[2].value) * 100).toFixed(0);

  return (
    <div className="min-h-screen bg-[#FAFAFF] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-graphite">📊 Analitika Dashboard</h1>
              <p className="text-muted-foreground mt-1 text-sm">
                GA4 esemény-alapú konverziós tölcsér és Google Search Console adatok
              </p>
            </div>
            <a href="https://analytics.google.com" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-deep-purple text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-deep-purple/90 transition-colors">
              <ExternalLink className="w-4 h-4" /> Megnyitás GA4-ben
            </a>
          </div>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard icon={Eye} label="Tanfolyam megtekintés" value="3 200" sub="GA4: view_item" color="#7C3AED" />
          <StatCard icon={ShoppingCart} label="Kosárba helyezés" value="640" sub="GA4: add_to_cart" color="#F97316" />
          <StatCard icon={CreditCard} label="Vásárlás" value="172" sub="GA4: purchase" color="#22C55E" />
          <StatCard icon={TrendingUp} label="Konverziós arány" value={`${conversionRate}%`} sub="megtekintés → vásárlás" color="#0EA5E9" />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                activeTab === tab.id ? 'bg-deep-purple text-white' : 'bg-white text-graphite/70 border border-soft-border hover:border-deep-purple/30'
              }`}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB: Funnel */}
        {activeTab === 'funnel' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="bg-white rounded-2xl border border-soft-border p-6">
              <h2 className="font-black text-graphite mb-1">Beiratkozási konverziós tölcsér</h2>
              <p className="text-xs text-muted-foreground mb-6">Megjelenítve a GA4 <code className="bg-sandstone px-1 rounded">funnel_step</code> esemény alapján</p>
              <ResponsiveContainer width="100%" height={360}>
                <FunnelChart>
                  <Tooltip formatter={(v) => [v.toLocaleString('hu-HU') + ' felhasználó']} />
                  <Funnel dataKey="value" data={funnelSteps} isAnimationActive>
                    <LabelList position="center" content={<CustomFunnelLabel />} />
                  </Funnel>
                </FunnelChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-2xl border border-soft-border p-6">
              <h3 className="font-bold text-graphite mb-4">Tölcsér lépések részletezése</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-soft-border text-left">
                      <th className="pb-3 font-semibold text-muted-foreground">#</th>
                      <th className="pb-3 font-semibold text-muted-foreground">Lépés</th>
                      <th className="pb-3 font-semibold text-muted-foreground">GA4 esemény</th>
                      <th className="pb-3 font-semibold text-muted-foreground text-right">Felhasználók</th>
                      <th className="pb-3 font-semibold text-muted-foreground text-right">Átvitel %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {funnelSteps.map((step, i) => {
                      const prev = i > 0 ? funnelSteps[i - 1].value : step.value;
                      const rate = i === 0 ? 100 : Math.round((step.value / prev) * 100);
                      return (
                        <tr key={i} className="border-b border-soft-border/50">
                          <td className="py-3 text-muted-foreground">{i + 1}</td>
                          <td className="py-3 font-medium text-graphite">{step.name}</td>
                          <td className="py-3">
                            <code className="bg-sandstone text-deep-purple px-2 py-0.5 rounded text-xs">{step.event}</code>
                          </td>
                          <td className="py-3 text-right font-bold text-graphite">{step.value.toLocaleString('hu-HU')}</td>
                          <td className="py-3 text-right">
                            <span className={`font-bold ${i === 0 ? 'text-deep-purple' : rate >= 50 ? 'text-green-600' : rate >= 25 ? 'text-orange-500' : 'text-red-500'}`}>
                              {i === 0 ? '-' : `${rate}%`}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground bg-sandstone rounded-xl p-3">
                <span>🛒</span>
                <span>Kosár elhagyási arány: <strong className="text-orange-600">{cartAbandonment}%</strong> - csökkenthető kuponkóddal vagy emlékeztető üzenetekkel.</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB: Courses */}
        {activeTab === 'courses' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="bg-white rounded-2xl border border-soft-border p-6">
              <h2 className="font-black text-graphite mb-1">Tanfolyamonkénti teljesítmény</h2>
              <p className="text-xs text-muted-foreground mb-6">Megtekintés → Kosár → Vásárlás összehasonlítása</p>
              <ResponsiveContainer width="100%" height={380}>
                <BarChart data={coursePerformance} margin={{ top: 10, right: 10, left: 0, bottom: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0EBE4" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" interval={0} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend verticalAlign="top" />
                  <Bar dataKey="views" name="Megtekintés" fill="#C4B5FD" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="cart" name="Kosár" fill="#F97316" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="purchase" name="Vásárlás" fill="#22C55E" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        )}

        {/* TAB: Retention */}
        {activeTab === 'retention' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="bg-white rounded-2xl border border-soft-border p-6">
              <h2 className="font-black text-graphite mb-1">Visszatérő vs. új felhasználók</h2>
              <p className="text-xs text-muted-foreground mb-6">GA4: <code className="bg-sandstone px-1 rounded">session_start</code> esemény alapján</p>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={retentionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0EBE4" />
                  <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="returning" name="Visszatérő" stroke="#7C3AED" strokeWidth={3} dot={{ r: 5, fill: '#7C3AED' }} />
                  <Line type="monotone" dataKey="new" name="Új látogató" stroke="#F97316" strokeWidth={3} dot={{ r: 5, fill: '#F97316' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: 'Visszatérési arány', value: '23%', desc: '7 napon belüli visszatérők', color: '#7C3AED' },
                { label: 'Átl. munkamenet idő', value: '4:28', desc: 'perc oldalon töltött idő', color: '#F97316' },
                { label: 'Cikk olvasási arány', value: '61%', desc: 'Tudástár cikkek befejezve', color: '#22C55E' },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl border border-soft-border p-5 text-center">
                  <p className="text-3xl font-black" style={{ color: item.color }}>{item.value}</p>
                  <p className="font-bold text-graphite mt-1">{item.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB: Search Console */}
        {activeTab === 'searchconsole' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              {availableSites.length > 0 && (
                <select
                  value={gscSite}
                  onChange={e => { setGscSite(e.target.value); loadGscData(e.target.value); }}
                  className="px-3 py-2 rounded-xl border border-soft-border text-sm font-medium bg-white text-graphite focus:outline-none focus:ring-2 focus:ring-deep-purple/20"
                >
                  {availableSites.map(s => <option key={s.siteUrl} value={s.siteUrl}>{s.siteUrl}</option>)}
                </select>
              )}
              <button onClick={() => loadGscData()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-soft-border bg-white text-sm font-semibold text-graphite hover:border-deep-purple/30 transition-colors">
                <RefreshCw className={`w-4 h-4 ${gscLoading ? 'animate-spin' : ''}`} /> Frissítés
              </button>
            </div>

            {gscLoading && (
              <div className="flex items-center justify-center py-20 gap-3 text-muted-foreground">
                <Loader2 className="w-6 h-6 animate-spin" /> Adatok betöltése...
              </div>
            )}

            {gscError && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-5 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-red-700">Hiba a Search Console adatok betöltésekor</p>
                  <p className="text-sm text-red-600 mt-1">{gscError}</p>
                </div>
              </div>
            )}

            {!gscLoading && !gscError && gscData && (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard icon={Eye} label="Kattintások (28 nap)" value={gscData.totals?.clicks?.toLocaleString('hu-HU') || '0'} sub="organikus keresés" color="#7C3AED" />
                  <StatCard icon={Search} label="Megjelenítések" value={gscData.totals?.impressions?.toLocaleString('hu-HU') || '0'} sub="keresési találatokban" color="#F97316" />
                  <StatCard icon={TrendingUp} label="Átl. CTR" value={gscData.daily?.length ? (gscData.daily.reduce((a, d) => a + d.ctr, 0) / gscData.daily.length).toFixed(1) + '%' : '-'} sub="kattintási arány" color="#0EA5E9" />
                  <StatCard icon={Globe} label="Átl. pozíció" value={gscData.daily?.length ? (gscData.daily.reduce((a, d) => a + d.position, 0) / gscData.daily.length).toFixed(1) : '-'} sub="keresési helyezés" color="#22C55E" />
                </div>

                <div className="bg-white rounded-2xl border border-soft-border p-6">
                  <h3 className="font-black text-graphite mb-1">Keresési forgalom trendek (28 nap)</h3>
                  <p className="text-xs text-muted-foreground mb-5">Napi kattintások és megjelenítések</p>
                  <ResponsiveContainer width="100%" height={260}>
                    <LineChart data={gscData.daily}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F0EBE4" />
                      <XAxis dataKey="date" tick={{ fontSize: 10 }} tickFormatter={d => d.slice(5)} />
                      <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
                      <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(v, n) => [v.toLocaleString('hu-HU'), n]} />
                      <Legend />
                      <Line yAxisId="left" type="monotone" dataKey="clicks" name="Kattintás" stroke="#7C3AED" strokeWidth={2} dot={false} />
                      <Line yAxisId="right" type="monotone" dataKey="impressions" name="Megjelenítés" stroke="#F97316" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl border border-soft-border p-6">
                    <h3 className="font-bold text-graphite mb-4 flex items-center gap-2"><Globe className="w-4 h-4 text-deep-purple" /> Legjobb oldalak</h3>
                    <div className="space-y-2">
                      {gscData.topPages.map((p, i) => (
                        <div key={i} className="flex items-start justify-between gap-2 py-2 border-b border-soft-border/50 last:border-0">
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-graphite truncate">{p.page || '/'}</p>
                            <p className="text-xs text-muted-foreground">Pozíció: {p.position} · CTR: {p.ctr}%</p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-sm font-black text-graphite">{p.clicks.toLocaleString('hu-HU')}</p>
                            <p className="text-xs text-muted-foreground">kattintás</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl border border-soft-border p-6">
                    <h3 className="font-bold text-graphite mb-4 flex items-center gap-2"><Search className="w-4 h-4 text-deep-purple" /> Legjobb keresési kifejezések</h3>
                    <div className="space-y-2">
                      {gscData.topQueries.map((q, i) => (
                        <div key={i} className="flex items-start justify-between gap-2 py-2 border-b border-soft-border/50 last:border-0">
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-graphite truncate">{q.query}</p>
                            <p className="text-xs text-muted-foreground">Pozíció: {q.position} · CTR: {q.ctr}%</p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-sm font-black text-graphite">{q.clicks.toLocaleString('hu-HU')}</p>
                            <p className="text-xs text-muted-foreground">kattintás</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {gscSitemaps && gscSitemaps.length > 0 && (
                  <div className="bg-white rounded-2xl border border-soft-border p-6">
                    <h3 className="font-bold text-graphite mb-4 flex items-center gap-2"><FileSearch className="w-4 h-4 text-deep-purple" /> Sitemap állapot</h3>
                    <div className="space-y-3">
                      {gscSitemaps.map((s, i) => (
                        <div key={i} className="rounded-xl border border-soft-border p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-graphite truncate">{s.path}</p>
                              <p className="text-xs text-muted-foreground mt-0.5">Utolsó beküldés: {s.lastSubmitted ? new Date(s.lastSubmitted).toLocaleDateString('hu-HU') : '-'}</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {s.errors > 0 && <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">{s.errors} hiba</span>}
                              {s.warnings > 0 && <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">{s.warnings} figyelmeztetés</span>}
                              {s.errors === 0 && s.warnings === 0 && <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">✓ OK</span>}
                            </div>
                          </div>
                          {s.contents?.map((c, j) => (
                            <div key={j} className="flex gap-4 mt-2 text-xs text-muted-foreground">
                              <span>{c.type}: <strong className="text-graphite">{c.submitted?.toLocaleString() || 0}</strong> beküldve, <strong className="text-graphite">{c.indexed?.toLocaleString() || 0}</strong> indexelve</span>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {!gscLoading && !gscError && !gscData && (
              <div className="text-center py-20 text-muted-foreground">
                <Search className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="font-semibold">Válassz ki egy webhelyet a Search Console adatok betöltéséhez</p>
              </div>
            )}
          </motion.div>
        )}

        {/* TAB: Setup */}
        {activeTab === 'setup' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="bg-white rounded-2xl border border-soft-border p-6 space-y-5">
              <h2 className="font-black text-graphite">GA4 Funnel riport beállítása</h2>
              <p className="text-sm text-muted-foreground">A valódi adatok megtekintéséhez hozd létre a funnel riportot a Google Analytics 4-ben:</p>
              {[
                { step: '1', title: 'Nyisd meg a GA4-et', desc: 'analytics.google.com → válaszd ki az alkalmazásodat' },
                { step: '2', title: 'Explore → Funnel Exploration', desc: 'Bal menü: Explore → válaszd a „Funnel exploration" sablont' },
                { step: '3', title: 'Add hozzá a lépéseket', desc: 'Step 1: funnel_step (step = 1) | Step 2: funnel_step (step = 2) ... Step 5: funnel_step (step = 5)' },
                { step: '4', title: 'Conversion Events beállítása', desc: 'Admin → Events → purchase és begin_checkout jelöld meg „Conversion"-ként' },
                { step: '5', title: 'Retention riport', desc: 'Reports → Retention - itt látod az új vs. visszatérő felhasználók grafikonját' },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-deep-purple text-white flex items-center justify-center text-sm font-black shrink-0">{item.step}</div>
                  <div>
                    <p className="font-bold text-graphite">{item.title}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
              <a href="https://analytics.google.com" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-deep-purple text-white text-sm font-semibold px-5 py-3 rounded-xl hover:bg-deep-purple/90 transition-colors mt-2">
                Megnyitás GA4-ben <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}

        <p className="text-center text-xs text-muted-foreground mt-8">
          ⚠️ A GA4 számok illusztratív adatok. A Search Console adatok valósak.
        </p>
      </div>
    </div>
  );
}