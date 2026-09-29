/**
 * Admin jogosultságkezelő.
 * Főadmin e-mail whitelist: nobiluxveritas@gmail.com, info@digitalistudaster.hu
 * A belépett user e-mail címét hasonlítja össze.
 */
import { base44 } from '@/api/base44Client';

export const SUPER_ADMIN_EMAILS = [
  'nobiluxveritas@gmail.com',
  'info@digitalistudaster.hu',
];

export function isSuperAdminEmail(email) {
  if (!email) return false;
  return SUPER_ADMIN_EMAILS.includes(email.toLowerCase().trim());
}

/**
 * Lekérdezi az aktuális user-t és visszaadja a szerepkörét.
 * 'super_admin' | 'customer' | 'anonymous'
 */
export async function getCurrentUserRole() {
  try {
    const user = await base44.auth.me();
    if (!user) return { role: 'anonymous', user: null };
    if (isSuperAdminEmail(user.email)) {
      return { role: 'super_admin', user };
    }
    return { role: 'customer', user };
  } catch {
    return { role: 'anonymous', user: null };
  }
}

export async function isSuperAdmin() {
  const { role } = await getCurrentUserRole();
  return role === 'super_admin';
}