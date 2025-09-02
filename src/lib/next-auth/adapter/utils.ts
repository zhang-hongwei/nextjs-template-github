import type { AdapterUser, AdapterAuthenticator } from 'next-auth/adapters';
import type { LobeUser } from '@/database/models/user';

/**
 * Map LobeUser to NextAuth AdapterUser
 */
export function mapLobeUserToAdapterUser(lobeUser: LobeUser): AdapterUser | null {
  if (!lobeUser.id || !lobeUser.email) return null;
  
  return {
    id: lobeUser.id,
    name: lobeUser.name || undefined,
    email: lobeUser.email,
    emailVerified: lobeUser.emailVerified || null,
    image: lobeUser.avatar || undefined,
  };
}

/**
 * Map NextAuth AdapterUser to LobeUser
 */
export function mapAdapterUserToLobeUser(adapterUser: AdapterUser): LobeUser {
  return {
    id: adapterUser.id,
    name: adapterUser.name,
    email: adapterUser.email,
    emailVerified: adapterUser.emailVerified,
    avatar: adapterUser.image,
  };
}

/**
 * Partial mapping from AdapterUser to LobeUser for updates
 */
export function partialMapAdapterUserToLobeUser(adapterUser: Partial<AdapterUser>): Partial<LobeUser> {
  return {
    ...(adapterUser.id && { id: adapterUser.id }),
    ...(adapterUser.name !== undefined && { name: adapterUser.name }),
    ...(adapterUser.email !== undefined && { email: adapterUser.email }),
    ...(adapterUser.emailVerified !== undefined && { emailVerified: adapterUser.emailVerified }),
    ...(adapterUser.image !== undefined && { avatar: adapterUser.image }),
  };
}

/**
 * Map database authenticator result to AdapterAuthenticator
 */
export function mapAuthenticatorQueryResutlToAdapterAuthenticator(result: any): AdapterAuthenticator {
  return {
    credentialID: result.credentialID,
    userId: result.userId,
    providerAccountId: result.providerAccountId,
    credentialPublicKey: result.credentialPublicKey,
    counter: result.counter,
    credentialDeviceType: result.credentialDeviceType,
    credentialBackedUp: result.credentialBackedUp,
    transports: result.transports,
  };
}