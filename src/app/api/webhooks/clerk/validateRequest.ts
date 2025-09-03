// Conditional import for Clerk server
let WebhookEvent: any = {};

try {
  const clerkServer = require('@clerk/nextjs/server');
  WebhookEvent = clerkServer.WebhookEvent || {};
} catch (error) {
  // @clerk/nextjs/server not available, use fallback
  console.warn('Clerk server package not available, using fallback');
}

import { headers } from 'next/headers';
import { Webhook } from 'svix';

export const validateRequest = async (request: Request, secret: string) => {
  const payloadString = await request.text();
  const headerPayload = await headers();

  const svixHeaders = {
    'svix-id': headerPayload.get('svix-id')!,
    'svix-signature': headerPayload.get('svix-signature')!,
    'svix-timestamp': headerPayload.get('svix-timestamp')!,
  };
  const wh = new Webhook(secret);

  try {
    return wh.verify(payloadString, svixHeaders) as WebhookEvent;
  } catch {
    console.error('incoming webhook failed verification');
    return;
  }
};
