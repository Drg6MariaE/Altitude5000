const ADMIN_SESSION_KEY = "altitude5000-admin-session";

/** Emails that may open the admin screen when paired with the access code below. */
const ALLOWED_ADMIN_EMAILS = ["maria@example.com", "admin@example.com"];
const ADMIN_ACCESS_CODE = "ALTITUDE5000_ADMIN";

export const isAdminSessionActive = () => {
  if (typeof window === "undefined") {
    return false;
  }
  return window.localStorage.getItem(ADMIN_SESSION_KEY) === "true";
};

export const activateAdminSession = () => {
  window.localStorage.setItem(ADMIN_SESSION_KEY, "true");
};

export const clearAdminSession = () => {
  window.localStorage.removeItem(ADMIN_SESSION_KEY);
};

export const validateAdminCredentials = (email: string, accessCode: string) => {
  const normalized = email.trim().toLowerCase();
  return ALLOWED_ADMIN_EMAILS.includes(normalized) && accessCode.trim() === ADMIN_ACCESS_CODE;
};
