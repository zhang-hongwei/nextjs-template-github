import { eq } from "drizzle-orm";
import { getDb } from "../client";
import { users, type NewUser } from "../schema/users";

export async function createUser(data: NewUser) {
  const db = getDb();
  const [row] = await db.insert(users).values(data).returning();
  return row;
}

export async function getUserByEmail(email: string) {
  const db = getDb();
  const [row] = await db.select().from(users).where(eq(users.email, email));
  return row ?? null;
}

export async function getUserById(id: string) {
  const db = getDb();
  const [row] = await db.select().from(users).where(eq(users.id, id));
  return row ?? null;
}

export async function listUsers() {
  const db = getDb();
  return db.select().from(users).orderBy(users.created_at);
}

export async function updateUser(id: string, data: Partial<NewUser>) {
  const db = getDb();
  const [row] = await db
    .update(users)
    .set({ ...data, updated_at: new Date() })
    .where(eq(users.id, id))
    .returning();
  return row;
}

export async function deleteUser(id: string) {
  const db = getDb();
  await db.delete(users).where(eq(users.id, id));
}
