const ADMIN_USER = 'admin@puebla.gob.mx';
const ADMIN_PASSWORD = 'PueblaSegura2026';

export const validateAdminCredentials = (email: string, password: string): boolean => {
  const normalizedEmail = email.trim().toLowerCase();
  return normalizedEmail === ADMIN_USER && password === ADMIN_PASSWORD;
};
