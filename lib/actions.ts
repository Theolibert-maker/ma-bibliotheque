"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { booksTable } from "@/db/schema";

function readBookForm(formData: FormData) {
  return {
    title: String(formData.get("title")).trim(),
    author: String(formData.get("author")).trim(),
    summary: String(formData.get("summary")).trim(),
  };
}

export async function createBook(formData: FormData) {
  const books = await db
    .insert(booksTable)
    .values(readBookForm(formData))
    .returning({ id: booksTable.id });
  revalidatePath("/");
  redirect(`/books/${books[0].id}`);
}

export async function updateBook(id: number, formData: FormData) {
  await db
    .update(booksTable)
    .set(readBookForm(formData))
    .where(eq(booksTable.id, id));
  revalidatePath("/");
  revalidatePath(`/books/${id}`);
  redirect(`/books/${id}`);
}

export async function deleteBook(id: number) {
  await db.delete(booksTable).where(eq(booksTable.id, id));
  revalidatePath("/");
  redirect("/");
}
