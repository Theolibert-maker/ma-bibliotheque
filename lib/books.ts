import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { booksTable } from "@/db/schema";

export async function getBooks() {
  return await db.select().from(booksTable).orderBy(desc(booksTable.createdAt));
}

export async function getBook(id: number) {
  const books = await db.select().from(booksTable).where(eq(booksTable.id, id));
  return books[0];
}
