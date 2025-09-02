import { eq } from 'drizzle-orm';
import type { NeonDatabase } from 'drizzle-orm/neon-serverless';

import * as schema from '../schemas';

export interface LobeUser {
  id: string;
  name?: string | null;
  email?: string | null;
  avatar?: string | null;
  emailVerified?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export class UserModel {
  private db: NeonDatabase<typeof schema>;
  private userId?: string;

  constructor(db: NeonDatabase<typeof schema>, userId?: string) {
    this.db = db;
    this.userId = userId;
  }

  static async findById(db: NeonDatabase<typeof schema>, id: string): Promise<LobeUser | null> {
    const result = await db
      .select()
      .from(schema.users)
      .where(eq(schema.users.id, id))
      .limit(1);
    
    return result[0] ? {
      id: result[0].id,
      name: result[0].name,
      email: result[0].email,
      emailVerified: result[0].emailVerified,
      avatar: result[0].avatar,
      createdAt: result[0].createdAt,
      updatedAt: result[0].updatedAt,
    } : null;
  }

  static async findByEmail(db: NeonDatabase<typeof schema>, email: string): Promise<LobeUser | null> {
    const result = await db
      .select()
      .from(schema.users)
      .where(eq(schema.users.email, email))
      .limit(1);
    
    return result[0] ? {
      id: result[0].id,
      name: result[0].name,
      email: result[0].email,
      emailVerified: result[0].emailVerified,
      avatar: result[0].avatar,
      createdAt: result[0].createdAt,
      updatedAt: result[0].updatedAt,
    } : null;
  }

  static async createUser(db: NeonDatabase<typeof schema>, userData: Partial<LobeUser>): Promise<LobeUser> {
    const result = await db
      .insert(schema.users)
      .values({
        id: userData.id,
        name: userData.name,
        email: userData.email || '',
        emailVerified: userData.emailVerified,
        avatar: userData.avatar,
      })
      .returning();
    
    if (!result[0]) throw new Error('Failed to create user');
    
    return {
      id: result[0].id,
      name: result[0].name,
      email: result[0].email,
      emailVerified: result[0].emailVerified,
      avatar: result[0].avatar,
      createdAt: result[0].createdAt,
      updatedAt: result[0].updatedAt,
    };
  }

  static async deleteUser(db: NeonDatabase<typeof schema>, id: string): Promise<void> {
    await db
      .delete(schema.users)
      .where(eq(schema.users.id, id));
  }

  async updateUser(userData: Partial<LobeUser>): Promise<LobeUser | null> {
    if (!this.userId) throw new Error('User ID is required for update');
    
    const result = await this.db
      .update(schema.users)
      .set({
        name: userData.name,
        email: userData.email,
        emailVerified: userData.emailVerified,
        avatar: userData.avatar,
        updatedAt: new Date(),
      })
      .where(eq(schema.users.id, this.userId))
      .returning();
    
    if (!result[0]) return null;
    
    return {
      id: result[0].id,
      name: result[0].name,
      email: result[0].email,
      emailVerified: result[0].emailVerified,
      avatar: result[0].avatar,
      createdAt: result[0].createdAt,
      updatedAt: result[0].updatedAt,
    };
  }
}