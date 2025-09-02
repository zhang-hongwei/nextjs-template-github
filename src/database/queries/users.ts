import { eq } from "drizzle-orm";
import { getDb } from "@/database/client";
import { users, NewUser } from "@/database/schema";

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

export async function listUsers() {
  const db = getDb();
  return db.select().from(users).orderBy(users.id);
}
