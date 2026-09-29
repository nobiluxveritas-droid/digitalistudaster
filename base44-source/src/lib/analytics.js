// Google Analytics 4 event tracking utility
const GA_ID = 'G-22YXNHSRLL';

function gtag(...args) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag(...args);
  }
}

// Page view (called automatically by GA4, but use for SPA navigation)
export function trackPageView(path, title) {
  gtag('config', GA_ID, { page_path: path, page_title: title });
}

// ── COURSE FUNNEL STEPS ──────────────────────────────────────────
// Step 1: User lands on course page
export function trackCourseView(courseName, courseCategory) {
  gtag('event', 'view_item', {
    item_name: courseName,
    item_category: courseCategory || 'course',
    content_type: 'course',
  });
  gtag('event', 'funnel_step', { step: 1, step_name: 'course_page_view', course: courseName });
}

// Step 2: User scrolls to pricing / clicks details
export function trackCourseEngagement(courseName, action) {
  gtag('event', 'course_engagement', { course: courseName, action });
  gtag('event', 'funnel_step', { step: 2, step_name: 'course_engagement', course: courseName, action });
}

// Step 3: User adds to cart
export function trackAddToCart(courseName, price) {
  gtag('event', 'add_to_cart', { currency: 'HUF', value: price, items: [{ item_name: courseName, price }] });
  gtag('event', 'funnel_step', { step: 3, step_name: 'add_to_cart', course: courseName });
}

export function trackRemoveFromCart(courseName) {
  gtag('event', 'remove_from_cart', { item_name: courseName });
}

// Step 4: User starts checkout
export function trackBeginCheckout(items, total) {
  gtag('event', 'begin_checkout', {
    currency: 'HUF',
    value: total,
    items: items.map(i => ({ item_name: i.title || i.name, price: i.price })),
  });
  gtag('event', 'funnel_step', { step: 4, step_name: 'begin_checkout', item_count: items.length });
}

// Step 5: Purchase complete
export function trackPurchase(items, total, couponCode) {
  gtag('event', 'purchase', {
    currency: 'HUF',
    value: total,
    coupon: couponCode || undefined,
    items: items.map(i => ({ item_name: i.title || i.name, price: i.price })),
  });
  gtag('event', 'funnel_step', { step: 5, step_name: 'purchase_complete', value: total });
}

// ── RETENTION SIGNALS ────────────────────────────────────────────
// Tracks repeat visits / returning users
export function trackSessionStart(isReturning) {
  gtag('event', 'session_start', { user_type: isReturning ? 'returning' : 'new' });
}

// Tracks article/content engagement depth
export function trackContentRead(contentTitle, percentRead) {
  gtag('event', 'content_read', { content_title: contentTitle, percent_read: percentRead });
}

// Tracks knowledge-base (Tudástár) visits
export function trackArticleView(slug, title) {
  gtag('event', 'article_view', { article_slug: slug, article_title: title });
}

// ── CTA & GENERAL ────────────────────────────────────────────────
export function trackCTAClick(label, destination) {
  gtag('event', 'cta_click', { button_label: label, destination });
}

export function trackConsultationClick(source) {
  gtag('event', 'consultation_request', { source });
}

export function trackFormSubmit(formName) {
  gtag('event', 'form_submit', { form_name: formName });
}

export function trackCouponApplied(couponCode, discount) {
  gtag('event', 'coupon_applied', { coupon_code: couponCode, discount_percent: discount });
}

// ── CONSULTATION / LEAD FORMS ────────────────────────────────────
export function trackConsultationRequestClick(formType) {
  gtag('event', 'consultation_request_click', { form_type: formType });
}

export function trackConsultationRequestSubmit(formType) {
  gtag('event', 'consultation_request_submit', { form_type: formType });
}

export function trackGenerateLead({ formType, leadType, pagePath, sourcePage, serviceName, utmSource, utmMedium, utmCampaign } = {}) {
  gtag('event', 'generate_lead', {
    form_type: formType || '',
    lead_type: leadType || '',
    page_path: pagePath || '',
    source_page: sourcePage || '',
    service_name: serviceName || '',
    utm_source: utmSource || '',
    utm_medium: utmMedium || '',
    utm_campaign: utmCampaign || '',
  });
}