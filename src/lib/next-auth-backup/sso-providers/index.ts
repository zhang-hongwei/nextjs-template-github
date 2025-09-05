import GitHub from 'next-auth/providers/github';
import type { Provider } from 'next-auth/providers';

import { authEnv } from '@/config/auth';

/**
 * SSO Provider configurations for NextAuth
 * Add more providers as needed
 */

// GitHub OAuth Provider
const GitHubProvider = {
  id: 'github',
  provider: GitHub({
    clientId: authEnv.GITHUB_CLIENT_ID!,
    clientSecret: authEnv.GITHUB_CLIENT_SECRET!,
  }),
};

// You can add more providers here following the same pattern
// const GoogleProvider = {
//   id: 'google',
//   provider: Google({
//     clientId: process.env.GOOGLE_CLIENT_ID!,
//     clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
//   }),
// };

export interface SSOProvider {
  id: string;
  provider: Provider;
}

export const ssoProviders: SSOProvider[] = [
  GitHubProvider,
  // Add more providers here
];

export default ssoProviders;