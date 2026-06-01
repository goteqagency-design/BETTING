// ===== PointzWin MVP Auth (localStorage) =====
const KEY_USER = "pw_user";
const KEY_LOGGED = "pw_loggedIn";

function getUser() {
  const raw = localStorage.getItem(KEY_USER);
  return raw ? JSON.parse(raw) : null;
}
function setUser(user) {
  localStorage.setItem(KEY_USER, JSON.stringify(user));
}
function setLoggedIn(v) {
  localStorage.setItem(KEY_LOGGED, v ? "true" : "false");
}
function isLoggedIn() {
  return localStorage.getItem(KEY_LOGGED) === "true";
}
function isExpired(user) {
  return !user?.expiresAt || Date.now() > user.expiresAt;
}
function formatDate(ms) {
  return new Date(ms).toLocaleString();
}
function remainingText(expiresAt) {
  const diff = expiresAt - Date.now();
  if (diff <= 0) return "Expired";
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(mins / 60);
  const days = Math.floor(hrs / 24);
  const remH = hrs % 24;
  const remM = mins % 60;
  if (days > 0) return `${days}d ${remH}h ${remM}m`;
  if (hrs > 0) return `${hrs}h ${remM}m`;
  return `${remM}m`;
}

// ✅ Sign up (sets expiration days)
function signup(email, password, days) {
  const exp = new Date();
  exp.setDate(exp.getDate() + days);

  const user = {
    email,
    password,             // MVP only
    planName: `${days}-Day Access`,
    expiresAt: exp.getTime(),
    cancelAtPeriodEnd: false
  };

  setUser(user);
  setLoggedIn(false);
  return user;
}

// ✅ Login
function login(email, password) {
  const user = getUser();
  if (!user) throw new Error("No account found. Please sign up.");
  if (user.email !== email || user.password !== password) throw new Error("Invalid login.");
  if (isExpired(user)) throw new Error("Access expired.");
  setLoggedIn(true);
  return user;
}

// ✅ Protect a page
function protectPage(redirectTo = "login.html") {
  const user = getUser();
  if (!isLoggedIn() || !user || isExpired(user)) {
    setLoggedIn(false);
    window.location.href = redirectTo;
    return false;
  }
  return true;
}

// ✅ Cancel access (MVP)
// This simulates cancellation by ending access immediately.
// If you want "cancel but keep access until expires", tell me.
function cancelPlan() {
  const user = getUser();
  if (!user) return;
  user.expiresAt = Date.now() - 1000; // expire now
  user.cancelAtPeriodEnd = true;
  setUser(user);
  setLoggedIn(false);
}
