export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'super_admin' | 'editor';
}

const AUTH_KEY = 'nexfix_admin_session_v1';
const ADMIN_PASS_KEY = 'nexfix_admin_pass_v1';

// Default authorized credentials
const DEFAULT_ADMIN_EMAIL = 'rahulmahato7313@gmail.com';
const DEFAULT_PASS = 'nexfix2026!';

export function getStoredAdminPassword(): string {
  return localStorage.getItem(ADMIN_PASS_KEY) || DEFAULT_PASS;
}

export function setStoredAdminPassword(newPass: string): void {
  localStorage.setItem(ADMIN_PASS_KEY, newPass);
}

export function getCurrentAdmin(): AdminUser | null {
  try {
    const raw = sessionStorage.getItem(AUTH_KEY) || localStorage.getItem(AUTH_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function isUserAdmin(): boolean {
  return getCurrentAdmin() !== null;
}

export async function loginAdmin(email: string, pass: string, remember = false): Promise<{ success: boolean; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();
  const currentPass = getStoredAdminPassword();

  const isAllowedEmail =
    cleanEmail === DEFAULT_ADMIN_EMAIL.toLowerCase() ||
    cleanEmail === 'admin@nexfix.com' ||
    cleanEmail.endsWith('@nexfix.com');

  if (!isAllowedEmail) {
    return { success: false, error: 'Unauthorized administrator email address.' };
  }

  if (pass !== currentPass) {
    return { success: false, error: 'Incorrect administrator security credential.' };
  }

  const user: AdminUser = {
    id: `admin-${Date.now()}`,
    email: cleanEmail,
    name: cleanEmail.split('@')[0].toUpperCase(),
    role: 'super_admin',
  };

  const str = JSON.stringify(user);
  if (remember) {
    localStorage.setItem(AUTH_KEY, str);
  } else {
    sessionStorage.setItem(AUTH_KEY, str);
  }

  window.dispatchEvent(new CustomEvent('nexfix_auth_change', { detail: { user } }));
  return { success: true };
}

export function logoutAdmin(): void {
  sessionStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(AUTH_KEY);
  window.dispatchEvent(new CustomEvent('nexfix_auth_change', { detail: { user: null } }));
}
