// Shared utilities for questionnaire forms:
// - localStorage draft saving (24h TTL)
// - GA4 event tracking (no PII)
// - Browser autofill sync from DOM to React state

const DRAFT_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Save questionnaire draft to localStorage with 24h expiry.
 * Excludes consent fields (gdprConsent, marketingConsent) per requirements.
 */
export function saveDraft(key, data) {
  try {
    const { gdprConsent, marketingConsent, honeypot, recaptchaToken, ...rest } = data;
    const payload = {
      data: rest,
      expiresAt: Date.now() + DRAFT_TTL_MS,
    };
    localStorage.setItem(key, JSON.stringify(payload));
  } catch (e) {
    // localStorage might be full or disabled - silently ignore
  }
}

/**
 * Load draft from localStorage. Returns null if expired or missing.
 * Does NOT restore gdprConsent or marketingConsent.
 */
export function loadDraft(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed.expiresAt || Date.now() > parsed.expiresAt) {
      localStorage.removeItem(key);
      return null;
    }
    return parsed.data;
  } catch (e) {
    return null;
  }
}

/**
 * Remove draft from localStorage (call on successful submit).
 */
export function clearDraft(key) {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    // ignore
  }
}

/**
 * Send a GA4 event if gtag is available.
 * NEVER include PII (name, email, phone, etc.).
 */
export function trackGA4(eventName, params = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  } catch (e) {
    // Silently ignore analytics errors - never block form submission
  }
}

/**
 * Sync browser-autofilled values from DOM inputs to a state object.
 * Reads input/textarea elements inside the given ref element that have a `name` attribute.
 * Uses the provided nameToKey map to translate HTML name attributes to state keys.
 * Returns a merged object (original state + DOM values).
 */
export function syncAutofillValues(containerRef, currentState, nameToKey) {
  if (!containerRef || !containerRef.current) return currentState;
  const merged = { ...currentState };
  try {
    const inputs = containerRef.current.querySelectorAll('input[name], textarea[name]');
    inputs.forEach((input) => {
      const stateKey = nameToKey[input.name];
      if (stateKey && input.name !== 'honeypot') {
        merged[stateKey] = input.value;
      }
    });
  } catch (e) {
    // ignore
  }
  return merged;
}

/**
 * Get current timestamp for form open time tracking (minimum fill time check).
 */
export function nowTimestamp() {
  return Date.now();
}