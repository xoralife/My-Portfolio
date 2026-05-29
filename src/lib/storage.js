const STORAGE_KEYS = {
  portfolioOverrides: "portfolio_overrides_v1",
  messages: "portfolio_messages_v1",
  feedback: "portfolio_feedback_v1",
  adminAuth: "portfolio_admin_auth_v1",
};


export function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getPortfolioOverrides() {
  return loadJson(STORAGE_KEYS.portfolioOverrides, {});
}

export function setPortfolioOverrides(overrides) {
  saveJson(STORAGE_KEYS.portfolioOverrides, overrides);
}

export function getMessages() {
  return loadJson(STORAGE_KEYS.messages, []);
}

export function addMessage(message) {
  const all = getMessages();
  const next = [message, ...all];
  saveJson(STORAGE_KEYS.messages, next);
  return next;
}

export function getFeedback() {
  return loadJson(STORAGE_KEYS.feedback, []);
}

export function addFeedback(entry) {
  const all = getFeedback();
  const next = [entry, ...all];
  saveJson(STORAGE_KEYS.feedback, next);

  // Notify listeners in the same tab/app.
  window.dispatchEvent(new CustomEvent('portfolio_feedback_updated'));

  return next;
}


export function clearFeedback() {
  saveJson(STORAGE_KEYS.feedback, []);
  window.dispatchEvent(new CustomEvent('portfolio_feedback_updated'));
}

export function deleteFeedback(id) {
  const all = getFeedback();
  const next = all.filter((f) => f.id !== id);
  saveJson(STORAGE_KEYS.feedback, next);
  window.dispatchEvent(new CustomEvent('portfolio_feedback_updated'));
  return next;
}



export function clearMessages() {
  saveJson(STORAGE_KEYS.messages, []);
}

export function isAdminAuthed() {
  return loadJson(STORAGE_KEYS.adminAuth, { authed: false }).authed === true;
}

export function setAdminAuthed(authed) {
  saveJson(STORAGE_KEYS.adminAuth, { authed: Boolean(authed) });
}

