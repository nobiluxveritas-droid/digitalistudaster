import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, Lock, ShieldCheck, RotateCcw, Tag, Trash2, AlertCircle, Loader2, Phone, Mail, User, Calendar, Clock, MapPin, Building2, Video } from 'lucide-react';
import { useCart, removeFromCart, clearCart, getCartItems } from '../lib/cart';
import { trackBeginCheckout, trackCouponApplied, trackPurchase } from '../lib/analytics';
import { base44 } from '@/api/base44Client';
import { formatEventDate, formatEventTime } from '../data';
import { getEventCategoryColor } from '../lib/categoryColors';

function SuccessView() {
  const urlParams = new URLSearchParams(window.location.search);
  const courseName = urlParams.get('course') || '';

  useEffect(() => {
    const items = getCartItems();
    if (items.length > 0) {
      const total = items.reduce((s, i) => s + i.price, 0);
      trackPurchase(items, total, '');
    }
    clearCart();
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 bg-warm-pearl">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="max-w-md mx-auto text-center">
        <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-3xl font-black text-graphite mb-3">Sikeres vásárlás! 🎉</h1>
        {courseName && <p className="text-muted-foreground mb-2 font-medium">{decodeURIComponent(courseName)}</p>}
        <p className="text-muted-foreground mb-8">Köszönjük a vásárlást! Hamarosan e-mailben küldjük a részleteket és a hozzáférési adatokat.</p>
        <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold"
          style={{ background: '#F97316' }}>
          Vissza a főoldalra
        </Link>
      </motion.div>
    </section>
  );
}

export default function Checkout() {
  const urlParams = new URLSearchParams(window.location.search);
  const isSuccess = urlParams.get('success') === '1';

  const cartItems = useCart();
  const [form, setForm] = useState({
    lastName: '', firstName: '', email: '', phone: '', note: '',
    billingName: '', billingCountry: 'Magyarország', billingZip: '', billingCity: '', billingAddress: '',
    taxNumber: '', isCompany: false,
  });
  const [selectedDates, setSelectedDates] = useState({}); // itemId -> occurrence
  const [occurrences, setOccurrences] = useState({});
  const [couponInput, setCouponInput] = useState('');
  const [coupon, setCoupon] = useState(null); // { percent, label }
  const [couponError, setCouponError] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [digitalConsent, setDigitalConsent] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [consentSms, setConsentSms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Load occurrences for cart items that have courseSlug
  useEffect(() => {
    cartItems.forEach(async (item) => {
      if (!item.courseSlug) return;
      try {
        const today = new Date().toISOString().split('T')[0];
        const res = await base44.entities.CourseOccurrence.filter({ course_slug: item.courseSlug }, '-date', 50);
        const valid = (res || []).filter(o => o.date >= today && o.status !== 'cancelled' && o.status !== 'closed' && o.checkout_enabled !== false);
        if (valid.length > 0) {
          setOccurrences(prev => ({ ...prev, [item.id]: valid }));
          if (item.date) {
            const match = valid.find(o => o.date === item.date);
            if (match) setSelectedDates(prev => ({ ...prev, [item.id]: match }));
          } else if (valid.length === 1) {
            setSelectedDates(prev => ({ ...prev, [item.id]: valid[0] }));
          }
        }
      } catch (e) { /* ignore - fall back to item.date */ }
    });
  }, [cartItems]);

  useEffect(() => {
    document.title = 'Pénztár – Digitális TudásTér';
  }, []);

  if (isSuccess) return <SuccessView />;

  const subtotal = cartItems.reduce((sum, i) => sum + i.price, 0);
  const discountAmount = coupon ? Math.round(subtotal * coupon.percent / 100) : 0;
  const total = subtotal - discountAmount;

  const handleValidateCoupon = async () => {
    if (!couponInput.trim()) return;
    setCouponLoading(true);
    setCouponError('');
    setCoupon(null);
    const res = await base44.functions.invoke('validateCoupon', { code: couponInput });
    setCouponLoading(false);
    if (res.data?.valid) {
      setCoupon({ percent: res.data.percent, label: res.data.label });
      trackCouponApplied(couponInput, res.data.percent);
    }
  };

  const handlePay = async () => {
    if (!form.lastName.trim() || !form.firstName.trim()) {
      setError('Kérjük add meg a vezeték- és keresztneved!');
      return;
    }
    if (!form.email.trim()) {
      setError('Kérjük add meg az e-mail címedet!');
      return;
    }
    if (!form.phone.trim()) {
      setError('Kérjük add meg a telefonszámodat!');
      return;
    }
    if (form.isCompany && !form.taxNumber.trim()) {
      setError('Céges vásárlás esetén az adószám megadása kötelező!');
      return;
    }
    if (!form.billingZip.trim() || !form.billingCity.trim() || !form.billingAddress.trim()) {
      setError('Kérjük add meg a számlázási címedet!');
      return;
    }
    if (!agreed) {
      setError('Kérjük fogadd el az ÁSZF-et a folytatáshoz!');
      return;
    }
    if (!digitalConsent) {
      setError('Kérjük fogadd el a digitális tartalom hozzáférésére vonatkozó nyilatkozatot!');
      return;
    }
    if (cartItems.length === 0) {
      setError('A kosár üres!');
      return;
    }

    // Check: if items have occurrences available and no date selected, error
    for (const item of cartItems) {
      const occs = occurrences[item.id];
      if (occs && occs.length > 1 && !selectedDates[item.id]) {
        setError(`Kérlek válassz dátumot a(z) "${item.title}" tanfolyamhoz!`);
        return;
      }
    }

    // iframe check
    if (window.self !== window.top) {
      alert('A fizetés csak a publikált alkalmazásból érhető el.');
      return;
    }

    setLoading(true);
    setError('');
    trackBeginCheckout(cartItems, total);
    const origin = window.location.origin;
    const fullName = `${form.lastName} ${form.firstName}`.trim();
    const billingName = form.billingName || fullName;

    // Enrich items with selected dates
    const enrichedItems = cartItems.map(item => {
      const occ = selectedDates[item.id];
      return occ ? { ...item, date: occ.date, time: occ.start_time, occurrenceId: occ.id, deliveryMode: occ.delivery_mode } : item;
    });

    // Separate free webinars from paid items
    const webinarItems = enrichedItems.filter(item => item.isWebinar);
    const paidItems = enrichedItems.filter(item => !item.isWebinar);

    // Register webinar items without payment
    if (webinarItems.length > 0) {
      for (const item of webinarItems) {
        try {
          await base44.functions.invoke('registerWebinar', {
            webinarTitle: item.title,
            courseTitle: item.title,
            webinarDate: item.date,
            webinarTime: item.time,
            customerName: fullName,
            customerEmail: form.email,
            customerPhone: form.phone,
            consentMarketing,
            consentSms,
          });
        } catch (e) { console.error('Webinar registration error:', e); }
      }
    }

    // If no paid items, redirect to success
    if (paidItems.length === 0) {
      clearCart();
      window.location.href = `${origin}/checkout?success=1&course=${encodeURIComponent(webinarItems.map(i => i.title).join(', '))}`;
      return;
    }

    const res = await base44.functions.invoke('createCheckout', {
      items: paidItems,
      successUrl: `${origin}/checkout?success=1`,
      cancelUrl: `${origin}/checkout`,
      couponCode: coupon ? couponInput : '',
      customerEmail: form.email,
      customerName: fullName,
      customerFirstName: form.firstName,
      customerLastName: form.lastName,
      customerPhone: form.phone,
      note: form.note,
      billingName,
      billingCountry: form.billingCountry,
      billingZip: form.billingZip,
      billingCity: form.billingCity,
      billingAddress: form.billingAddress,
      taxNumber: form.taxNumber,
      isCompany: form.isCompany,
      consentMarketing,
      consentSms,
    });
    setLoading(false);

    if (res.data?.url) {
      window.location.href = res.data.url;
    } else {
      setError(res.data?.error || 'Hiba történt. Kérjük próbáld újra.');
    }
  };

  if (cartItems.length === 0) {
    return (
      <section className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-black text-graphite mb-3">A kosár üres</h2>
          <p className="text-muted-foreground mb-6">Adj hozzá tanfolyamokat, majd gyere vissza!</p>
          <Link to="/tanfolyamok"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold"
            style={{ background: '#F97316' }}>
            ← Tanfolyamok böngészése
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-warm-pearl">
      {/* Header sáv */}
      <div className="py-6 px-4 border-b border-soft-border bg-white">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-black text-xl text-graphite">
            Digitális <span className="text-pulse-orange">TudásTér</span>
          </Link>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Lock className="w-4 h-4 text-green-600" />
            <span className="font-medium text-green-700">Biztonságos fizetés</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-black text-graphite mb-8">Pénztár</h1>

        <div className="grid lg:grid-cols-5 gap-8">

          {/* BAL: Adatok */}
          <div className="lg:col-span-3">
            <form autoComplete="on" className="bg-white rounded-2xl border border-soft-border p-6 md:p-8 space-y-5" onSubmit={e => e.preventDefault()}>
              <h2 className="font-bold text-graphite text-lg">Kapcsolati adatok</h2>

              <div className="space-y-4">
                {/* Vezetéknév + Keresztnév egy sorban */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-graphite mb-1.5">
                      Vezetéknév <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="text"
                        name="family-name"
                        autoComplete="family-name"
                        value={form.lastName}
                        onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                        placeholder="Kovács"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-graphite mb-1.5">
                      Keresztnév <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="text"
                        name="given-name"
                        autoComplete="given-name"
                        value={form.firstName}
                        onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                        placeholder="Anna"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-graphite mb-1.5">
                    E-mail cím <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      placeholder="pl. anna@gmail.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-graphite mb-1.5">
                    Telefonszám <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="tel"
                      name="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      placeholder="+36 30 123 4567"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange"
                    />
                  </div>
                </div>

                {/* Céges vásárlás toggle */}
                <label className="flex items-center gap-2 text-sm font-semibold text-graphite cursor-pointer">
                  <input type="checkbox" checked={form.isCompany} onChange={e => setForm(f => ({ ...f, isCompany: e.target.checked }))} className="accent-pulse-orange w-4 h-4" />
                  <Building2 className="w-4 h-4 text-graphite/50" /> Céges vásárlás
                </label>

                {/* Számlázási adatok */}
                <div className="rounded-xl bg-warm-pearl/50 p-4 space-y-3 border border-soft-border">
                  <p className="text-sm font-bold text-graphite flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-pulse-orange" /> Számlázási adatok
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-graphite mb-1">Számlázási név <span className="text-red-500">*</span></label>
                    <input type="text" value={form.billingName} onChange={e => setForm(f => ({ ...f, billingName: e.target.value }))}
                      placeholder={form.isCompany ? 'Cégnév' : 'Vezetéknév Keresztnév'}
                      className="w-full px-3 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30" />
                  </div>
                  {form.isCompany && (
                    <div>
                      <label className="block text-xs font-semibold text-graphite mb-1">Adószám <span className="text-red-500">*</span></label>
                      <input type="text" value={form.taxNumber} onChange={e => setForm(f => ({ ...f, taxNumber: e.target.value }))}
                        placeholder="12345678-2-43"
                        className="w-full px-3 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30" />
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-graphite mb-1">Ország</label>
                      <input type="text" value={form.billingCountry} onChange={e => setForm(f => ({ ...f, billingCountry: e.target.value }))}
                        className="w-full px-3 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-graphite mb-1">Irányítószám <span className="text-red-500">*</span></label>
                      <input type="text" value={form.billingZip} onChange={e => setForm(f => ({ ...f, billingZip: e.target.value }))}
                        placeholder="1000"
                        className="w-full px-3 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-graphite mb-1">Város <span className="text-red-500">*</span></label>
                      <input type="text" value={form.billingCity} onChange={e => setForm(f => ({ ...f, billingCity: e.target.value }))}
                        placeholder="Budapest"
                        className="w-full px-3 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-graphite mb-1">Cím <span className="text-red-500">*</span></label>
                      <input type="text" value={form.billingAddress} onChange={e => setForm(f => ({ ...f, billingAddress: e.target.value }))}
                        placeholder="Utca, házszám"
                        className="w-full px-3 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-graphite mb-1.5">
                    Megjegyzés <span className="text-muted-foreground font-normal">(opcionális, max. 500 karakter)</span>
                  </label>
                  <textarea
                    value={form.note}
                    onChange={e => setForm(f => ({ ...f, note: e.target.value.slice(0, 500) }))}
                    rows={3}
                    placeholder="Ide írhatsz bármilyen megjegyzést a megrendelésedhez..."
                    className="w-full px-4 py-3 rounded-xl border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange resize-none"
                  />
                  <p className="text-xs text-muted-foreground text-right mt-1">{form.note.length}/500</p>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <div className="border-t border-soft-border pt-4">
                <Link to="/tanfolyamok"
                  className="text-sm font-semibold text-deep-purple hover:underline">
                  ← Vissza a tanfolyamokhoz
                </Link>
              </div>
            </form>
          </div>

          {/* JOBB: Összesítő */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-soft-border p-6 space-y-5 sticky top-24">
              <h2 className="font-bold text-graphite text-lg">Rendelés összesítő</h2>

              {/* Kosár termékek */}
              <div className="space-y-3">
                {cartItems.map(item => {
                  const occs = occurrences[item.id];
                  const selectedOcc = selectedDates[item.id];
                  const hasMultipleOccs = occs && occs.length > 1;
                  const itemColor = getEventCategoryColor({ category: item.category, eventType: item.isWebinar ? 'webinar' : 'course' });
                  return (
                    <div key={item.id} className="border-b border-soft-border pb-3 last:border-b-0 last:pb-0">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-graphite leading-tight">{item.title}</p>
                          {item.date && !hasMultipleOccs && (
                            <div className="flex items-center gap-2 mt-1 flex-wrap">
                              <span className="inline-flex items-center gap-1 text-xs text-pulse-orange font-semibold bg-pulse-orange/5 px-2 py-0.5 rounded-md">
                                <Calendar className="w-3 h-3" /> {formatEventDate(item.date)}
                              </span>
                              {item.time && (
                                <span className="inline-flex items-center gap-1 text-xs text-graphite/60 font-medium">
                                  <Clock className="w-3 h-3" /> {formatEventTime(item.time)}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-sm font-bold text-graphite">{item.price.toLocaleString('hu-HU')} Ft</span>
                          <button onClick={() => removeFromCart(item.id)} className="text-muted-foreground hover:text-red-500 transition-colors">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      {/* Date selector for multiple occurrences */}
                      {hasMultipleOccs && (
                        <div className="mt-2 space-y-1.5">
                          <p className="text-xs font-bold text-graphite/70 flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> Válassz időpontot *
                          </p>
                          {occs.map((occ) => {
                            const selected = selectedOcc?.id === occ.id;
                            const isFull = occ.status === 'full' || (occ.capacity && (occ.seats_taken || 0) >= occ.capacity);
                            const almostFull = occ.status === 'almost_full' || (occ.capacity && (occ.seats_taken || 0) / occ.capacity >= 0.8 && !isFull);
                            return (
                              <button key={occ.id} type="button" disabled={isFull}
                                onClick={() => setSelectedDates(prev => ({ ...prev, [item.id]: occ }))}
                                className={`w-full flex items-center gap-2 p-2 rounded-lg border-2 transition-all text-left ${selected ? 'scale-[1.01]' : ''} ${isFull ? 'opacity-40 cursor-not-allowed' : 'hover:border-gray-300'}`}
                                style={{ borderColor: selected ? itemColor.primary : '#E8DED3', background: selected ? itemColor.primary + '08' : 'white' }}>
                                <div className="text-center shrink-0 w-10">
                                  <p className="text-[9px] font-bold uppercase" style={{ color: itemColor.primary }}>{formatEventDate(occ.date).split(' ').slice(-2)[0]}</p>
                                  <p className="text-base font-black text-graphite leading-none">{new Date(occ.date + 'T00:00:00').getDate()}</p>
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-bold text-graphite flex items-center gap-1">
                                    <Clock className="w-2.5 h-2.5 text-graphite/40" /> {formatEventTime(occ.start_time) || '—'}
                                  </p>
                                  <p className="text-[10px] text-graphite/50 flex items-center gap-1">
                                    {occ.delivery_mode === 'online' && <Video className="w-2.5 h-2.5" />}
                                    {occ.delivery_mode === 'personal' && <MapPin className="w-2.5 h-2.5" />}
                                    {occ.delivery_mode === 'recorded' && <Video className="w-2.5 h-2.5" />}
                                    {occ.delivery_mode === 'online' ? 'Online' : occ.delivery_mode === 'personal' ? 'Személyes' : occ.delivery_mode === 'recorded' ? 'Visszanézhető' : occ.delivery_mode}
                                    {occ.capacity && <span className="ml-1">• {occ.capacity - (occ.seats_taken || 0)} hely</span>}
                                  </p>
                                </div>
                                {isFull ? (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-red-100 text-red-600">Betelt</span>
                                ) : almostFull ? (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-yellow-100 text-yellow-700">Hamarosan betelik</span>
                                ) : selected ? (
                                  <div className="w-4 h-4 rounded-full shrink-0" style={{ background: itemColor.primary }} />
                                ) : (
                                  <div className="w-4 h-4 rounded-full border-2 border-gray-300 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                      {/* Show single occurrence info if already has date */}
                      {item.date && !hasMultipleOccs && selectedOcc && (
                        <p className="text-[10px] text-graphite/40 mt-1">{selectedOcc.delivery_mode}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-soft-border pt-4 space-y-2">
                {/* Kuponkód */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={e => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="Kuponkód"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange"
                    />
                  </div>
                  <button
                    onClick={handleValidateCoupon}
                    disabled={couponLoading || !couponInput.trim()}
                    className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-deep-purple text-white hover:bg-deep-purple/90 disabled:opacity-50 transition-colors whitespace-nowrap"
                  >
                    {couponLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Beváltás'}
                  </button>
                </div>
                {coupon && (
                  <div className="flex items-center gap-2 text-green-700 text-sm bg-green-50 border border-green-200 rounded-xl px-3 py-2">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>{coupon.label} – {coupon.percent}% kedvezmény</span>
                  </div>
                )}
                {couponError && (
                  <p className="text-xs text-red-500">{couponError}</p>
                )}
              </div>

              {/* Részösszeg / Összesen */}
              <div className="border-t border-soft-border pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Részösszeg</span>
                  <span className="font-medium text-graphite">{subtotal.toLocaleString('hu-HU')} Ft</span>
                </div>
                {coupon && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">Kedvezmény ({coupon.percent}%)</span>
                    <span className="font-medium text-green-600">−{discountAmount.toLocaleString('hu-HU')} Ft</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-black text-graphite border-t border-soft-border pt-2 mt-2">
                  <span>Összesen</span>
                  <span className="text-pulse-orange">{total.toLocaleString('hu-HU')} Ft</span>
                </div>
              </div>

              {/* ÁSZF + Adatkezelés */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="aszf"
                  checked={agreed}
                  onChange={e => setAgreed(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-pulse-orange cursor-pointer shrink-0"
                />
                <label htmlFor="aszf" className="text-xs text-muted-foreground cursor-pointer leading-relaxed">
                  Elolvastam és elfogadom az{' '}
                  <Link to="/aszf" className="text-pulse-orange underline hover:no-underline" target="_blank">ÁSZF-et</Link>
                  {' '}és az{' '}
                  <Link to="/adatkezeles" className="text-pulse-orange underline hover:no-underline" target="_blank">Adatkezelési tájékoztatót</Link>.{' '}
                  <span className="text-red-500">*</span>
                </label>
              </div>

              {/* Digitális tartalom elállási nyilatkozat */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="digitalConsent"
                  checked={digitalConsent}
                  onChange={e => setDigitalConsent(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-pulse-orange cursor-pointer shrink-0"
                />
                <label htmlFor="digitalConsent" className="text-xs text-muted-foreground cursor-pointer leading-relaxed">
                  Kifejezetten hozzájárulok ahhoz, hogy a digitális tartalomhoz / online tanfolyamhoz való hozzáférés a fizetést követően azonnal megkezdődjön, és tudomásul veszem, hogy ezzel elveszítem az{' '}
                  <Link to="/elallas" className="text-pulse-orange underline hover:no-underline" target="_blank">elállási jogomat</Link>.{' '}
                  <span className="text-red-500">*</span>
                </label>
              </div>

              {/* Marketing és SMS hozzájárulások */}
              <div className="space-y-2 pt-1 border-t border-soft-border">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" checked={consentMarketing} onChange={e => setConsentMarketing(e.target.checked)} className="mt-0.5 w-4 h-4 accent-pulse-orange shrink-0" />
                  <span className="text-xs text-muted-foreground leading-relaxed">Szeretnék hírleveleket kapni a Digitális TudásTér képzéseiről, tippekről és kedvezményekről. (opcionális)</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" checked={consentSms} onChange={e => setConsentSms(e.target.checked)} className="mt-0.5 w-4 h-4 accent-pulse-orange shrink-0" />
                  <span className="text-xs text-muted-foreground leading-relaxed">Hozzájárulok, hogy a tanfolyam emlékeztetőit és fontos értesítéseket SMS-ben is megkapjak. (opcionális)</span>
                </label>
              </div>

              {/* Egyéb jogi linkek */}
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 border-t border-soft-border">
                {[
                  { label: 'Fizetés és számlázás', to: '/fizetes-szamlazas' },
                  { label: 'Panaszkezelés', to: '/panaszkezeles' },
                ].map(({ label, to }) => (
                  <Link key={to} to={to} target="_blank" className="text-xs text-muted-foreground hover:text-pulse-orange transition-colors underline">
                    {label}
                  </Link>
                ))}
              </div>

              {/* Megveszem gomb */}
              <button
                onClick={handlePay}
                disabled={loading}
                className="w-full py-4 rounded-xl text-white font-black text-base transition-all hover:scale-[1.02] disabled:opacity-60 flex items-center justify-center gap-2"
                style={{ background: loading ? '#ccc' : 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 6px 24px rgba(255,122,26,0.35)' }}
              >
                {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Átirányítás...</> : <><Lock className="w-4 h-4" /> Megveszem – {total.toLocaleString('hu-HU')} Ft</>}
              </button>

              {/* Mit kap a vásárló */}
              <div className="rounded-xl bg-pulse-orange/5 border border-pulse-orange/20 p-3">
                <p className="text-xs font-bold text-graphite mb-1.5">Mit kapsz a fizetés után?</p>
                <div className="space-y-1">
                  <p className="text-[11px] text-graphite/60 flex items-start gap-1.5"><CheckCircle className="w-3 h-3 text-green-500 shrink-0 mt-0.5" /> Azonnali visszaigazoló e-mail a részletekkel</p>
                  <p className="text-[11px] text-graphite/60 flex items-start gap-1.5"><CheckCircle className="w-3 h-3 text-green-500 shrink-0 mt-0.5" /> Hozzáférés a képzéshez a kiválasztott dátumon</p>
                  <p className="text-[11px] text-graphite/60 flex items-start gap-1.5"><CheckCircle className="w-3 h-3 text-green-500 shrink-0 mt-0.5" /> Emlékeztető e-mail 3 nappal és 1 nappal előtte</p>
                  <p className="text-[11px] text-graphite/60 flex items-start gap-1.5"><CheckCircle className="w-3 h-3 text-green-500 shrink-0 mt-0.5" /> Tanfolyam utáni következő lépések és ajánló</p>
                </div>
              </div>

              {/* Webinár info */}
              {cartItems.some(item => item.isWebinar) && (
                <div className="rounded-xl bg-cyan-50 border border-cyan-200 p-3">
                  <p className="text-xs font-bold text-graphite mb-1.5">📎 Webinár információ</p>
                  <p className="text-[11px] text-graphite/60 leading-relaxed">
                    A webinár belépési linkjét a kezdés előtt <strong>24 órával</strong> és <strong>1 órával</strong> kapod meg e-mailben.
                    A felvétel a webinár után is elérhető marad, így nem kell aggódnod, ha valamiért lemaradsz.
                  </p>
                </div>
              )}

               {/* Bizalmi jelzők */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                {[
                  { icon: Lock, label: 'SSL védett' },
                  { icon: ShieldCheck, label: 'Stripe fizetés' },
                  { icon: RotateCcw, label: '30 napos garancia' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1 text-center">
                    <Icon className="w-5 h-5 text-green-600" />
                    <span className="text-xs text-muted-foreground leading-tight">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}