import { eq } from 'drizzle-orm';
import type { DB } from '../client';
import { users, type User } from '../schema/users';

export interface LobeUser {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null; // 更新为 image，兼容 NextAuth
  emailVerified?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export class UserModel {
  private db: DB;
  private userId?: string;

  constructor(db: DB, userId?: string) {
    this.db = db;
    this.userId = userId;
  }

  static async findById(db: DB, id: string): Promise<LobeUser | null> {
    const result = await db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);
    
    return result[0] ? {
      id: result[0].id,
      name: result[0].name,
      email: result[0].email,
      emailVerified: result[0].emailVerified,
      image: result[0].image, // 更新字段名
      createdAt: result[0].createdAt,
      updatedAt: result[0].updatedAt,
    } : null;
  }

  static async findByEmail(db: DB, email: string): Promise<LobeUser | null> {
    const result = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    
    return result[0] ? {
      id: result[0].id,
      name: result[0].name,
      email: result[0].email,
      emailVerified: result[0].emailVerified,
      image: result[0].image,
      createdAt: result[0].createdAt,
      updatedAt: result[0].updatedAt,
    } : null;
  }

  static async createUser(db: DB, userData: Partial<LobeUser>): Promise<LobeUser> {
    const result = await db
      .insert(users)
      .values({
        name: userData.name,
        email: userData.email || '',
        emailVerified: userData.emailVerified,
        image: userData.image,
      })
      .returning();
    
    if (!result[0]) throw new Error('Failed to create user');
    
    return {
      id: result[0].id,
      name: result[0].name,
      email: result[0].email,
      emailVerified: result[0].emailVerified,
      image: result[0].image,
      createdAt: result[0].createdAt,
      updatedAt: result[0].updatedAt,
    };
  }

  static async deleteUser(db: DB, id: string): Promise<void> {
    await db
      .delete(users)
      .where(eq(users.id, id));
  }

  async updateUser(userData: Partial<LobeUser>): Promise<LobeUser | null> {
    if (!this.userId) throw new Error('User ID is required for update');
    
    const result = await this.db
      .update(users)
      .set({
        name: userData.name,
        email: userData.email,
        emailVerified: userData.emailVerified,
        image: userData.image,
        updatedAt: new Date(),
      })
      .where(eq(users.id, this.userId))
      .returning();
    
    if (!result[0]) return null;
    
    return {
      id: result[0].id,
      name: result[0].name,
      email: result[0].email,
      emailVerified: result[0].emailVerified,
      image: result[0].image,
      createdAt: result[0].createdAt,
      updatedAt: result[0].updatedAt,
    };
  }
}