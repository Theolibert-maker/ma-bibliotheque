import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const booksTable = pgTable("books", {
  id: serial().primaryKey(),
  title: varchar({ length: 255 }).notNull(),
  author: varchar({ length: 255 }).notNull(),
  summary: text().notNull(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});
