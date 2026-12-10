import { fileURLToPath } from 'node:url';

try {
  process.loadEnvFile(fileURLToPath(new URL('../../.env', import.meta.url)));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

export const adminPassword = process.env.ADMIN_PASSWORD || '';
export const secureCookies = process.env.NODE_ENV === 'production';
