import { getDb } from './client';

// Export database instance for server-side usage
export const serverDB = getDb();